import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { claimProfits } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

interface ClaimProfitsParams {
  project: string;
  symbol: string;
}

export const useClaimProfits = () => {
  const queryClient = useQueryClient();
  const wallet = useWallet();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ project, symbol }: ClaimProfitsParams) => {
      try {
        const tx = await claimProfits(wallet, project);

        if (!tx?.signature || !tx?.net_balance) {
          throw new Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/action/claim-profits', {
          user_id: user?.id,
          investor: tx.investor,
          signature: tx.signature,
          net_balance: tx.net_balance
        });

        return { 
          symbol,
          signature: data.tx
        };
      } catch (error: any) {
        throw new Error(`Error: ${error.message || error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('Claimed Profits Successful', {
        description: `Claimed Profits for ${data.symbol}`,
        action: {
          label: 'View Transaction',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['investor'] });
      queryClient.invalidateQueries({ queryKey: ['investor-details'] });
      queryClient.invalidateQueries({ queryKey: ['investors'] });
    },
    onError: (error: any) => {
      const msg = error.response?.data?.error || error.message;
      toast.error('Claim Error', {
        description: msg
      });
    },
  });
};