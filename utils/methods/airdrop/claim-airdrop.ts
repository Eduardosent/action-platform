import { airdrop, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";

export async function claimAirdrop(
    wallet: WalletContextState
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return
    const airdropVault = getPDA(
        ["airdrop_vault",CONSTANTS.AIRDROP_ADMIN,CONSTANTS.USD_MINT], 
        airdrop.programId
    )[0];

    const instruction = await airdrop.methods
        .claimAirdrop(new anchor.BN(100_000))
        .accounts(({
            claimer: publicKey,
            airdropVault: airdropVault,
            claimerState: getPDA(
                ["claimer",publicKey,airdropVault], 
                airdrop.programId
            )[0],
            tokenMint: CONSTANTS.USD_MINT,
            tokenVault: getATA(CONSTANTS.USD_MINT, airdropVault),
            claimerVault: getATA(CONSTANTS.USD_MINT, publicKey),
            tokenProgram: TOKEN_PROGRAM_ID
        }) as any)
        .instruction()     

        const transaction = new anchor.web3.Transaction().add(instruction);
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;

        const signature = await wallet.sendTransaction(transaction, connection);
        await connection.confirmTransaction(signature, "confirmed");
        const net_balance = await getPostBalance(signature)
        return {signature, net_balance};
}