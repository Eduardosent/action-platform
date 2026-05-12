import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { buyIco } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

export const useBuyIco = () => {
  const queryClient = useQueryClient();
  const wallet = useWallet()
  const { user } = useAuth()

  return useMutation({
    mutationFn: async (amount: number) => {
      // 1. Validation before request
      if (amount < 100 || amount > 100000) {
        toast.error('Invalid Amount', {
          description: 'The amount must be between 100 and 100,000 ACT'
        });
        return;
      }
      try{
        const tx = await buyIco(wallet, amount)
        if(!tx?.signature || !tx?.net_balance){
          throw Error("Error on transaction")
        }
        const { data } = await api.post('/api/action/token/buy-ico', {
          user_id: user?.id,
          signature: tx.signature,
          net_balance: tx.net_balance
        });
        return { signature: data.data, amount }; 
      }catch(error){
        throw Error(`Error:,${error}`)
      }
    },
    onSuccess: (data) => {
      if (!data) return;

      toast.success('ICO Purchase Successful', {
        description: `${data.amount} ACT tokens bought successfully`,
        action: {
          label: 'View',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
    onError: (error: any) => {
      const msg = error.response?.data?.error || error.message;
      toast.error('Error Occurred', {
        description: msg
      });
    },
  });
};