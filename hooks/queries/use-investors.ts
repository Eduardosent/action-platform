import { useQuery } from '@tanstack/react-query';
import { InvestorRepository } from '@/repositories';
import { useAuth } from '../use-auth';
import { Investor } from '@/types/platform';

export const useInvestors = () => {
  const { user } = useAuth();

  return useQuery<Investor[]>({
    queryKey: ['investors', user?.id],
    queryFn: async () => await InvestorRepository.getInvestors(user!.id),
    enabled: !!user?.id,
  });
};