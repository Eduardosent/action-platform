import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function cancelBuyOffer(
    wallet: WalletContextState,
    offer: String
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const offerPDA = new PublicKey(offer);
    const offerAccount = await action.account.projectTokenOffer.fetch(offerPDA)
    if(!offerAccount) return;

    const projectAddress = offerAccount.project
    const buyerInvestor = getPDA(["investor",publicKey,projectAddress], action.programId)[0]

    const instruction = await action.methods
          .cancelBuyOffer()
          .accounts(({
            creator: publicKey,
            project: projectAddress,
            investor: buyerInvestor,
            offer: offerPDA,
            paymentMint: offerAccount.paymentMint,
            projectTokenVault: getATA(offerAccount.projectMint, buyerInvestor, true),
            buyerPaymentAta: getATA(offerAccount.paymentMint, publicKey),
            scrowVault: offerAccount.scrowVault,
            projectTokenProgram: TOKEN_2022_PROGRAM_ID,
            paymentTokenProgram: TOKEN_PROGRAM_ID,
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
        const buyer_investor = buyerInvestor.toBase58()
        return {signature, net_balance, buyer_investor };
}