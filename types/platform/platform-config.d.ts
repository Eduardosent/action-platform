export interface PlatformConfig {
  id: boolean;
  pda_address: string;
  authority_pubkey: string;
  treasury_pubkey: string;
  mint_rewards_vault: string;
  action_rewards_vault: string;
  initialization_date: number;
  last_action_rewards: number;
  last_rewards_amount: number;
  total_staked: number;
  bonus_eligible_stake: number;
  min_for_bonus: number;
  stake_ratio: number;
  min_stake: number;
  locked_stake: boolean;
  reward_days: number;
  bump: number;
}