import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function stake(
    wallet: WalletContextState,
    stakeOption: string,
    amount: number
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const platformConfigAccount = await action.account.platformConfig.fetchNullable(CONSTANTS.PLATFORM_CONFIG_PDA);

    const minStake = platformConfigAccount!.minStake;

    if (amount < minStake) {
        throw Error(`Min stake needed is ${minStake}`);
    }

    const stakeManagerPDA = getPDA(["stake_manager",publicKey],action.programId)[0]
    const stakeManagerAccount = await action.account.stakeManager.fetchNullable(stakeManagerPDA);
    const stakeCounter = stakeManagerAccount?.stakeCounter ?? 0;
    const counterBuffer = new anchor.BN(stakeCounter).toArrayLike(Buffer, "le", 2)
    const stakeEntryPDA = getPDA(["stake_entry",publicKey,counterBuffer],action.programId)[0]
    const icoParticipantPDA = getPDA(["ico_participant", publicKey], action.programId)[0]
    const icoParticipantAccount = await action.account.icoParticipant.fetchNullable(icoParticipantPDA)
    const icoParticipant = icoParticipantAccount ? icoParticipantPDA : null;

    const instruction = await action.methods
        .stake(new anchor.BN(amount))
        .accounts(({
          staker: publicKey,
          platformConfig: CONSTANTS.PLATFORM_CONFIG_PDA,
          stakeManager: stakeManagerPDA,
          stakeEntry: stakeEntryPDA,
          stakeOption: new PublicKey(stakeOption as string),
          icoParticipant: icoParticipant,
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