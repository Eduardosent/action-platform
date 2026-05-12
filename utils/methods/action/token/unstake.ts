import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function unstake(
    wallet: WalletContextState,
    stakeEntry: string
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const stakeManagerPDA = getPDA(["stake_manager",publicKey],action.programId)[0]
    const stakeEntryPDA = new PublicKey(stakeEntry as string)

    const instruction = await action.methods
        .unstake()
        .accounts(({
          staker: publicKey,
          platformConfig: CONSTANTS.PLATFORM_CONFIG_PDA,
          stakeManager: stakeManagerPDA,
          stakeEntry: stakeEntryPDA,
          stakeVault: CONSTANTS.STAKE_VAULT,
          stakeRewardsVault: CONSTANTS.STAKE_REWARDS_VAULT,
          actMint: CONSTANTS.ACT_MINT,
          stakeVaultAta: getATA(CONSTANTS.ACT_MINT, CONSTANTS.STAKE_VAULT, true),
          stakeRewardsVaultAta: getATA(CONSTANTS.ACT_MINT, CONSTANTS.STAKE_REWARDS_VAULT, true),
          stakerActAta: getATA(CONSTANTS.ACT_MINT, publicKey, true),
          tokenProgram: TOKEN_2022_PROGRAM_ID
        }) as any)
        .instruction();   

        const transaction = new anchor.web3.Transaction().add(instruction);
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

        const signature = await wallet.sendTransaction(transaction, connection);
        await connection.confirmTransaction(signature, "confirmed");
        const net_balance = await getPostBalance(signature)
        const stake_manager = stakeManagerPDA.toBase58()
        const stake_entry = stakeEntryPDA.toBase58()
        return {signature, net_balance, stake_manager, stake_entry};
}