import * as anchor from "@coral-xyz/anchor";
import { PublicKey, Connection } from "@solana/web3.js";
import { Action } from "@/types/contract/action";
import { SolanaAnchor } from "@/types/contract/solana-airdrop";
import AirdropIDL from "@/idl/airdrop.json";
import ActionIDL from "@/idl/action.json";
import { SOLANA_RPC } from './env';
import { getPDA } from "@/utils/solana";

export const connection = new Connection(SOLANA_RPC, 'confirmed');

// --- Anchor Program Instance ---
export const airdrop = new anchor.Program<SolanaAnchor>( //to claim sol and mock usdc
  AirdropIDL as any,
  { connection } as anchor.Provider
);
export const action = new anchor.Program<Action>(
  ActionIDL as any,
  { connection } as anchor.Provider
);

export const CONSTANTS = {
  // Airdrop Admin
  AIRDROP_ADMIN: new PublicKey("EVTGKtY58pfBgbhbAaziTAErMpDTshZjGaRHqjYBN4W3"),
  // Main authority for the program
  AUTHORITY: new PublicKey("4bhmEGzVsZEK8dU5iXpYAAsrtAzLovKxKyH2MBJqLdsS"),
  // Treasury wallet for funds collection
  TREASURY: new PublicKey("DbDjdW3aeXr4UPQ4MfEazYfEeieh9EeTzfyjj9NSsiCH"),
  // Token Mint Addresses
  USD_MINT: new PublicKey("usdcHucrYqP2ZuZsMBue7tbHRkmuqZw9saYswXPpvC9"),
  ACT_MINT: new PublicKey("actxg2dcMsMvH541seqTEA1d5zWWDU9ZXegAHU9mw7S"),
  // Platform Configuration Program Derived Address (PDA)
  PLATFORM_CONFIG_PDA: getPDA(["config"],action.programId)[0],
  // Vault Addresses
  ICO_VAULT: getPDA(["ico_vault"],action.programId)[0],
  STAKE_VAULT: getPDA(["stake_vault"],action.programId)[0],
  STAKE_REWARDS_VAULT: getPDA(["stake_rewards_vault"],action.programId)[0],
  FOUNDERS_VAULT: getPDA(["founders_vault"],action.programId)[0],
  DEV_VAULT: getPDA(["dev_vault"],action.programId)[0],
  STRATEGIC_VAULT: getPDA(["strategic_vault"],action.programId)[0],
};