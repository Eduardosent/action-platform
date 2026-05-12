import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { api } from '@/config';
import { useRouter } from 'next/navigation';
import { stake } from '@/utils/methods/action';
import { useWallet } from '@solana/wallet-adapter-react';
import { useAuth } from '../use-auth';

export const useStake = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const wallet = useWallet()
  const { user } = useAuth()

  return useMutation({
    mutationFn: async ({ amount, stakeOption }: { amount: number; stakeOption: string }) => {
      try{
        const tx = await stake(wallet, stakeOption, amount)
        if(!tx?.signature || !tx?.net_balance){
          throw Error("Error on transaction")
        }
        const { data } = await api.post('/api/action/token/stake', {
          user_id: user?.id,
          stake_manager: tx.stake_manager,
          stake_entry: tx.stake_entry,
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

      toast.success('Staking Successful', {
        description: `${data.amount} ACT tokens staked successfully`,
        action: {
          label: 'View Transaction',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.signature}?cluster=devnet`, '_blank')
        }
      });

      // 4. Invalidate related queries to update UI
      router.push('/portfolio/staking')
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['stake-manager'] });
      queryClient.invalidateQueries({ queryKey: ['stake-entries'] });
    },
    onError: (error: any) => {
        console.log(error)
      const msg = error.response?.data?.error || error.message;
      toast.error('Stake Error', {
        description: msg
      });
    },
  });
};