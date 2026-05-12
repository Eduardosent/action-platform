import { supabase } from '@/config/supabase-client';
import { PlatformConfig } from '@/types/platform';

export const PlatformConfigRepository = {

  async getPlatform(): Promise<PlatformConfig> {
    const { data, error: configError } = await supabase
    .from('platform_config')
    .select('*')
    .eq('id', true)
    .single();

    if (configError) {
      throw new Error(configError.message);
    }
    return data;
  },
}; 