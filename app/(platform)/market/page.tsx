'use client'

import { useState } from 'react'
import { Search, Plus, ArrowUpDown, Filter, Info } from 'lucide-react'
import { useOffers } from '@/hooks/queries'
import { ElevatedButton } from '@/components/platform/ui'
import { Offer } from '@/types/platform'
import Link from 'next/link'
import { R2_URL } from '@/config'
import { useAuth } from '@/hooks'

export default function MarketScreen() {
    const { user } = useAuth()
    const { data: offers, isLoading } = useOffers()
    const [searchTerm, setSearchTerm] = useState('')

    // Basic filtering
    const filteredOffers = offers?.filter((offer: Offer) => 
        offer.project_details.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.project_details.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="flex flex-col gap-6">
            
            {/* HEADER: Title and Button aligned correctly */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">RWA Market</h1>
                    <p className="text-text-secondary text-sm">Trade real estate and business equity tokens on Solana.</p>
                </div>
                
                <Link href="/market/place-offer" className="w-fit">
                    <ElevatedButton color='#FFBF00' className="px-6 py-2 h-fit whitespace-nowrap">
                        <div className="flex items-center gap-2">
                            <Plus className="size-6" />
                            <span>PLACE OFFER</span>
                        </div>
                    </ElevatedButton>
                </Link>
            </div>

            {/* SEARCH: Below the title */}
            <div className="relative w-full md:w-[320px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-secondary" />
                <input 
                    type="text"
                    placeholder="Search projects..."
                    className="bg-surface border border-border rounded-xl pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/50 w-full transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* MARKET TABLE CONTAINER */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border bg-surface/50">
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider">Asset</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider">Type</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Price</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Amount</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Total Value</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-6 py-2 text-xs font-bold text-text-secondary uppercase tracking-wider text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {isLoading ? (
                                Array(5).fill(0).map((_, i) => <SkeletonRow key={i} />)
                            ) : filteredOffers?.map((offer: Offer) => (
                                <tr key={offer.public_key} className="hover:bg-surface/30 transition-colors group">
                                    {/* Asset Info */}
                                    <td className="px-6 py-2">
                                        <div className="flex items-center gap-3">
                                            <img src={R2_URL+offer.project_details.token_image} alt="" className="size-8 rounded-full bg-surface" />
                                            <div className="flex flex-col">
                                                <span className="font-bold text-foreground text-sm">{offer.project_details.symbol}</span>
                                                <span className="text-[10px] text-text-secondary">{offer.project_details.title}</span>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Order Type */}
                                    <td className="px-6 py-2">
                                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                                            offer.order_type === 'sell' 
                                            ? 'bg-red-500/10 text-red-500' 
                                            : 'bg-green-500/10 text-green-500'
                                        }`}>
                                            {offer.order_type}
                                        </span>
                                    </td>

                                    {/* Price */}
                                    <td className="px-6 py-2 text-right">
                                        <div className="flex flex-col items-end">
                                            <span className="font-mono font-medium text-foreground">{offer.price} {offer.payment_mint_details.symbol}</span>
                                            <span className="text-[10px] text-text-secondary">Market Price</span>
                                        </div>
                                    </td>

                                    {/* Amount */}
                                    <td className="px-6 py-2 text-right">
                                        <span className="text-sm text-foreground font-medium">{offer.amount.toLocaleString()}</span>
                                    </td>

                                    {/* Total */}
                                    <td className="px-6 py-2 text-right">
                                        <span className="text-sm font-bold text-foreground">
                                            ${(offer.price * offer.amount).toLocaleString()}
                                        </span>
                                    </td>

                                    {/* Project Status */}
                                    <td className="px-6 py-2">
                                        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                                            <div className={`size-1.5 rounded-full ${offer.project_details.status === 'Profits' ? 'bg-green-500' : 'bg-amber-500'}`} />
                                            {offer.project_details.status}
                                        </div>
                                    </td>

                                    {/* Action Button */}
                                    <td className="px-6 py-2 text-right">
                                        <Link href={`/market/${offer.public_key}`}>
                                        <ElevatedButton 
                                        className='py-1.5!'
                                        color={offer.user_id === user?.id ? '#FFBF00' : offer.order_type == 'sell' ? `#22C55E` : '#EF4444'}>
                                          {offer.user_id === user?.id ? 'manage' : offer.order_type == 'sell' ? 'buy' : 'sell'}
                                        </ElevatedButton>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {(!filteredOffers || filteredOffers.length === 0) && !isLoading && (
                    <div className="p-20 text-center flex flex-col items-center gap-2">
                        <div className="size-12 bg-surface rounded-full flex items-center justify-center text-text-secondary mb-2">
                            <Info className="size-6" />
                        </div>
                        <p className="text-foreground font-medium">No offers found</p>
                        <p className="text-text-secondary text-sm">Be the first to create an offer for this project.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

function SkeletonRow() {
    return (
        <tr className="animate-pulse">
            <td colSpan={7} className="px-6 py-6 border-b border-border/50">
                <div className="h-4 bg-surface rounded w-full"></div>
            </td>
        </tr>
    )
}