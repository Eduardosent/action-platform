import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config';

export const useOffers = () => {
  return useQuery({
    queryKey: ['offers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('offers')
        .select(`
          *,
          project_details:project (*),
          payment_mint_details:payment_mint (*)
        `);

      if (error) throw new Error(error.message);
      return data;
    },
  });
};