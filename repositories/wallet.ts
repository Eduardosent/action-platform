import { PublicKey } from '@solana/web3.js';
import { connection } from '@/config';

export const WalletRepository = {
async getSolBalance(address: string) {
    const balance = await connection.getBalance(new PublicKey(address), 'confirmed');
    return balance / 1e9; 
},

  async getTokenBalance(ataAddress: PublicKey): Promise<number> {
    const result = await connection.getTokenAccountBalance(ataAddress, 'confirmed');
    return result.value.uiAmount || 0;
  },

  async getBalanceByMint(walletAddress: string, mintAddress: string): Promise<number> {
    try {
      const userPubKey = new PublicKey(walletAddress);
      const mintPubKey = new PublicKey(mintAddress);

      const response = await connection.getTokenAccountsByOwner(userPubKey, {
        mint: mintPubKey,
      }, 'confirmed');

      if (response.value.length === 0) return 0;

      const ataPublicKey = response.value[0].pubkey;
      return await this.getTokenBalance(ataPublicKey)
    } catch (error) {
      console.error("Error consultando balance del mint:", error);
      return 0;
    }
  },
};