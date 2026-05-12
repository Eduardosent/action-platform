import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';
import { action, connection } from '@/config';
import { PublicKey } from '@solana/web3.js';
import { getAccount, TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from '@solana/spl-token';

const placeBuyOfferSchema = z.object({
  user_id: z.uuid(),
  offer: z.string(),
  buyer_investor: z.string(),
  project_token_vault: z.string(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = placeBuyOfferSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, offer, buyer_investor, project_token_vault, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "PLACE_BUY_OFFER",
      signature,
      net_balance
    );

    const offerAddress = new PublicKey(offer)
    const buyerInvestor = new PublicKey(buyer_investor)
    const projectTokenVault = new PublicKey(project_token_vault)

    const [offerAccount , buyerInvestorAccount, buyerShares] = await Promise.all([
        action.account.projectTokenOffer.fetchNullable(offerAddress),
        action.account.investor.fetchNullable(buyerInvestor),
        getAccount(connection, projectTokenVault, "confirmed", TOKEN_2022_PROGRAM_ID)
    ])

    if(!offerAccount || !buyerInvestorAccount || !buyerShares)throw Error('Offer Account not found')

    await supabaseServer.from('offers')
    .insert({
        public_key: offer,
        user_id: user.id,
        creator: offerAccount.creator.toBase58(),
        project: offerAccount.project.toBase58(),
        project_mint: offerAccount.projectMint.toBase58(),
        payment_mint: offerAccount.paymentMint.toBase58(),
        scrow_vault: offerAccount.scrowVault.toBase58(),
        order_type: 'buy',
        amount: offerAccount.amount,
        price: Number(offerAccount.price),
        target: offerAccount.target?.toBase58() || null
    })

    const { error: investorError} = await supabaseServer.from('investors')
    .upsert({
        public_key: buyerInvestor.toBase58(),
        user_id: user.id,
        investor: buyerInvestorAccount.investor.toBase58(),
        project: buyerInvestorAccount.project.toBase58(),
        project_token_vault: projectTokenVault.toBase58(),
        last_claimed_profits: Number(buyerInvestorAccount.lastClaimedProfits),
        amount: Number(buyerShares.amount),
        locked: buyerInvestorAccount.locked,
    })

    if(investorError)throw Error(`Error upserting investor:${investorError?.message}`)

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}