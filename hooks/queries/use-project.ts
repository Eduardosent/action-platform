import { useQuery } from '@tanstack/react-query';
import { ProjectRepository } from '@/repositories';

export const useProject = (id:string) => {
  return useQuery({
    queryKey: ['project',id],
    queryFn: async() => await ProjectRepository.getProject(id),
    enabled: !!id
  });
};