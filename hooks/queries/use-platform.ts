import { useQuery } from '@tanstack/react-query';
import { PlatformConfigRepository } from '@/repositories';

export const usePlatform = () => {
  return useQuery({
    queryKey: ['platform-config'],
    queryFn: async() => await PlatformConfigRepository.getPlatform(),
  });
};