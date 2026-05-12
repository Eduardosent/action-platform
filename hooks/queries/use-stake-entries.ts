import { StakeEntryRepository } from '@/repositories';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../use-auth';
export const useStakeEntries = () => {
  const { user } = useAuth()
  return useQuery({
    queryKey: ['stake-entries'],
    queryFn: async() => await StakeEntryRepository.getStakeEntries(user!.id),
    enabled: !!user?.id
  });
};