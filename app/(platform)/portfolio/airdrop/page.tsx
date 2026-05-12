'use client';

import React from 'react';
import { CheckCircle2, Gift, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useClaimSol, useClaimAirdrop, useProfile } from '@/hooks/queries';
import { useSolBalance } from '@/hooks/queries/use-sol-balance';
import { TextBack } from '@/components/platform/ui';

export default function ActionAirdropPage() {
  const { data:profile } = useProfile();
  const { data } = useSolBalance();
  const claimSol = useClaimSol();
  const claimAirdrop = useClaimAirdrop();

  const now = Math.floor(Date.now() / 1000);
  const isSolClaimed = now < (profile?.last_faucet_claim ?? 0) + 86400;
  
  const isClaimed = profile?.airdrop_claimed === true;

  // Validation: if no data or balance is 0, we block USDC claim
  const hasNoSol = !data || data.solBalance <= 0;

  const handleSolAirdrop = () => {
    if (!profile || isSolClaimed) return;
    claimSol.mutate();
  };

  return (
    <section className="bg-background min-h-screen max-w-4xl flex flex-col">
      {/* Title */}
      <TextBack to='Portfolio' className='mb-4'></TextBack>
      <h1 className="text-4xl font-black text-foreground tracking-tight mb-4">
        Action <span className="text-amber-500">Airdrop</span>
      </h1>

      {/* Main Description */}
      <p className="text-text-secondary text-lg leading-relaxed pb-8">
        Welcome to the <strong className="text-foreground">Action Beta</strong> platform. 
        This environment operates on the <span className="text-foreground font-semibold">Solana Devnet</span> so you can test the experience of investing in properties and businesses without using real capital. 
        Here you can claim <span className="text-foreground font-bold">100,000 test USDC</span> to explore the platform's features and invest in available assets within this beta version.
      </p>

      {/* 1. SOLANA DESCRIPTION */}
      <p className="text-text-secondary text-lg leading-relaxed pb-8">
        Solana is a <span className="text-cyan-400 font-medium">smart contract</span> blockchain. 
        You need <span className="text-purple-400 font-medium">SOL</span> to pay network fees and process your transactions.
      </p>

      <p className="text-gray-500 text-sm mb-2 text-center">
  (Only 1 claim per day)
</p>
      {/* SOL BUTTON */}
      <button
        onClick={handleSolAirdrop}
        disabled={claimSol.isPending || isSolClaimed}
        className={`self-center
          w-full lg:w-[350px]
          cursor-pointer relative flex items-center gap-4 px-8 py-4 mb-2 rounded-2xl font-black transition-all duration-300
          ${isSolClaimed 
            ? 'bg-surface text-text-secondary cursor-not-allowed border border-border' 
            : 'bg-gradient-to-r from-[#9945FF] to-[#14F195] text-white active:scale-95 shadow-lg shadow-purple-500/20'
          }
          ${claimSol.isPending ? 'opacity-70' : ''}
        `}
      >
        <span className="text-lg tracking-tight text-center w-full flex items-center justify-center gap-2">
          {claimSol.isPending ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Requesting SOL...
            </>
          ) : isSolClaimed ? (
            <>
              Claimed today
              <CheckCircle2 size={20} />
            </>
          ) : (
            'Claim SOL Faucet'
          )}
        </span>
      </button>

      {/* 3. EXTERNAL LINK */}
      <div className="w-full flex justify-center mb-12">
          <a 
              href="https://faucet.solana.com/" 
              target="_blank" 
              className="text-sm text-center tracking-widest text-purple-400 hover:text-cyan-400 transition-colors"
          >
              Go to official Solana Faucet ↗
          </a>
      </div>

      {/* USDC Button */}
      <button
        onClick={() => claimAirdrop.mutate()}
        disabled={isClaimed || claimAirdrop.isPending || hasNoSol}
        className={`
          self-center
          justify-center
          w-full lg:w-[350px]
          cursor-pointer relative flex items-center gap-4 px-8 py-4 rounded-2xl font-black transition-all duration-300
          ${(isClaimed || hasNoSol)
            ? 'bg-surface text-text-secondary cursor-not-allowed border border-border' 
            : 'bg-[#2775CA] text-white hover:bg-[#1e5da3] active:scale-95 shadow-lg shadow-blue-500/20'
          }
        `}
      >
        <div className="relative w-8 h-8 flex-shrink-0">
          <Image
            src="/usdc-logo.png" 
            alt="USDC Logo" 
            fill 
            className={(isClaimed || hasNoSol) ? 'grayscale opacity-50' : ''}
            style={{ objectFit: 'contain' }}
          />
        </div>

        <span className="text-lg tracking-tight">
          {claimAirdrop.isPending 
            ? 'Processing...' 
            : isClaimed 
              ? 'Claimed' 
              : hasNoSol 
                ? 'Needs SOL to claim' 
                : 'Claim 100,000 USDC'}
        </span>

        {isClaimed ? (
          <CheckCircle2 size={22} className="text-text-secondary" />
        ) : (
          <Gift size={22} className={`${!claimAirdrop.isPending && !hasNoSol && 'animate-bounce'}`} />
        )}
      </button>
    </section>
  );
}