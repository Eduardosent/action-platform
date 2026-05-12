import { Project } from "./project";
import { Stablecoin } from "./stablecoin";

export interface Offer {
  user_id: string;
  public_key: string;
  target: string | null;
  creator: string;
  project: string;
  project_details: Project;
  project_mint: string;
  payment_mint: string;
  payment_mint_details: Stablecoin;
  scrow_vault: string;
  price: number;
  amount: number;
  order_type: 'sell' | 'buy';
  bump: number;
}