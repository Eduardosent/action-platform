import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config';
import { Offer } from '@/types/platform';

export const useOffer = (publicKey: string) => {
  return useQuery<Offer>({
    queryKey: ['offer', publicKey],
    queryFn: async (): Promise<Offer> => {
      const { data } = await supabase
        .from('offers')
        .select(`
          *,
          project_details:project (*),
          payment_mint_details:payment_mint (*)
        `)
        .eq('public_key', publicKey)
        .single();

      if (!data) throw new Error('Offer not found');

      return data || null;
    },
    enabled: !!publicKey
  });
};