'use client';
import { useParams, useRouter } from 'next/navigation';
import { useStakeEntries, useUnstake } from '@/hooks/queries';
import { ElevatedButton, TextBack } from '@/components/platform/ui';
import Image from 'next/image';

export default function UnstakeActionPage() {
  const { address } = useParams();
  const { data: entries } = useStakeEntries();
  const { mutate: unstake, isPending } = useUnstake();

  // Flexible search in case the DB still uses UUIDs instead of PDAs
  const entry = entries?.find(e => e.public_key === address || (e as any).id === address);

  if (!entry) return <div className="p-6 text-text-secondary uppercase text-xs tracking-widest">Entry not found...</div>;

  const decimalFactor = 1_000_000_000;
  const principal = entry.amount;
  const rewards = Number(entry.expected_rewards_base) / decimalFactor;
  const totalReceive = principal + rewards;

  return (
    <div className="flex flex-col gap-8 min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="flex flex-col gap-4">
        <TextBack to='staking'></TextBack>
        <h1 className="text-4xl font-light tracking-tight text-foreground uppercase italic leading-none">
          Unstake & Claim
        </h1>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
        {/* LEFT SIDE: ORIGINAL STAKE INFORMATION */}
        <div className="relative bg-surface border border-border p-8 rounded-[2.5rem] overflow-hidden shadow-2xl h-fit">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFBF00]/10 via-transparent to-transparent opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-transparent opacity-20" />
          
          <div className="relative z-10 flex flex-col gap-8">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-5xl font-light italic text-foreground leading-none">{entry.months}</span>
                <span className="text-xs text-text-secondary uppercase tracking-[0.3em] mt-2 font-medium">Months Locked</span>
              </div>
              <div className="bg-background/80 backdrop-blur-md p-4 rounded-full border border-border shadow-xl">
                <Image src="/act-logo.png" alt="ACT" width={40} height={40} className="brightness-125" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-8">
              <div className="flex flex-col">
                <span className="text-text-secondary text-[10px] uppercase tracking-widest mb-1">Staked Balance</span>
                <span className="text-foreground text-3xl font-medium italic">
                  {principal.toLocaleString()} <span className="text-xs">ACT</span>
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-text-secondary text-[10px] uppercase tracking-widest mb-1">Status</span>
                <span className="text-emerald-500 text-xl font-black italic uppercase tracking-tighter">Ready to Claim</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: REWARDS LIQUIDATION & WITHDRAWAL */}
        <div className="flex flex-col gap-6 bg-surface/30 p-8 rounded-[2.5rem] border border-border/50 h-fit">
          <div className="flex flex-col gap-2">
            <label className="text-text-secondary text-[10px] uppercase tracking-[0.2em] ml-2">Total Withdrawal</label>
            <div className="relative">
              {/* Read-only input-style container */}
              <div className="w-full bg-surface border border-border p-6 rounded-3xl flex items-center justify-between transition-all">
                <span className="text-4xl font-light text-foreground tracking-tighter italic">
                  {totalReceive.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </span>
                <span className="text-[#FFBF00] font-bold italic tracking-tighter">ACT</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 px-2">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-[10px] uppercase font-medium tracking-wider">Initial Deposit</span>
              <span className="text-foreground text-[12px] font-bold italic">
                {principal.toLocaleString()} ACT
              </span>
            </div>
            
            <div className="flex justify-between items-center border-t border-white/5 pt-3">
              <span className="text-text-secondary text-[10px] uppercase font-medium tracking-wider">Accumulated Yield</span>
              <span className="text-emerald-500 text-[14px] font-black italic">
                +{rewards.toLocaleString(undefined, { minimumFractionDigits: 4 })} ACT
              </span>
            </div>
          </div>

          <ElevatedButton 
            onClick={() => unstake({
              entry_pda: entry.public_key,
              amount: entry.amount,
              expected_rewards: entry.expected_rewards_base
            })}
            color="#FFBF00" 
            className="w-full py-5 text-xs tracking-[0.3em] mt-4 transition-all duration-300"
            disabled={isPending}
          >
            {isPending ? 'PROCESSING TRANSACTION...' : 'CONFIRM UNSTAKE'}
          </ElevatedButton>
          
          <p className="text-center text-[9px] text-text-secondary uppercase tracking-widest opacity-40 italic">
            This action will return your principal and rewards to your wallet.
          </p>
        </div>
      </main>
    </div>
  );
}