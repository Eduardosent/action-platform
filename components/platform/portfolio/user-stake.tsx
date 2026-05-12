import React, { useState } from 'react';
import Link from 'next/link';
import { TrendingUp, BadgeCheck } from 'lucide-react';
import { ElevatedButton } from '@/components/platform/ui'; 
import { useProfile } from '@/hooks/queries';

interface UserStakeProps {
    showBalance: boolean;
    totalStaked: string | number;
    stakeTotalRewards: string | number;
}

export const UserStake = ({ showBalance, totalStaked, stakeTotalRewards }: UserStakeProps) => {
    const [showInfo, setShowInfo] = useState(false);
    const { data: profile } = useProfile();
    const isIcoParticipant = !!profile?.ico_participant;

    return (
        <div className="flex flex-col gap-1 mt-2">
            <div className="flex items-center gap-2">
                <span className="text-text-secondary text-sm lg:text-base">Staking Balance</span>
                
                {/* ICO Participant Message: Corrected as requested */}
                {isIcoParticipant && (
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                        <BadgeCheck className="size-3 text-emerald-500" />
                        <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-tight">
                            YOU ARE AN ICO PARTICIPANT, STAKE AND RECEIVE A 2% BONUS
                        </span>
                    </div>
                )}
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-4">
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:gap-3">
                    <div className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <TrendingUp className="size-5 text-amber-500" />
                        {showBalance ? <span>{totalStaked} ACT</span> : <span>••••••</span>}
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-sm lg:text-base font-medium text-text-secondary">
                        {showBalance ? (
                            <>
                                <span>Total Rewards: {stakeTotalRewards} ACT</span>
                                <div className="relative">
                                    <button 
                                        onClick={() => setShowInfo(!showInfo)}
                                        onBlur={() => setShowInfo(false)}
                                        className="flex items-center justify-center size-4 border border-text-secondary rounded-full text-[10px] font-bold hover:text-foreground hover:border-foreground transition-colors cursor-pointer"
                                    >
                                        i
                                    </button>
                                    
                                    {showInfo && (
                                        <div className="absolute bottom-full mb-2 left-0 w-48 p-2 bg-surface border border-border rounded-lg shadow-xl z-50">
                                            <p className="text-[10px] lg:text-xs text-foreground leading-tight font-normal">
                                                Includes both claimed and pending rewards.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <span>••••••</span>
                        )}
                    </div>
                </div>

                <Link href="/portfolio/staking" className="block w-fit xl:w-[300px]">
                    <ElevatedButton color='#FFBF00' className='xl:w-full'>
                        GO TO STAKING
                    </ElevatedButton>
                </Link>
            </div>
        </div>
    );
};