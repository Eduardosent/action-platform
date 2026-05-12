export interface Profile {
  user_id: string;
  action_score: number;
  profile_image: string | null;
  airdrop_claimed: boolean;
  last_faucet_claim: numeric;
  ico_participant: boolean;
}
