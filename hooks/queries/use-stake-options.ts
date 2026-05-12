import { useQuery } from '@tanstack/react-query';
import { StakeOptionRepository } from '@/repositories';

export const useStakeOptions = () => {
  return useQuery({
    queryKey: ['stake-options'],
    queryFn: async() => await StakeOptionRepository.getStakeOptions(),
  });
};