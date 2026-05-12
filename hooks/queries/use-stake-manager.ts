import { useQuery } from '@tanstack/react-query';
import { StakeManagerRepository } from '@/repositories';
import { useAuth } from '../use-auth';

export function useStakeManager() {
    const { user } = useAuth()
    return useQuery({
        queryKey: ['stake-manager', user?.id],
        queryFn: async () => {
            return await StakeManagerRepository.getStakeManager(user!.id)
        },
        enabled: !!user?.id,
    })
}