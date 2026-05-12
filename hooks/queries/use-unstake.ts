import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { formatBalance } from '@/utils';
import { api } from '@/config';
import { useRouter } from 'next/navigation';
import { useAuth } from '../use-auth';
import { useWallet } from '@solana/wallet-adapter-react';
import { unstake } from '@/utils/methods/action';

interface UnstakeParams {
  entry_pda: string;
  amount: number;
  expected_rewards: number; 
}

export const useUnstake = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ entry_pda, amount, expected_rewards }: UnstakeParams) => {
      try {
        const tx = await unstake(wallet, entry_pda);
        if (!tx?.signature || !tx?.net_balance) {
          throw Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/token/stake', {
          user_id: user?.id,
          stake_manager: tx.stake_manager,
          stake_entry: tx.stake_entry,
          signature: tx.signature,
          net_balance: tx.net_balance
        });
        
        const decimalFactor = 1_000_000_000;
        const totalAmount = amount + (expected_rewards) / decimalFactor;
  
        return { 
          signature: data.data, 
          amount: totalAmount 
        }; 
      } catch (error) {
        throw Error(`Error: ${error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      // Format balance to display maximum 4 decimals
      const displayAmount = formatBalance(data.amount, 4);

      toast.success('Unstake Successful', {
        description: `${displayAmount} ACT tokens (Principal + Rewards) claimed successfully`,
        action: {
          label: 'View Transaction',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      // Invalidate queries to refresh UI state
      router.push('/portfolio/staking');
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['stake-manager'] });
      queryClient.invalidateQueries({ queryKey: ['stake-entries'] });
    },
    onError: (error: any) => {
      console.error(error);
      const msg = error.response?.data?.error || error.message;
      toast.error('Unstake Error', {
        description: msg
      });
    },
  });
};