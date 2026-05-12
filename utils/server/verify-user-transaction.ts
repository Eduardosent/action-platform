import { connection } from '@/config/contracts';
import { supabaseServer } from '@/config/supabase-server';
import { PublicKey } from '@solana/web3.js';

export async function verifyUserTransaction(
  user_id: string,
  type: string,
  signature: string,
  net_balance: number
) {
  // 1. Get signature status to check for errors
  const statusResult = await connection.getSignatureStatus(signature);
  const status = statusResult.value?.err ? 'FAILED' : 'SUCCESS';

  // 2. Save transaction log in Supabase
  const { error: transactionError } = await supabaseServer
    .from('transactions')
    .insert({
      user_id,
      signature,
      type,
      status,
      net_balance
    });

  if (transactionError) throw new Error(`Log error: ${transactionError.message}`);
}