import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";

export async function buyIco(
    wallet: WalletContextState,
    amount: number
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const instruction = await action.methods
        .buyIco(new anchor.BN(amount))
        .accounts(({
          buyer: publicKey,
          platformConfig: CONSTANTS.PLATFORM_CONFIG_PDA,
          icoParticipant: getPDA(["ico_participant", publicKey], action.programId)[0],
          icoVault: CONSTANTS.ICO_VAULT,
          actMint: CONSTANTS.ACT_MINT,
          usdMint: CONSTANTS.USD_MINT,
          icoVaultTokenAccount: getATA(CONSTANTS.ACT_MINT, CONSTANTS.ICO_VAULT, true),
          buyerActAta: getATA(CONSTANTS.ACT_MINT, publicKey, true),
          buyerUsdAta: getATA(CONSTANTS.USD_MINT, publicKey),
          treasuryUsdAta: getATA(CONSTANTS.USD_MINT, CONSTANTS.TREASURY),
          tokenProgram: TOKEN_PROGRAM_ID,
          token2022Program: TOKEN_2022_PROGRAM_ID
        }) as any)
        .instruction();   

        const transaction = new anchor.web3.Transaction().add(instruction);
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

        const signature = await wallet.sendTransaction(transaction, connection);
        await connection.confirmTransaction(signature, "confirmed");
        const net_balance = await getPostBalance(signature)
        return {signature, net_balance };
}