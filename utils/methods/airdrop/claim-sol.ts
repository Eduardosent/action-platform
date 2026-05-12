import { airdrop, CONSTANTS } from "@/config/contracts";
import { getPDA } from "@/utils/solana";
import { Keypair, PublicKey, Transaction, sendAndConfirmTransaction } from "@solana/web3.js";

export async function claimSol(
    receiver: PublicKey
) {
    // 1. Reconstruct the funder keypair correctly
    const funder = Keypair.fromSecretKey(
        Uint8Array.from(JSON.parse(process.env.FUNDER_PRIVKEY!))
    );
    
    // 2. Get connection from the existing airdrop object
    const connection = airdrop.provider.connection;

    // 3. Build the instruction manually to bypass the missing Provider.sendAndConfirm
    const instruction = await airdrop.methods
        .claimSol()
        .accounts(({
            payer: funder.publicKey,
            user: receiver,
            airdropVault: getPDA(
                ["airdrop_vault", CONSTANTS.AIRDROP_ADMIN, CONSTANTS.USD_MINT], 
                airdrop.programId
            )[0]
        }) as any)
        .instruction();

    const transaction = new Transaction().add(instruction);
    
    // 4. Send and confirm using the connection and the env keypair
    const signature = await sendAndConfirmTransaction(
        connection,
        transaction,
        [funder],
        { 
            skipPreflight: false, 
            commitment: "confirmed" 
        }
    );

    return signature;
}