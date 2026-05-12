export interface Project {
  id: string;
  public_key: string;
  admin: string;
  user_id: string;
  title: string;
  symbol: string;
  description: string;
  image_urls: string[];
  token_image: string;
  project_mint: string;
  project_token_vault: string;
  project_vault_usd: string;
  target_funding: number;
  share_price: number;
  total_shares: number;
  tokens_sold: number;
  purchase_limit: number;
  total_profits_deposited: number;
  status: 'Presale' | 'Funding' | 'Profits' | 'Cancelled';
  commission_rate: number;
  commission_paid: boolean;
  balance_at_cancellation: number;
  cancellation_timestamp: string | null;
  created_at: string;
  document_urls: string[];
  bump: number;
}