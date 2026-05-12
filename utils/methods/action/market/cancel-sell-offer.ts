import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function cancelSellOffer(
    wallet: WalletContextState,
    offer: String
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const offerPDA = new PublicKey(offer);
    const offerAccount = await action.account.projectTokenOffer.fetch(offerPDA)
    if(!offerAccount) return;

    const projectAddress = offerAccount.project
    const sellerInvestor = getPDA(["investor",publicKey,projectAddress], action.programId)[0]

    const instruction = await action.methods
          .cancelSellOffer()
          .accounts(({
            creator: publicKey,
            project: offerAccount.project,
            investor: sellerInvestor,
            offer: offerPDA,
            projectMint: offerAccount.projectMint,
            projectTokenVault: getATA(offerAccount.projectMint, sellerInvestor, true),
            scrowVault: offerAccount.scrowVault,
            tokenProgram: TOKEN_2022_PROGRAM_ID,
          }) as any)
        .instruction();   

        const transaction = new anchor.web3.Transaction().add(instruction);
        const { blockhash } = await connection.getLatestBlockhash();
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = publicKey;
        
        const simulation = await connection.simulateTransaction(transaction);
        if (simulation.value.err) {
            console.error("Simulation Logs:", simulation.value.logs);
            throw new Error(`Simulation failed: ${JSON.stringify(simulation.value.err)}`);
        }

        const signature = await wallet.sendTransaction(transaction, connection);
        await connection.confirmTransaction(signature, "confirmed");
        const net_balance = await getPostBalance(signature);
        const seller_investor = sellerInvestor.toBase58()
        return {signature, net_balance, seller_investor, amount:offerAccount.amount};
}