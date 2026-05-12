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
    const stakeEntry = await action.account.stakeEntry.fetchNullable(stakeEntryPDA);

    if (!stakeManager || !stakeEntry || !platformConfig) {
      throw new Error('Failed to fetch on-chain state after transaction');
    }

    const { error: platformError } = await supabaseServer
      .from('platform_config')
      .update({
        total_staked: platformConfig.totalStaked,
        bonus_eligible_stake: platformConfig.bonusEligibleStake
      })
      .eq('id', true);

    if (platformError) throw new Error(`Platform sync error: ${platformError.message}`);

    // Sync Stake Manager state
    const { error: managerError } = await supabaseServer
      .from('stake_managers')
      .upsert({
        user_id: user.id,
        staker: stakeManager.staker.toBase58(),
        last_bonus_claim: stakeManager.lastBonusClaim.toNumber(),
        total_bonus_usd: stakeManager.totalBonusUsd.toNumber(),
        total_staked: stakeManager.totalStaked,
        base_acts_claimed: stakeManager.baseActsClaimed.toNumber(),
        limited_amount: stakeManager.limitedAmount,
        stake_counter: stakeManager.stakeCounter,
        bump: stakeManager.bump,
      }, { onConflict: 'user_id' });

    if (managerError) throw new Error(`Manager sync: ${managerError.message}`);

    // Register new stake entry
    const { error: entryError } = await supabaseServer
      .from('stake_entries')
      .insert({
        public_key: stakeEntryPDA.toBase58(),
        staker: stakeEntry.staker.toBase58(),
        start_timestamp: stakeEntry.startTimestamp.toNumber(), 
        expected_rewards_base: stakeEntry.expectedRewardsBase.toNumber(),
        is_limited: stakeEntry.isLimited,
        amount: stakeEntry.amount,
        months: stakeEntry.months,
        apr: stakeEntry.apr,
        bump: stakeEntry.bump,
        user_id: user.id
      });

    if (entryError) throw new Error(`Entry sync: ${entryError.message}`);

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}