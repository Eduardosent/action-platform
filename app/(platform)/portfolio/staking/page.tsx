'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useStakeOptions, useStakeEntries } from '@/hooks/queries';
import { ElevatedButton, TextBack } from '@/components/platform/ui';
import Link from 'next/link';
import { hasReachedTimeout } from '@/utils';

export default function StakingPage() {
  const [view, setView] = useState<'my-stakes' | 'stake-now'>('my-stakes');
  const [tick, setTick] = useState(0);

  const { data: options, isLoading: loadingOptions } = useStakeOptions();
  const { data: entries, isLoading: loadingEntries } = useStakeEntries();

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-8 min-h-screen bg-background text-foreground transition-colors duration-300">
      <TextBack to='portfolio'></TextBack>
      <header className="flex flex-col gap-1 mt-[-10px]">
        <h1 className="text-4xl font-light tracking-tight text-foreground uppercase italic leading-none">
          Staking
        </h1>
        <p className="text-text-secondary text-[11px] uppercase tracking-[0.3em] opacity-80">
          Maximize your ACT yield
        </p>
      </header>

      <div className="flex bg-surface p-1 rounded-2xl border border-border w-full md:w-fit shadow-sm">
        <button 
          onClick={() => setView('my-stakes')}
          className={`flex-1 md:flex-none md:px-12 py-3 text-[10px] font-bold rounded-xl transition-all uppercase tracking-widest
            ${view === 'my-stakes' ? 'bg-background text-foreground shadow-sm' : 'text-text-secondary hover:text-foreground'}`}
        >
          My Stakes
        </button>
        <button 
          onClick={() => setView('stake-now')}
          className={`flex-1 md:flex-none md:px-12 py-3 text-[10px] font-bold rounded-xl transition-all uppercase tracking-widest
            ${view === 'stake-now' ? 'bg-background text-foreground shadow-sm' : 'text-text-secondary hover:text-foreground'}`}
        >
          Stake Now
        </button>
      </div>

      <div className="w-full">
        {view === 'stake-now' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingOptions ? (
              <p className="col-span-full text-text-secondary text-center text-xs animate-pulse py-10 uppercase tracking-widest">Fetching options...</p>
            ) : (
              options?.map((option) => (
                <div key={option.public_key} className="group relative bg-surface border border-border p-6 rounded-[2.5rem] flex flex-col gap-6 transition-all hover:border-[#FFBF00]/60 overflow-hidden shadow-md hover:shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFBF00]/10 via-transparent to-transparent opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_40px_rgba(34,211,238,0.1)]" />

                  <div className="flex justify-between items-start relative z-10">
                    <div className="flex flex-col">
                      <span className="text-foreground font-light text-4xl italic leading-none">
                        {option.months}
                      </span>
                      <span className="text-[10px] text-text-secondary uppercase tracking-widest font-medium mt-1">Months</span>
                    </div>
                    <div className="bg-background/80 backdrop-blur-md p-2 rounded-full border border-border shadow-sm">
                      <Image src="/act-logo.png" alt="ACT" width={24} height={24} className="brightness-125 transition-all group-hover:scale-110" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-1 relative z-10">
                    <span className="text-[#FFBF00] text-2xl font-medium tracking-tight italic">
                      {option.apr}% <span className="text-xs not-italic text-text-secondary opacity-70">APR</span>
                    </span>
                  </div>
                  <Link href={`/portfolio/staking/${option.public_key}`} className="w-full">
                    <ElevatedButton color="#FFBF00" className="w-full text-[11px] py-3 tracking-widest">
                      SELECT OPTION
                    </ElevatedButton>
                  </Link>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loadingEntries ? (
              <p className="col-span-full text-text-secondary text-center text-xs animate-pulse py-10 uppercase tracking-widest">Loading entries...</p>
            ) : entries?.length === 0 ? (
              <div className="col-span-full text-center py-24 bg-surface rounded-[2.5rem] border border-dashed border-border flex flex-col gap-2">
                <p className="text-text-secondary text-xs uppercase tracking-[0.3em] font-medium">No active stakes</p>
              </div>
            ) : (
              entries?.map((entry) => {
                const {reached, left} = hasReachedTimeout(entry.start_timestamp, Number(entry.months));
                const isClaimed = entry.claimed === true;
                
                return (
                  <div key={entry.public_key} className="relative bg-surface border border-border p-8 rounded-[2.5rem] shadow-sm flex flex-col gap-6 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFBF00]/5 via-transparent to-transparent" />
                    
                    <div className="flex justify-between items-start relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-text-secondary text-[10px] uppercase tracking-[0.2em] font-bold">Staked Balance</span>
                        <span className="text-foreground font-light text-3xl leading-none">
                          {entry.amount} <span className="text-xs text-text-secondary italic">ACT</span>
                        </span>
                      </div>
                      <span className={`text-[9px] px-3 py-1 rounded-full uppercase font-black tracking-widest border backdrop-blur-md ${isClaimed ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-[#FFBF00]/10 text-[#FFBF00] border-[#FFBF00]/20'}`}>
                        {isClaimed ? 'Claimed' : 'Active'}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-end border-t border-border pt-6 relative z-10">
                      <div className="flex flex-col gap-1">
                        <span className="text-text-secondary text-[10px] uppercase tracking-widest font-bold">Total Rewards</span>
                        <span className={`${isClaimed ? 'text-emerald-500' : 'text-[#FFBF00]'} font-medium text-xl italic`}>
                          +{(Number(entry.expected_rewards_base) / 1e9).toFixed(4)} <span className="text-[10px]">ACT</span>
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        {isClaimed ? (
                          <button disabled className="px-6 py-2 bg-emerald-500/10 text-emerald-500/50 rounded-2xl text-[10px] font-bold uppercase border border-emerald-500/20 cursor-not-allowed">
                            Claimed
                          </button>
                        ) : reached ? (
                          <Link href={`/portfolio/staking/unstake/${entry.public_key}`}>
                          <button 
                          className="px-8 py-2 bg-[#FFBF00] text-background rounded-2xl text-[10px] font-black uppercase border border-[#FFBF00] shadow-[0_0_15px_rgba(255,191,0,0.3)] hover:scale-105 transition-all">
                            Claim
                          </button>
                          </Link>
                        ) : (
                          <>
                            <button className="px-6 py-2 bg-background/50 text-text-secondary rounded-2xl text-[10px] font-bold uppercase border border-border opacity-50 cursor-not-allowed">
                              Locked
                            </button>
                            {left && (
                              <span className="text-[9px] text-text-secondary uppercase tracking-tighter font-medium animate-pulse">
                                {left}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}