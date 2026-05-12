import { useQuery } from '@tanstack/react-query';
import { ProjectRepository } from '@/repositories';
import { GetProjectsParams } from '@/types/platform/queries';

export const useProjects = (query: GetProjectsParams) => {
  return useQuery({
    queryKey: ['projects',query],
    queryFn: async() => {
      const {data} = await ProjectRepository.getProjects(query.searchQuery)
      return data
    },
  });
};