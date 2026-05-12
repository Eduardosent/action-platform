import { supabase } from '@/config/supabase-client';

export const StakeManagerRepository = {

  async getStakeManager(userId: string) {
    const { data, error } = await supabase
      .from('stake_managers')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },
};