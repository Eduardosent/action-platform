import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { PlaceOfferFormValues } from '@/types/forms/place-offer';
import { useInvestors } from './use-investors';
import { useRouter } from 'next/navigation';
import { placeSellOffer } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

export const usePlaceSellOffer = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();
  const { data: investors } = useInvestors();

  return useMutation({
    mutationFn: async (params: PlaceOfferFormValues) => {
      try {
        const investorRecord = investors?.find(inv => inv.project === params.project);
        const userAmount = investorRecord?.amount || 0;

        if (userAmount < params.amount) {
          throw new Error(`Insufficient assets to sell. You own: ${userAmount}.`);
        }

        const tx = await placeSellOffer(wallet, params);

        if (!tx?.signature || !tx?.net_balance) {
          throw new Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/market/place-sell-offer', {
          user_id: user?.id,
          offer: tx.offer,
          signature: tx.signature,
          net_balance: tx.net_balance
        });

        return { 
          signature: data.data
        };
      } catch (error: any) {
        throw new Error(`Error: ${error.message || error}`);
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('Offer Placed', {
        description: 'Sell offer created successfully.',
        action: {
          label: 'View Transaction',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      router.push('/market');
      
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['investor'] });
      queryClient.invalidateQueries({ queryKey: ['investor-details'] });
      queryClient.invalidateQueries({ queryKey: ['investors'] });
      queryClient.invalidateQueries({ queryKey: ['offers'] });
    },
    onError: (error: any) => {
      const msg = error.response?.data?.error || error.message;
      toast.error('Place Offer Error', {
        description: msg
      });
    },
  });
};