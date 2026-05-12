import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { useRouter } from 'next/navigation';
import { cancelSellOffer, cancelBuyOffer } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

export const useCancelOffer = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ offer, type }: { offer: string; type: 'sell' | 'buy' }) => {
      try {
        let tx;
        let payload: any = {
          user_id: user?.id,
          offer: offer,
        };

        if (type === 'sell') {
          tx = await cancelSellOffer(wallet, offer);
          
          if (!tx?.signature || !tx?.net_balance) throw new Error("Error on transaction");

          payload = {
            ...payload,
            seller_investor: tx.seller_investor,
            amount: tx.amount, 
            signature: tx.signature,
            net_balance: tx.net_balance,
          };
        } else {
          tx = await cancelBuyOffer(wallet, offer);

          if (!tx?.signature || !tx?.net_balance) throw new Error("Error on transaction");

          payload = {
            ...payload,
            buyer_investor: tx.buyer_investor,
            signature: tx.signature,
            net_balance: tx.net_balance,
          };
        }

        const { data } = await api.post(`/api/action/market/cancel-${type}-offer`, payload);

        return {
          signature: data.tx
        };
      } catch (error: any) {
        throw new Error(`Error: ${error.message || error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('Offer Cancelled', {
        description: 'Offer cancelled successfully.',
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
      toast.error('Cancel Error', {
        description: msg
      });
    },
  });
};