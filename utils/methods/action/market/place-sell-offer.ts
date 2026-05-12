import { action, connection, CONSTANTS } from "@/config/contracts";
import { PlaceOfferFormValues } from "@/types/forms/place-offer";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function placeSellOffer(
    wallet: WalletContextState,
    offerForm: PlaceOfferFormValues,
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const projectPDA = new PublicKey(offerForm.project);
    const paymentMint = new PublicKey(offerForm.payment_mint);
    const investorPDA = getPDA(["investor", publicKey, projectPDA], action.programId)[0];
    const offer = getPDA(["offer", publicKey, projectPDA], action.programId)[0];

    const projectAccount = await action.account.project.fetchNullable(projectPDA)
    if(!projectAccount) return;

    const instruction = await action.methods
        .createSellOffer(
            new anchor.BN(offerForm.amount),
            new anchor.BN(offerForm.price),
            offerForm.target ? new PublicKey(offerForm.target) : null
        )
        .accounts(({
          seller: publicKey,
          project: projectPDA,
          sellerInvestor: investorPDA,
          offer: offer,
          projectMint: projectAccount.projectMint,
          paymentMint: paymentMint,
          projectTokenVault: getATA(projectAccount.projectMint, investorPDA, true),
          scrowVault: getATA(projectAccount.projectMint, offer, true),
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
        return {signature, net_balance, offer };
}