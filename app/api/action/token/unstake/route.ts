import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';
import { action, CONSTANTS } from '@/config';
import { PublicKey } from '@solana/web3.js';

const stakeSchema = z.object({
  user_id: z.uuid(),
  stake_manager: z.string(),
  stake_entry: z.string(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = stakeSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, stake_manager, stake_entry, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "STAKE",
      signature,
      net_balance
    );

    const stakeManagerPDA = new PublicKey(stake_manager);
    const stakeEntryPDA = new PublicKey(stake_entry);

    const platformConfig = await action.account.platformConfig.fetchNullable(CONSTANTS.PLATFORM_CONFIG_PDA);
    const stakeManager = await action.account.stakeManager.fetchNullable(stakeManagerPDA);

    if (!stakeManager || !platformConfig) {
      throw new Error('Failed to fetch on-chain state after transaction');
    }

    // Sync PlatformConfig state
    const { error: platformError } = await supabaseServer
      .from('platform_config')
      .update({
        total_staked: platformConfig.totalStaked,
        bonus_eligible_stake: platformConfig.bonusEligibleStake
      })
      .eq('id', true);

    // Sync StakeManager state
    const { error:managerError} = await supabaseServer.from('stake_managers')
    .update({
      total_staked: stakeManager.totalStaked,
      base_acts_claimed: stakeManager.baseActsClaimed.toNumber(),
      limited_amount: stakeManager.limitedAmount
    })
    .eq('user_id', user.id)

    // Sync StakeEntry state
    const { error:entryErr} = await supabaseServer.from('stake_entries')
    .update({
      claimed: true
    })
    .eq('public_key', stake_entry)

    if(platformError || managerError || entryErr) {
      throw new Error('Failed updating platform config, stake manager and entry on DB');
    }

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}