import { action, connection, CONSTANTS } from "@/config/contracts";
import { PlaceOfferFormValues } from "@/types/forms/place-offer";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function placeBuyOffer(
    wallet: WalletContextState,
    offerForm: PlaceOfferFormValues,
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const projectPDA = new PublicKey(offerForm.project);
    const paymentMint = new PublicKey(offerForm.payment_mint);
    const buyerInvestor = getPDA(["investor", publicKey, projectPDA], action.programId)[0];
    const offer = getPDA(["offer", publicKey, projectPDA], action.programId)[0];

    const projectAccount = await action.account.project.fetchNullable(projectPDA)
    if(!projectAccount) return;

    const projectTokenVault = getATA(projectAccount.projectMint, buyerInvestor, true)

    const instruction = await action.methods
        .createBuyOffer(
            new anchor.BN(offerForm.amount),
            new anchor.BN(offerForm.price),
            offerForm.target ? new PublicKey(offerForm.target) : null
        )
        .accounts(({
          buyer: publicKey,
          project: projectPDA,
          buyerInvestor: buyerInvestor,
          offer: offer,
          projectMint: projectAccount.projectMint,
          paymentMint: paymentMint,
          projectTokenVault: projectTokenVault,
          buyerPaymentAta: getATA(paymentMint, publicKey),
          scrowVault: getATA(CONSTANTS.USD_MINT, offer),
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
        const project_token_vault = projectTokenVault.toBase58()
        return {signature, net_balance, offer, buyer_investor, project_token_vault };
}