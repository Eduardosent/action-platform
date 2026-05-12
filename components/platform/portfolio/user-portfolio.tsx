'use client'

import { Dispatch, SetStateAction } from 'react'
import { CircleDollarSign, Eye, EyeOff, TrendingUp, Droplets } from 'lucide-react'
import { useSolBalance } from '@/hooks/queries/use-sol-balance'
import { formatBalance, calculateValue } from '@/utils'
import { Asset, ElevatedButton } from '../ui'
import Link from 'next/link'
import { useProfile } from '@/hooks/queries'

interface UserPortfolioProps {
    showBalance: boolean,
    setShowBalance: Dispatch<SetStateAction<boolean>>;
}

export function UserPortfolio({showBalance, setShowBalance}: UserPortfolioProps) {
    const { data: profile } = useProfile();
    const { solBalance, solPrice, usdc, act } = useSolBalance().data ?? {};

    const solAmount = formatBalance(solBalance);
    const usdEquivalent = formatBalance(calculateValue(solBalance, solPrice), 2)

    const balances = [
        { image: '/usdc-logo.png', symbol: 'USDC', name: 'USD Coin', amount: usdc ?? 0, value: 1, icon: CircleDollarSign, change: '+0.0%' },
        { image: '/act-logo.png', symbol: 'ACT', name: 'Action Token', amount: act ?? 0, value: 0.02, icon: TrendingUp, change: '+0.0%' },
    ]

    return (
        <div className="flex flex-col gap-4">
            {/* 1. WELCOME BANNER / USDC AIRDROP (Slim & USDC Style) */}
            {profile && !profile.airdrop_claimed && (
                <Link href="/portfolio/airdrop" className="group block mb-4">
                    <div className="relative overflow-hidden bg-blue-600/10 border border-blue-500/30 p-2.5 rounded-xl transition-all hover:bg-blue-600/15 active:scale-[0.99]">
                        <div className="flex items-center justify-between relative z-10 px-1">
                            <div className="flex items-center gap-3">
                                {/* Small coin-style icon */}
                                <div className="flex items-center justify-center size-8 bg-blue-500 rounded-full shadow-lg shadow-blue-500/20">
                                    <CircleDollarSign className="size-5 text-white" />
                                </div>

                                <div className="flex flex-col">
                                    <h4 className="text-blue-500 font-bold text-xs lg:text-sm leading-none mb-1">
                                        Airdrop Available
                                    </h4>
                                    <p className="text-text-secondary text-[10px] lg:text-xs">
                                        Claim <span className="text-foreground font-medium">100,000 USDC</span> (Test Funds)
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                                    Claim Now
                                </span>
                                <div className="bg-blue-500 text-white p-1.5 rounded-lg group-hover:translate-x-1 transition-transform">
                                    <TrendingUp className="size-3" />
                                </div>
                            </div>
                        </div>

                        {/* Subtle background glow */}
                        <div className="absolute -left-4 top-0 h-full w-24 bg-blue-500/5 blur-3xl" />
                    </div>
                </Link>
            )}

            <div className="flex flex-col gap-1 mb-4">
                <div className="flex items-center justify-between w-full mb-4">
                    <div className="flex items-center gap-2">
                        <span className="text-text-secondary text-sm lg:text-base">Total Assets</span>
                        <button onClick={() => setShowBalance(!showBalance)} className="text-text-secondary hover:text-foreground transition-colors cursor-pointer">
                            {showBalance ? <Eye className="size-4 lg:size-5" /> : <EyeOff className="size-4 lg:size-5" />}
                        </button>
                    </div>

                    {/* 2. SOL FAUCET BUTTON (Always visible) */}
                    <Link href="/portfolio/airdrop">
                        <button className="
                            flex items-center gap-2 
                            px-4 py-2 
                            bg-orange-500 hover:bg-orange-600 
                            text-white font-bold text-xs uppercase tracking-wider
                            rounded-xl
                            shadow-[0_4px_0_0_rgba(194,65,12,1)] 
                            hover:shadow-[0_2px_0_0_rgba(194,65,12,1)]
                            active:shadow-none
                            transform hover:-translate-y-[1px]
                            active:translate-y-[2px]
                            transition-all
                            cursor-pointer
                        ">
                            <Droplets className="size-4 fill-current" />
                            <span>Get SOL</span>
                        </button>
                    </Link>
                </div>

                <div className="flex items-baseline gap-2">
                    <span className="text-text-secondary text-sm lg:text-base">
                        Solana Balance
                    </span>
                    <span className="text-[10px] lg:text-xs text-text-secondary/60 font-medium tracking-tight">
                        (DEVNET) For network transaction fees
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-baseline lg:gap-3 mb-4">
                    <div className="text-3xl font-bold text-foreground">
                        {showBalance ? <span>{solAmount} SOL</span> : <span>••••••</span>}
                    </div>
                    <div className="text-lg lg:text-xl font-medium text-text-secondary">
                        {showBalance ? <span>≈ {usdEquivalent} USD</span> : <span>••••••</span>}
                    </div>
                </div>

                <span className="text-text-secondary text-sm lg:text-base">Tokens</span>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
                    {balances.map((token) => (
                        <Asset key={token.symbol} token={{ ...token, mint: "dncns" }} />
                    ))}
                </div>
                <Link href="/portfolio/buy-ico" className="block w-fit xl:w-[300px]"><ElevatedButton color='#FFBF00' className="xl:w-full">BUY ACT</ElevatedButton></Link>
            </div>
        </div>
    )
}