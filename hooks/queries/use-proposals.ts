import { useQuery } from '@tanstack/react-query';
import { ProposalRepository } from '@/repositories';
import { useAuth } from '../use-auth';
import { Proposal } from '@/types/platform';

export const useProposals = () => {

  const {user} = useAuth()

  return useQuery<Proposal[]>({
    queryKey: ['project-proposals', user?.id],
    queryFn: async () => await ProposalRepository.getProposals(user!.id),
    enabled: !!user?.id,
  });
};