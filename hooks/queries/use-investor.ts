import { useQuery } from '@tanstack/react-query';
import { InvestorRepository } from '@/repositories';
import { useAuth } from '../use-auth';
import { Investor } from '@/types/platform';

export const useInvestor = (project:string) => {
  const { user } = useAuth();

  return useQuery<Investor | null>({
    queryKey: ['investor', user?.id, project],
    queryFn: async () => await InvestorRepository.getInvestorByProject(user!.id, project),
    enabled: !!user?.id && !!project,
  });
};