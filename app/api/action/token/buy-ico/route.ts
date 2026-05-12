import { NextRequest, NextResponse } from 'next/server';
import { getAuthContext, verifyUserTransaction } from '@/utils/server';
import { z }from "zod"
import { supabaseServer } from '@/config/supabase-server';

const buyIcoSchema = z.object({
  user_id: z.uuid(),
  signature: z.string(),
  net_balance: z.number()
});

export async function POST(req: NextRequest) {
  const { user, status: contextStatus, error: contextError } = await getAuthContext(req)
  if(!user) return NextResponse.json({data:null, error: contextError },{status: contextStatus});
  
  const body = await req.json();

  //  Validate body using safeParse
  const { success, data, error } = buyIcoSchema.safeParse(body);
  if (!success) {
    return NextResponse.json({ data: null, error: error.message }, { status: 400 });
  }

  const { user_id, signature, net_balance } = data;

  try{
    await verifyUserTransaction(
      user_id,
      "BUY_ICO",
      signature,
      net_balance
    )

    // mark user is ico participant = true
    const { error: updateError } = await supabaseServer
      .from('profiles')
      .update({ ico_participant: true })
      .eq('user_id', user.id)
      .eq('ico_participant', false);

    if (updateError) throw new Error(`Profile update error: ${updateError.message}`);

    return NextResponse.json({ success: true, tx: signature});
  }catch(e: any){
    return NextResponse.json({ error: e.message || "Failed to claim" }, { status: 500 });
  }
}
