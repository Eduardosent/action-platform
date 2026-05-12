import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z } from "zod";
import { supabaseServer } from '@/config/supabase-server';

const claimProfitsSchema = z.object({
  user_id: z.uuid(),
  investor: z.string(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req);
  if (!user) return NextResponse.json({ data: null, error: contextError }, { status: contextStatus });
  
  const body = await req.json();

  const { success, data, error } = claimProfitsSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, investor, signature, net_balance } = data;

  try {
    await verifyUserTransaction(
      user_id,
      "CLAIM_PROFITS",
      signature,
      net_balance
    );

    const { error: profitsError} = await supabaseServer.rpc('claim_profits_update', {
      target_public_key: investor
    });

    if(profitsError) throw new Error("Error updating profits: " + profitsError.message);

    return NextResponse.json({ success: true, tx: signature });

  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Failed to process stake" }, { status: 500 });
  }
}