import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProposalRepository } from '@/repositories';
import { Proposal } from '@/types/forms/create-proposal';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export const useCreateProposal = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: Proposal) => ProposalRepository.createProposal(request),
    onSuccess: () => {
      toast.success('Proposal Submitted', {
        description: 'Your project has been successfully registered for review.',
      });
      // Invalidate queries to refresh any proposal lists
      queryClient.invalidateQueries({ queryKey: ['project-proposals'] });
      router.push('/projects/proposals');
    }, 
    onError: (error: any) => {
        console.log(error)
      toast.error('Submission Failed', {
        description: error.message
      });
    },
  });
};