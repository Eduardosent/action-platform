import { useQuery } from '@tanstack/react-query';
import { InvestorRepository } from '@/repositories';
import { Investor } from '@/types/platform';

export const useInvestorDetails = (investor:string| undefined) => {

  return useQuery<Investor | null>({
    queryKey: ['investor-details', investor],
    queryFn: async () => await InvestorRepository.getInvestorDetails(investor as string),
    enabled: !!investor,
  });
};