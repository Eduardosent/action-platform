import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { useRouter } from 'next/navigation';
import { invest } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';
import { usePlatform } from './use-platform';
import { useSolBalance } from './use-sol-balance';
import { useStakeManager } from './use-stake-manager';

interface InvestParams {
  project: string;
  amount: number;
  symbol: string;
  price: number
}

export const useInvest = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();
  const { data: platformConfig } = usePlatform()
  const { data: stakeManager } = useStakeManager()

  return useMutation({
    mutationFn: async ({ project, amount, symbol, price }: InvestParams) => {
      try {
        const userStakedAmount = stakeManager?.total_staked || 0;
        const totalCost = amount * price;
        const stakeRatio = platformConfig?.stake_ratio ?? 0;

        if (stakeRatio === 0) throw new Error("Invalid stake ratio configuration.");

        const actsNeeded = totalCost / stakeRatio;

        if (userStakedAmount < actsNeeded) {
          throw new Error(`Insufficient Staked ACT. You need at least ${actsNeeded} ACT staked to invest $${totalCost}.`);
        }
        const tx = await invest(wallet, project, amount);

        if (!tx?.signature || !tx?.net_balance) {
          throw new Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/action/invest', {
          user_id: user?.id,
          project: project,
          investor: tx.investor,
          investor_vault: tx.investor_vault,
          signature: tx.signature,
          net_balance: tx.net_balance,
        });

        return { 
          signature: data.data, 
          amount, 
          symbol 
        };
      } catch (error: any) {
        throw new Error(`Error: ${error.message || error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('Invest Successful', {
        description: `${data.amount} ${data.symbol} Purchased`,
        action: {
          label: 'View Transaction',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      // Invalidar queries para refrescar la UI
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['investors'] });
      
      router.push('/portfolio');
    },
    onError: (error: any) => {
      console.error(error);
      const msg = error.response?.data?.error || error.message;
      toast.error('Invest Error', {
        description: msg
      });
    },
  });
};