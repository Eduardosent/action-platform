import { supabaseServer } from '@/config/supabase-server';
import { User } from '@supabase/supabase-js';

interface AuthContext {
  user: User | null;
  error: string | null;
  status: number;
}

export async function getAuthContext(req: Request): Promise<AuthContext> {
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) return { user: null, error: 'Unauthorized', status: 401 };

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabaseServer.auth.getUser(token);

    if (authError || !user) return { user: null, error: 'Invalid session', status: 401 };

    return { user, error: null, status: 200 };
  } catch (e: any) {
    return { user: null, error: e.message || 'Internal Server Error', status: 500 };
  }
}