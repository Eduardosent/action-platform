import { useQuery } from '@tanstack/react-query'
import { WalletRepository } from '@/repositories/wallet'
import { useWallet } from '@solana/wallet-adapter-react'
import { action } from '@/config'

export function useSolBalance() {

    const { publicKey } = useWallet()

    return useQuery({
        queryKey: ['sol-balance', publicKey?.toBase58()],
        queryFn: async () => {
            const address = publicKey?.toBase58();
            if(!address) return;
            const MINTS = {
                USDC: "usdcHucrYqP2ZuZsMBue7tbHRkmuqZw9saYswXPpvC9", // Devnet USDC Created by ACTION
                ACT: "actxg2dcMsMvH541seqTEA1d5zWWDU9ZXegAHU9mw7S" 
            };

            const [solBalance,usdc,act, response] = await Promise.all([
                WalletRepository.getSolBalance(address),
                WalletRepository.getBalanceByMint(address, MINTS.USDC),
                WalletRepository.getBalanceByMint(address, MINTS.ACT),
                fetch('https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd')
            ]);

            const dataPrice = await response.json();

            return {
                solBalance,
                usdc,
                act,
                solPrice: dataPrice.solana.usd
            }
        },
        enabled: !!publicKey?.toBase58(),
    })
}