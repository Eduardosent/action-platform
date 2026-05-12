import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { useRouter } from 'next/navigation';
import { fillSellOffer } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';
import { useSolBalance } from './use-sol-balance';

export const useFillSellOffer = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();
  const { usdc } = useSolBalance().data ?? {};

  return useMutation({
    mutationFn: async (params: { offer: string; amount: number; price: number; project: string; }) => {
      try {
        const userAmount = usdc || 0;
        const totalCost = params.amount * params.price;

        if (userAmount < totalCost) {
          throw new Error(`Insufficient stablecoin to buy. You have: ${userAmount}.`);
        }

        const tx = await fillSellOffer(wallet, params.offer, params.amount);

        if (!tx?.signature || !tx?.net_balance) {
          throw new Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/market/fill-sell-offer', {
          user_id: user?.id,
          offer: params.offer,
          buyer_investor: tx.buyer_investor,
          amount: params.amount,
          signature: tx.signature,
          net_balance: tx.net_balance,
        });

        return {
          signature: data.tx
        };
      } catch (error: any) {
        throw new Error(`Error: ${error.message || error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('Offer Filled', {
        description: 'Offer filled successfully.',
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
      queryClient.invalidateQueries({ queryKey: ['offers'] });
      queryClient.invalidateQueries({ queryKey: ['offer'] });

      router.push('/market');
    },
    onError: (error: any) => {
      const msg = error.response?.data?.error || error.message;
      toast.error('Fill Offer Error', {
        description: msg
      });
    },
  });
};