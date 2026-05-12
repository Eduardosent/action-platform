import { NextRequest, NextResponse } from 'next/server';
import { PublicKey } from "@solana/web3.js";
import { supabaseServer } from '@/config/supabase-server';
import { getAuthContext } from '@/utils/server';
import { connection } from '@/config/contracts';
import { claimSol } from '@/utils/methods/airdrop';
import z from 'zod';

const claimSolSchema = z.object({
  user_id: z.uuid(),
  address: z.string()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });

  let txSignature: string | undefined;
  let finalAmount = 0;
  let success = false;
  let errorMessage: string | undefined;
  
  const body = await req.json();

  //  Validate body using safeParse
  const { success: successBody, data, error } = claimSolSchema.safeParse(body);
  if (!successBody) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, address } = data;

  try {
    // Attempt Devnet Airdrop Faucet first
    const signature = await connection.requestAirdrop(new PublicKey(address), 1_000_000_000);
    const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
    await connection.confirmTransaction({ signature, blockhash, lastValidBlockHeight });
    
    txSignature = signature;
    finalAmount = 1;
    success = true;
  } catch (err) {
    try {
      // Fallback to custom Airdrop Contract
      txSignature = await claimSol(new PublicKey(address));
      finalAmount = 0.05;
      success = true;
    } catch (e: any) {
      errorMessage = e.message;
    }
  }

  // Database persistence on success
  if (success && user_id) {
    const now = Math.floor(Date.now() / 1000);
    
    const { error: dbError } = await supabaseServer
      .from('profiles')
      .update({ last_faucet_claim: now })
      .eq('user_id', user_id)
      .select();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }
  }

  if (success) {
    return NextResponse.json({ success: true, tx: txSignature, amount: finalAmount });
  } else {
    return NextResponse.json({ error: errorMessage || "Failed to claim" }, { status: 500 });
  }
}