import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';
import { action, connection, CONSTANTS } from '@/config';
import { PublicKey } from '@solana/web3.js';
import { getAccount, TOKEN_2022_PROGRAM_ID } from '@solana/spl-token';

const investSchema = z.object({
  user_id: z.uuid(),
  project: z.string(),
  investor: z.string(),
  investor_vault: z.string(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = investSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, project, investor, investor_vault, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "INVEST",
      signature,
      net_balance
    );

    const projectPDA = new PublicKey(project);
    const investorPDA = new PublicKey(investor);
    const investor_token_vault = new PublicKey(investor_vault);

    const [projectAccount, investorAccount, investorShares] = await Promise.all([
      action.account.project.fetchNullable(projectPDA),
      action.account.investor.fetchNullable(investorPDA),
      getAccount(connection, investor_token_vault, "confirmed", TOKEN_2022_PROGRAM_ID)
    ]);

    if(!projectAccount || !investorAccount || !investorShares){
        throw Error("Error fetching pda accounts")
    }

    const projectUpdates = {
      tokens_sold: projectAccount.tokensSold,
      ...(projectAccount.totalShares === projectAccount.tokensSold && { status: 'Development' })
    };

    const { error: projectErr } = await supabaseServer
      .from('projects')
      .update(projectUpdates)
      .eq('public_key', project);

    if (projectErr) throw new Error("Error updating proyecto: " + projectErr.message);

    const { error: invError } = await supabaseServer
    .from('investors')
    .upsert({
      public_key: investorPDA.toBase58(),
      user_id: user.id,
      investor: investorAccount.investor.toBase58(),
      project: investorAccount.project.toBase58(),
      project_token_vault: investorAccount.projectTokenVault.toBase58(),
      last_claimed_profits: investorAccount.lastClaimedProfits.toString(),
      locked: investorAccount.locked,
      amount: Number(investorShares.amount)
    }, {onConflict: 'public_key'});

    if (invError) throw new Error("Error updating investor: " + invError.message);

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}