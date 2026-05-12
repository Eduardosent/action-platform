import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { PlaceOfferFormValues } from '@/types/forms/place-offer';
import { useSolBalance } from './use-sol-balance';
import { useRouter } from 'next/navigation';
import { placeBuyOffer } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

export const usePlaceBuyOffer = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet();
  const { user } = useAuth();
  const { usdc } = useSolBalance().data ?? {};

  return useMutation({
    mutationFn: async (params: PlaceOfferFormValues) => {
      try {
        const userAmount = usdc || 0;
        const totalCost = params.amount * params.price;

        if (userAmount < totalCost) {
          throw new Error(`Insufficient stablecoin to buy. You have: ${userAmount}.`);
        }

        const tx = await placeBuyOffer(wallet, params);

        if (!tx?.signature || !tx?.net_balance) {
          throw new Error("Error on transaction");
        }

        const { data } = await api.post('/api/action/market/place-buy-offer', {
          user_id: user?.id,
          offer: tx.offer,
          buyer_investor: tx.buyer_investor,
          project_token_vault: tx.project_token_vault,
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
        description: 'Buy offer created successfully.',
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