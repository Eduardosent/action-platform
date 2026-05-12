import React from 'react';
import { TrendingUp } from 'lucide-react';
import { formatBalance } from '@/utils/format';

interface PerformanceSummaryProps {
    airdropClaimed: boolean;
    showBalance: boolean;
    rawCurrentBalance: number;
    initialValue: number;
}

export const PerformanceSummary: React.FC<PerformanceSummaryProps> = ({
    airdropClaimed,
    showBalance,
    rawCurrentBalance,
    initialValue,
}) => {
    if (!airdropClaimed) return null;

    const profitLoss = rawCurrentBalance - initialValue;
    const isPositive = profitLoss >= 0;
    const roiPercentage = initialValue !== 0 ? (profitLoss / initialValue) * 100 : 0;

    return (
        <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-surface to-background border border-border relative overflow-hidden">
            <div 
                className={`absolute top-0 right-0 size-32 blur-[80px] opacity-20 transition-colors duration-500 ${
                    isPositive ? 'bg-green-500' : 'bg-red-500'
                }`} 
            />

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex flex-col gap-1">
                    <h3 className="text-text-secondary font-bold text-xs uppercase tracking-widest">
                        Global Performance
                    </h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-foreground">
                            {showBalance ? `$${formatBalance(rawCurrentBalance, 2)}` : '••••••'}
                        </span>
                        <span className="text-text-secondary text-sm font-medium">Total Balance</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:flex sm:items-center gap-8 w-full md:w-auto border-t md:border-t-0 md:border-l border-border pt-6 md:pt-0 md:pl-8">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary font-bold uppercase tracking-tighter">
                            Initial Funding
                        </span>
                        <span className="text-lg font-bold text-foreground/70">
                            ${initialValue.toLocaleString()}
                        </span>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary font-bold uppercase tracking-tighter">
                            Net Result
                        </span>
                        <div className={`flex items-center gap-1 text-lg font-black ${
                            isPositive ? 'text-green-500' : 'text-red-500'
                        }`}>
                            {showBalance ? (
                                <>
                                    {isPositive ? '+' : ''}${formatBalance(profitLoss, 2)}
                                    <TrendingUp className={`size-4 ${!isPositive && 'rotate-180'}`} />
                                </>
                            ) : (
                                '••••••'
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary font-bold uppercase tracking-tighter">
                            ROI
                        </span>
                        <span className={`text-lg font-black px-2 py-0.5 rounded-lg ${
                            isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                        }`}>
                            {showBalance ? `${roiPercentage.toFixed(2)}%` : '•••'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};