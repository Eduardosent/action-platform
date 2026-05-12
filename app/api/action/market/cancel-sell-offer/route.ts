import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';

const cancelSellOfferSchema = z.object({
  user_id: z.uuid(),
  offer: z.string(),
  seller_investor: z.string(),
  amount: z.number(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = cancelSellOfferSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, offer, seller_investor, amount, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "CANCEL_SELL_OFFER",
      signature,
      net_balance
    );

    const [offerResult, investorResult] = await Promise.all([
      supabaseServer.from('offers').delete().eq('public_key',offer),
      supabaseServer.rpc('increment_investor', {
          public_key: seller_investor,
          amount: amount
      })
    ])

    if (offerResult.error) throw Error("Database update offer failed");
    if (investorResult.error) throw Error("Database update investor failed");

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}