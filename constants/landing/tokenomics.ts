export interface TokenAllocation {
  name: string;
  value: number; // Percentage
  tokens: number; // Absolute number
  color: string;
  description: string;
}

export interface VestingSchedule {
  stage: string;
  tgeUnlock: string; // Percentage unlocked at Token Generation Event
  cliff: string;
  vestingPeriod: string;
}

export type TokenomicsData = {
  totalSupply: number;
  ticker: string;
  chain: string;
  allocations: TokenAllocation[];
  vesting: VestingSchedule[];
};

export const ACTION_TOKENOMICS: TokenomicsData = {
  totalSupply: 1000000000,
  ticker: "$ACTION",
  chain: "Solana",
  allocations: [
    { 
      name: "public_ico", 
      value: 35, 
      tokens: 350000000, 
      color: "#00F0FF", // Neon Cyan
      description: "public_ico_description" // Clave INTL para la descripción
    },
    { 
      name: "staking_rewards", 
      value: 30, 
      tokens: 300000000, 
      color: "#3B82F6", // Blue
      description: "staking_rewards_description" 
    },
    { 
      name: "strategic_vault", 
      value: 20, 
      tokens: 200000000, 
      color: "#6366F1", // Indigo
      description: "strategic_vault_description" 
    },
    { 
      name: "development", 
      value: 10, 
      tokens: 100000000, 
      color: "#8B5CF6", // Purple
      description: "development_description" 
    },
    { 
      name: "founders", 
      value: 5, 
      tokens: 50000000, 
      color: "#10B981",
      description: "founders_description" 
    },
  ],
  vesting: [
    { stage: "development", tgeUnlock: "0%", cliff: "3_months", vestingPeriod: "50_months_linear" },
    { stage: "founders", tgeUnlock: "0%", cliff: "12_months", vestingPeriod: "50_months_linear" },
    { stage: "strategic_vault", tgeUnlock: "Liquid", cliff: "none", vestingPeriod: "market_maker_mandate" },
    { stage: "public_ico", tgeUnlock: "100%", cliff: "none", vestingPeriod: "fully_unlocked" },
    { stage: "staking", tgeUnlock: "0%", cliff: "none", vestingPeriod: "emission_curve" },
  ],
};