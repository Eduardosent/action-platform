import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';

const fillBuyOfferSchema = z.object({
  user_id: z.uuid(),
  offer: z.string(),
  buyer_investor: z.string(),
  seller_investor: z.string(),
  amount: z.number(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = fillBuyOfferSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, offer, buyer_investor, seller_investor, amount, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "FILL_BUY_OFFER",
      signature,
      net_balance
    );

    const [offerResult,buyerResult,sellerResult] = await Promise.all([
        supabaseServer.rpc('fill_offer', {
            target_public_key: offer,
            amount_to_subtract: amount
        }),
        supabaseServer.rpc('increment_investor', {
            public_key: buyer_investor,
            amount: amount
        }),
        supabaseServer.rpc('decrement_investor', {
            public_key: seller_investor,
            amount: amount
        })
    ])

    if (offerResult.error) throw Error("Database update offer failed");
    if (buyerResult.error || sellerResult.error) throw Error("Database update investors failed");

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}