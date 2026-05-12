export type ProposalStatus = 'pending' | 'approved' | 'rejected';

export interface Proposal {
  id: string;
  created_at: string;
  user_id: string;
  title: string;
  symbol: string;
  description: string;
  target_funding: number;
  total_shares: number;
  share_price: number;
  purchase_limit_percentage: number;
  image_urls: string[];
  document_urls: string[];
  status: ProposalStatus;
}