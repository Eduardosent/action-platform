"use client"

import { PerformanceSummary, UserInvestments, UserPortfolio, UserStake } from "@/components/platform/portfolio";
import { useInvestors, useProfile, useSolBalance, useStakeEntries, useStakeManager } from "@/hooks/queries";
import { CircleDollarSign, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function PortfolioPage(){
    const [showBalance, setShowBalance] = useState(true)
    const { usdc, act } = useSolBalance().data ?? {};
    const { data:profile } = useProfile();
    const { data: stakeManager } = useStakeManager();
    const { data: entries  } = useStakeEntries();
    const { data: investors } = useInvestors();

    const actPrice = 0.02;

    const balances = [
        { image: '/usdc-logo.png', symbol: 'USDC', name: 'USD Coin', amount: usdc ?? 0, value: 1, icon: CircleDollarSign, change: '+0.01%' },
        { image: '/act-logo.png', symbol: 'ACT', name: 'Action Token', amount: act ?? 0, value: actPrice, icon: TrendingUp, change: '+0.01%' },
    ]

    const totalStaked = stakeManager?.total_staked || 0;
    const totalRewardsRaw = (stakeManager?.base_acts_claimed || 0) + 
        (entries?.reduce((acc, e) => {
          return e.claimed ? acc : acc + e.expected_rewards_base;
        }, 0) || 0);

    const stakeTotalRewards = totalRewardsRaw / 1_000_000_000;
    
    const stakeBalanceValue = (totalStaked + stakeTotalRewards) * actPrice;

    const tokensBalance = balances.reduce((acc,t)=> acc + t.amount*t.value,0) || 0
    const totalRwaTokens = investors?.reduce((acc, inv) => acc + inv.amount, 0) || 0;
    const totalProjects = new Set(investors?.map(inv => inv.project)).size || 0;
    const totalProfits = investors?.reduce((acc, inv) => acc + (inv.profits || 0), 0) || 0;
    const totalRwaValue = investors?.reduce((acc, inv) => {
        return acc + (inv.amount * (inv.project_details?.share_price || 0));
    }, 0) || 0;

    const initialValue = 100000;
    const rawCurrentBalance = tokensBalance + stakeBalanceValue + totalRwaValue + totalProfits;

    return (
        <div>
            <UserPortfolio 
                showBalance={showBalance} 
                setShowBalance={setShowBalance}
            />
            <UserStake 
                showBalance={showBalance} 
                totalStaked={totalStaked} 
                stakeTotalRewards={stakeTotalRewards} 
            />
            <UserInvestments 
                totalProjects={totalProjects} 
                totalRwaTokens={totalRwaTokens} 
                totalRwaValue={totalRwaValue} 
                totalProfits={totalProfits} 
                showBalance={showBalance} 
            />
            <PerformanceSummary 
                airdropClaimed={profile?.airdrop_claimed ?? true}
                showBalance={showBalance}
                rawCurrentBalance={rawCurrentBalance}
                initialValue={initialValue}
            />
        </div>
    )
}