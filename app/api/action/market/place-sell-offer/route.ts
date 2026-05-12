import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';
import { action } from '@/config';
import { PublicKey } from '@solana/web3.js';

const placeSellOfferSchema = z.object({
  user_id: z.uuid(),
  offer: z.string(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = placeSellOfferSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, offer, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "PLACE_SELL_OFFER",
      signature,
      net_balance
    );

    const offerAddress = new PublicKey(offer)
    const offerAccount = await action.account.projectTokenOffer.fetchNullable(offerAddress)
    if(!offerAccount) { 
        throw Error("Offer Account not found")
    }

    const { error:offerError} = await supabaseServer.from('offers')
    .insert({
        public_key: offer,
        user_id: user.id,
        creator: offerAccount.creator.toBase58(),
        project: offerAccount.project.toBase58(),
        project_mint: offerAccount.projectMint.toBase58(),
        payment_mint: offerAccount.paymentMint.toBase58(),
        scrow_vault: offerAccount.scrowVault.toBase58(),
        order_type: 'sell',
        amount: offerAccount.amount,
        price: Number(offerAccount.price),
        target: offerAccount.target?.toBase58() || null,
    })

    if(offerError) throw Error ('Error creating the offer in the BD')

    const { error: rpcError } = await supabaseServer.rpc('decrement_investor', {
        public_key: offerAccount.creator.toBase58(),
        amount: offerAccount.amount,
    });

    if(rpcError) throw Error ('Error updating investor amount')

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}