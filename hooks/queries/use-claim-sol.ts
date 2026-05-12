import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '../use-auth';
import { useWallet } from '@solana/wallet-adapter-react';
import { api } from '@/config';

export const useClaimSol = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth()
  const { publicKey } = useWallet()

  return useMutation({
    mutationFn: async () => {
      if( !publicKey ) throw Error("Wallet not connected please first connect your wallet")
      const { data } = await api.post('/api/airdrop/claim-sol', {
        address: publicKey?.toBase58(),
        user_id: user?.id
      });
      return data;
    },
    onSuccess: (data) => {
      const amount = data.amount || 1;
      
      toast.success(`${amount} SOL claimed successfully`, {
        description: `Tx: ${data.tx.slice(0, 8)}...`,
        action: {
          label: 'Ver',
          onClick: () => window.open(`https://explorer.solana.com/tx/${data.tx}?cluster=devnet`, '_blank')
        }
      });
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      queryClient.invalidateQueries({ queryKey: ['sol-balance'] });
    },
    onError: (error: any) => {
      const msg = error.response?.data?.error || error.message;
      toast.error('Ocurrió un Error', {
        description: msg
      });
    },
  });
};