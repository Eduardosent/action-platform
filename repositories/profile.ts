import { supabase } from '@/config/supabase-client';
import { Profile } from '@/types/platform';
import { PostgrestSingleResponse } from '@supabase/supabase-js';

export const ProfileRepository = {

  async getProfile(userId: string) : Promise<Profile | null> {
    const { data, error }: PostgrestSingleResponse<Profile | null> = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle(); 

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },
};