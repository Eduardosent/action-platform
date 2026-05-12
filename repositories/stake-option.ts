import { supabase } from '@/config/supabase-client';

export const StakeOptionRepository = {

async getStakeOptions() {
  const { data, error } = await supabase
    .from('stake_options')
    .select('*')
    .eq('is_active', true)
    .order('months', { ascending: true });

  if (error) {
    console.error('Error fetching stake options:', error);
    return [];
  }

  return data;
}
}