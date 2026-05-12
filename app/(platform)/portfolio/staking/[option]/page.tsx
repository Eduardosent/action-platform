'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useStakeOptions, useSolBalance, usePlatform, useStake, useProfile } from '@/hooks/queries';
import { ElevatedButton, TextBack } from '@/components/platform/ui';
import Image from 'next/image';
import { BadgeCheck } from 'lucide-react'; // Added for the icon

export default function StakeActionPage() {
  const { option } = useParams();
  const { data: platform } = usePlatform();
  const { data: options } = useStakeOptions();
  const { data: profile } = useProfile();
  const { act } = useSolBalance().data ?? {};
  const { mutate: stake, isPending } = useStake();
  
  const [amount, setAmount] = useState<string>('');
  
  const selectedOption = options?.find(o => o.public_key === option);

  if (!selectedOption) return <div className="p-6 text-text-secondary uppercase text-xs tracking-widest">Option not found...</div>;

  const numAmount = Number(amount);
  const minStake = platform?.min_stake ? Number(platform.min_stake) : 0; 
  const userBalance = act ?? 0;
  const isIcoParticipant = !!profile?.ico_participant;

  // Blocking logic: Disable button based on balance and minimum requirements
  const isButtonDisabled = !amount || numAmount <= 0 || numAmount > userBalance || numAmount < minStake;

  const estimatedRewards = amount 
    ? (numAmount * ((selectedOption.apr + (isIcoParticipant ? 2 : 0)) / 100) * (selectedOption.months / 12)).toFixed(4)
    : '0.0000';

  return (
    <div className="flex flex-col gap-8 min-h-screen bg-background text-foreground transition-colors duration-300">
      <style jsx global>{`
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>

      <header className="flex flex-col gap-4">
        <TextBack to='staking'></TextBack>
        <h1 className="text-4xl font-light tracking-tight text-foreground uppercase italic leading-none">
          Stake ACT
        </h1>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full">
        {/* LEFT CARD: STAKING OPTION DETAILS */}
        <div className="relative bg-surface border border-border p-8 rounded-[2.5rem] overflow-hidden shadow-2xl h-fit">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFBF00]/10 via-transparent to-transparent opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 via-purple-600/10 to-transparent opacity-30" />
          
          <div className="relative z-10 flex flex-col gap-8">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-5xl font-light italic text-foreground leading-none">{selectedOption.months}</span>
                <span className="text-xs text-text-secondary uppercase tracking-[0.3em] mt-2 font-medium">Month Period</span>
              </div>
              <div className="bg-background/80 backdrop-blur-md p-4 rounded-full border border-border shadow-xl">
                <Image src="/act-logo.png" alt="ACT" width={40} height={40} className="brightness-125" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-border pt-8">
              <div className="flex flex-col">
                <span className="text-text-secondary text-[10px] uppercase tracking-widest mb-1">Estimated APR</span>
                <div className="flex flex-col">
                    <span className="text-[#FFBF00] text-3xl font-medium italic">
                    {selectedOption.apr + (isIcoParticipant ? 2 : 0)}%
                    </span>
                    {/* ICO BONUS INFO: Only shown if the user is a participant */}
                    {isIcoParticipant && (
                        <div className="flex items-center gap-1 mt-1 text-emerald-500">
                            <BadgeCheck size={12} />
                            <span className="text-[9px] uppercase font-bold tracking-tighter">
                                Incl. 2% ICO Bonus
                            </span>
                        </div>
                    )}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-text-secondary text-[10px] uppercase tracking-widest mb-1">Status</span>
                <span className="text-foreground text-xl font-light italic">Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: STAKING FORM */}
        <div className="flex flex-col gap-6 bg-surface/30 p-8 rounded-[2.5rem] border border-border/50">
          <div className="flex flex-col gap-2">
            <label className="text-text-secondary text-[10px] uppercase tracking-[0.2em] ml-2">Amount to Stake</label>
            <div className="relative">
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-surface border border-border p-6 rounded-3xl text-3xl font-light focus:outline-none focus:border-[#FFBF00]/50 transition-all text-foreground placeholder:text-text-secondary/20 appearance-none"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#FFBF00] font-bold italic tracking-tighter">ACT</span>
            </div>
            <span className="text-[#FFBF00] text-[10px] uppercase font-bold tracking-widest ml-2 mt-1">
              Min. Stake: {minStake.toLocaleString()} ACT
            </span>
          </div>

          <div className="flex flex-col gap-3 px-2">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary text-[10px] uppercase font-medium tracking-wider">Wallet Balance</span>
              <span className="text-foreground text-[12px] font-bold italic">
                {userBalance.toLocaleString()} ACT
              </span>
            </div>
            
            <div className="flex justify-between items-center border-t border-white/5 pt-3">
              <span className="text-text-secondary text-[10px] uppercase font-medium tracking-wider">Estimated Rewards</span>
              <div className="flex flex-col items-end">
                <span className="text-[#FFBF00] text-[14px] font-black italic">+{estimatedRewards} ACT</span>
                {isIcoParticipant && amount && (
                     <span className="text-[9px] text-emerald-500 font-bold uppercase italic">
                        Boosted by ICO Bonus
                     </span>
                )}
              </div>
            </div>
          </div>

          <ElevatedButton 
            onClick={() => stake({ amount: numAmount, stakeOption: selectedOption.public_key })}
            color={isButtonDisabled ? "#333333" : "#FFBF00"} 
            className={`w-full py-5 text-xs tracking-[0.3em] mt-4 transition-all duration-300 ${isButtonDisabled ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
            disabled={isButtonDisabled}
          >
            {isPending ? 'PROCESSING...' : 'CONFIRM STAKE'}
          </ElevatedButton>
        </div>
      </main>
    </div>
  );
}