import { supabase } from '@/config/supabase-client';
import { Investor } from '@/types/platform';

export const InvestorRepository = {

  async getInvestors(userId: string) : Promise<Investor[]> {
    const { data, error } = await supabase
      .from('investors')
      .select(`
        *,
        project_details:projects (
          id,
          title,
          symbol,
          share_price,
          token_image,
          status,
          project_mint,
          total_profits_deposited
        )
      `)
      .eq('user_id', userId)

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },
  async getInvestorDetails(investor: string) {
      const { data, error } = await supabase
        .from('investors')
        .select('*, project_details:projects(*)')
        .eq('public_key', investor)
        .single()
      if (error) {
      throw new Error(error.message);
    }
    return data;
  },
  async getInvestorByProject(userId: string, project: string) : Promise<Investor | null> {
    const { data, error } = await supabase
      .from('investors')
      .select('*')
      .eq('user_id', userId)
      .eq('project', project) 
      .maybeSingle(); 

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },
};