import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function claimProfits(
    wallet: WalletContextState,
    project: string
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    const projectPDA = new PublicKey(project);
    const investorPDA = getPDA(["investor", publicKey, projectPDA], action.programId)[0];

    const projectAccount = await action.account.project.fetchNullable(projectPDA)
    if(!projectAccount) return;

    const investorVault = getATA(projectAccount.projectMint, investorPDA, true)

    const instruction = await action.methods
        .claimProfits()
        .accounts(({
          investor: publicKey,
          investorState: investorPDA,
          project: projectPDA,
          projectMint: projectAccount.projectMint,
          usdMint: CONSTANTS.USD_MINT,
          investorProjectTokenVault: investorVault,
          projectVaultUsd: getATA(CONSTANTS.USD_MINT, projectPDA),
          investorUsdAta: getATA(CONSTANTS.USD_MINT, publicKey),
          projectTokenProgram: TOKEN_2022_PROGRAM_ID,
          usdTokenProgram: TOKEN_PROGRAM_ID,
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
        const investor = investorPDA.toBase58()
        return {signature, net_balance, investor };
}