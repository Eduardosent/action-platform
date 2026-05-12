import { supabase } from "@/config";
import { Project } from "@/types/platform";

export const ProjectRepository = {
  async getProjects(searchQuery = '', page = 0, limit = 10) {
    const from = page * limit;
    const to = from + limit - 1;

    let request = supabase
      .from('projects')
      .select('*', { count: 'exact' });

    if (searchQuery.trim() !== '') {
      request = request.ilike('symbol', `%${searchQuery}%`);
    }

    const { data, error, count } = await request
      .order('symbol', { ascending: true })
      .range(from, to);

    if (error) {
      console.error("Error en ProjectRepository:", error);
      throw new Error(error.message);
    }

    return {
      data: data || [],
      totalCount: count || 0,
      hasMore: (count || 0) > to + 1
    };
  },
  async getProject(id:string): Promise<Project> {

    const {data,error} = await supabase
      .from('projects')
      .select('*')
      .eq('id',id)
      .single()
      console.log(data,error)

    if (error) {
      throw new Error(error.message);
    }

    return data || null;
  },
};