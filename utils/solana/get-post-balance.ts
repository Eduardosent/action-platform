import { connection } from "@/config";

export async function getPostBalance(signature: string){
    const txDetails = await connection.getTransaction(signature, {
                maxSupportedTransactionVersion: 0,
                commitment: 'confirmed'
            });
    
            let totalCostInSol = 0;
            if (txDetails?.meta) {
                const preBalance = txDetails.meta.preBalances[0];
                const postBalance = txDetails.meta.postBalances[0];
                // Calculate fee from signer balance change
                totalCostInSol = (postBalance - preBalance) / 1_000_000_000;
            }
            return totalCostInSol
}