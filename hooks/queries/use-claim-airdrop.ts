import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useWallet } from '@solana/wallet-adapter-react';
import { claimAirdrop } from '@/utils/methods/airdrop';
import { api } from '@/config';
import { useProfile } from './use-profile';

export const useClaimAirdrop = () => {
  const queryClient = useQueryClient();
  const { data: profile } = useProfile()
  const wallet = useWallet()

  return useMutation({
    mutationFn: async () => {
      if( !wallet.publicKey ) throw Error("Wallet not connected please first connect your wallet")
      if(!profile) return;
      if(profile.airdrop_claimed) throw Error("Airdrop Already Was Claimed")
      try{
        const tx = await claimAirdrop(wallet)
        if(!tx?.signature || !tx?.net_balance){
          throw Error("Error on transaction")
        }
        const { data } = await api.post('/api/airdrop/claim-airdrop', {
        user_id: profile.user_id,
        signature: tx.signature,
        net_balance: tx.net_balance
      });
      return data;
      }catch(error){
        throw Error(`Error:,${error}`)
      }
    },
    onSuccess: (data) => {
      toast.success('Airdrop Claimed Successfully!', {
        description: `Signature: ${data.tx.slice(0, 8)}...${data.tx.slice(-8)}`,
        action: {
          label: 'View',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.tx}?cluster=devnet`, '_blank')
        }
      });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
    },
    onError: (error: Error) => {
      toast.error('Ocurrió un Error', {
        description: error.message
      });
    },
  });
};