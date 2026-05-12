import { supabase } from '@/config/supabase-client';

export const StakeEntryRepository = {

  async getStakeEntries(userId: string) {
    const { data, error } = await supabase
      .from('stake_entries')
      .select('*')
      .eq('user_id', userId)
      .order('start_timestamp', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },
};