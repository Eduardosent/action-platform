import { api } from '@/config';
import { supabase } from '@/config/supabase-client';
import { useAuth } from '@/hooks';
import { Proposal } from '@/types/forms/create-proposal';

export const ProposalRepository = {

  async getProposals(userId: string) {
    const { data, error } = await supabase
      .from('project_proposals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data;
  },

  async createProposal(request: Proposal) {
    try {
      const { data } = await api.post('/api/project-proposals/create', request.toFormData());
      return data;
    } catch (error: any) {
      const message = error.response?.data?.error || 'Failed to submit proposal';
      throw new Error(message);
    }
  },
};