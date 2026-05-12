import { action, connection, CONSTANTS } from "@/config/contracts";
import { getATA, getPDA, getPostBalance } from "@/utils/solana";
import * as anchor from "@coral-xyz/anchor"
import { TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { WalletContextState } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";

export async function invest(
    wallet: WalletContextState,
    project: string,
    amount: number
) {
    const publicKey = wallet.publicKey;
    if(!publicKey) return

    try {
        const projectPDA = new PublicKey(project);
        const investorPDA = getPDA(["investor", publicKey, projectPDA], action.programId)[0];

        const projectAccount = await action.account.project.fetchNullable(projectPDA)
        if(!projectAccount) throw new Error("Project not found");

        const projectMint = projectAccount.projectMint;
        const investorVault = getATA(projectMint, investorPDA, true)

        const instruction = await action.methods
            .invest(new anchor.BN(amount))
            .accounts(({
              investor: publicKey,
              platformConfig: CONSTANTS.PLATFORM_CONFIG_PDA,
              stakeManager: getPDA(["stake_manager", publicKey], action.programId)[0],
              project: projectPDA,
              investorState: investorPDA,
              projectMint: projectMint,
              usdMint: CONSTANTS.USD_MINT,
              investorTokenAta: investorVault,
              projectTokenAta: getATA(projectMint, projectPDA, true),
              investorUsdAta: getATA(CONSTANTS.USD_MINT, publicKey),
              projectUsdAta: getATA(CONSTANTS.USD_MINT, projectPDA),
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
        
        const net_balance = await getPostBalance(signature)
        const investor = investorPDA.toBase58()
        const investor_vault = investorVault.toBase58() // Corregido: antes tenías investorPDA aquí también

        return { signature, net_balance, investor, investor_vault };

    } catch (error: any) {
        console.error("Investment Transaction Failed:", error);
        if (error.logs) {
            console.error("Transaction Logs:", error.logs);
        }
        throw error;
    }
}