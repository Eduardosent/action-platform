import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/config';

export const useStablecoins = () => {
  return useQuery({
    queryKey: ['stablecoins'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('stablecoins')
        .select('*')

      if (error) throw new Error(error.message);
      return data;
    },
  });
};