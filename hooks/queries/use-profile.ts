import { useQuery } from '@tanstack/react-query';
import { ProfileRepository } from '@/repositories/profile';
import { useAuth } from '../use-auth';
import { Profile } from '@/types/platform';

export function useProfile() {
    const { user } = useAuth()
    return useQuery<Profile | null>({
        queryKey: ['profile', user?.id],
        queryFn: async () => {
            return await ProfileRepository.getProfile(user?.id as string)
        },
        enabled: !!user?.id,
    })
}