export interface Investor {
  amount: number;
  bump: number;
  created_at: string;
  investor: string; 
  last_claimed_profits: number;
  locked: boolean;
  project: string; 
  project_token_vault: string;
  public_key: string; 
  user_id: string;   
  profits: number;
  project_details: ProjectDetails
}

export interface ProjectDetails {
  id: string;
  project_mint: string;
  target_funding: number;
  share_price: number;
  total_shares: number;
  status: string;
  symbol: string;
  title: string;
  token_image: string;
  total_profits_deposited: number;
}
