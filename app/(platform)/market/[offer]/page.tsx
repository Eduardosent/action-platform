'use client'

import { ShieldCheck, Info } from 'lucide-react'
import { useRouter, useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Input } from '@/components/forms/inputs'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import { useCancelOffer, useFillBuyOffer, useFillSellOffer, useOffer } from '@/hooks/queries'
import { R2_URL } from '@/config'
import { fillOfferSchema, type OfferFormValues } from '@/types/forms/fill-offer'
import { useAuth } from '@/hooks'

const STATUS_THEME: Record<string, string> = {
    'PreSale': 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    'PublicSale': 'text-green-500 bg-green-500/10 border-green-500/20',
    'Development': 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    'Profits': 'text-purple-500 bg-purple-500/10 border-purple-500/20',
}

export default function FillOfferPage() {
    const router = useRouter()
    const params = useParams()
    const { user } = useAuth()
    const { data: offer, isLoading } = useOffer(params.offer as string)

    if (isLoading) {
        return (
            <div className="p-20 text-center font-black uppercase text-[10px] tracking-widest text-text-secondary">
                Loading Market Offer...
            </div>
        )
    }

    if (!offer) {
        return (
            <div className="p-20 text-center flex flex-col items-center gap-4">
                <p className="font-black uppercase text-[10px] tracking-widest text-red-500">
                    Offer not found or no longer available
                </p>
                <button onClick={() => router.back()} className="text-[10px] font-bold uppercase underline">
                    Return to Market
                </button>
            </div>
        )
    }

    const isBuying = offer.order_type === 'sell'

    return (
        <div className="max-w-[1000px] mx-auto px-6 flex flex-col gap-6">
            <TextBack to='Market'></TextBack>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: OFFER DETAILS & EXECUTION */}
                <div className="md:col-span-8 flex flex-col gap-6">
                    <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-8 shadow-sm">
                        {/* PAIR HEADER */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img src={R2_URL + offer.project_details.token_image} className="size-12 rounded-full border border-border" alt="project token" />
                                    <img src={R2_URL + offer.payment_mint_details.logo_url} className="size-6 rounded-full absolute -bottom-1 -right-1 border-2 border-card" alt="payment token" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-foreground tracking-tight leading-none">
                                        {offer.project_details.symbol} / {offer.payment_mint_details.symbol}
                                    </h1>
                                    <p className="text-xs text-text-secondary mt-1">{offer.project_details.title}</p>
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border tracking-widest ${
                                isBuying ? 'border-red-500/50 bg-red-500/10 text-red-500' : 'border-green-500/50 bg-green-500/10 text-green-500'
                            }`}>
                                {offer.order_type}
                            </span>
                        </div>

                        {/* DATA GRID */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-border/50">
                            <div className="flex flex-col gap-1">
                                <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">Price per Token</span>
                                <span className="font-mono font-bold text-lg text-foreground">
                                    {offer.price} <span className="text-xs">{offer.payment_mint_details.symbol}</span>
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">Available</span>
                                <span className="font-mono font-bold text-lg text-foreground">{offer.amount.toLocaleString()}</span>
                            </div>
                            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
                                <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">Visibility</span>
                                <span className="text-xs font-medium text-foreground bg-surface px-2 py-1 rounded-md border border-border w-fit">
                                    {offer.target ? `${offer.target.slice(0, 4)}...${offer.target.slice(-4)}` : 'Public Market'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* ACTION AREA */}
                    {offer.user_id !== user?.id ? (
                        <FillOfferCard
                            offer={offer.public_key}
                            project={offer.project}
                            maxAmount={offer.amount}
                            price={offer.price}
                            projectSymbol={offer.project_details.symbol}
                            paymentSymbol={offer.payment_mint_details.symbol}
                            isBuying={isBuying}
                        />
                    ) : (
                        <CancelOfferCard offer={offer.public_key} type={offer.order_type} />
                    )}
                </div>

                {/* RIGHT COLUMN: PROJECT SUMMARY */}
                <div className="md:col-span-4 flex flex-col gap-4">
                    <div className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-6 shadow-sm sticky top-6">
                        <div className="flex items-center gap-2">
                            <Info className="size-4 text-amber-500" />
                            <h3 className="text-[10px] font-black text-text-secondary uppercase tracking-widest">
                                Project Overview
                            </h3>
                        </div>
                        
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="text-[10px] font-bold text-text-secondary uppercase">Market Status</span>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-black border uppercase ${STATUS_THEME[offer.project_details.status]}`}>
                                    {offer.project_details.status}
                                </span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-border/50">
                                <span className="text-[10px] font-bold text-text-secondary uppercase">Total Shares</span>
                                <span className="text-sm font-bold text-foreground">
                                    {offer.project_details.total_shares.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <ElevatedButton 
                            color='#FFBF00' 
                            className="w-full py-3 text-[10px] font-black uppercase tracking-widest rounded-xl"
                            onClick={() => router.push(`/projects/${offer.project_details.id}`)}
                        >
                            Review Full Detail
                        </ElevatedButton>
                    </div>
                </div>
            </div>
        </div>
    )
}

interface FillOfferCardProps {
    offer: string;
    project: string;
    price: number
    maxAmount: number
    projectSymbol: string
    paymentSymbol: string
    isBuying: boolean
}

export function FillOfferCard({ 
    offer,
    project,
    price, 
    maxAmount, 
    projectSymbol, 
    paymentSymbol, 
    isBuying
}: FillOfferCardProps) {
    const { mutateAsync: fillBuy } = useFillBuyOffer()
    const { mutateAsync: fillSell } = useFillSellOffer()

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm<OfferFormValues>({
        resolver: zodResolver(fillOfferSchema),
        defaultValues: { amount: 0 }
    })

    const amountWatch = watch('amount') || 0
    const totalRequired = isBuying ? (amountWatch * price) : amountWatch
    const assetRequired = isBuying ? paymentSymbol : projectSymbol

    const onSubmit = async(data: OfferFormValues) => {
        const payload = { offer, amount: data.amount, price , project }
        isBuying ? await fillSell(payload) : await fillBuy(payload)
    }

    return (
        <form 
            onSubmit={handleSubmit(onSubmit)}
            className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-8 shadow-sm"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="w-full md:max-w-[280px]">
                    <Input 
                        label="Amount to fill"
                        placeholder={`Max ${maxAmount}`}
                        type="number"
                        step="any"
                        {...register('amount', { valueAsNumber: true })}
                        error={errors.amount?.message}
                    />
                </div>
                
                <div className="flex flex-col items-end">
                    <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest mb-1">
                        Total {isBuying ? 'Cost' : 'Selling'}
                    </span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black text-foreground">
                            {totalRequired.toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-text-secondary uppercase">
                            {assetRequired}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-text-secondary">
                    <ShieldCheck size={16} className="text-green-500" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">
                        Solana Escrow Protected
                    </p>
                </div>

                <ElevatedButton 
                    type="submit"
                    color={isBuying ? '#22C55E' : '#EF4444'} 
                    className="w-full py-5 text-xs font-black uppercase tracking-widest rounded-xl"
                    disabled={isSubmitting || amountWatch <= 0 || amountWatch > maxAmount}
                >
                    {isSubmitting 
                        ? 'Confirming on Chain...' 
                        : (isBuying ? `Buy ${projectSymbol}` : `Sell for ${paymentSymbol}`)
                    }
                </ElevatedButton>
            </div>
        </form>
    )
}

interface CancelOfferCardProps {
    offer: string;
    type: 'buy' | 'sell'
}

function CancelOfferCard({ offer, type }: CancelOfferCardProps) {
    const { mutate: cancelOffer, isPending } = useCancelOffer()
    return (
        <div className="bg-card border border-border rounded-2xl p-8 flex flex-col gap-6 shadow-sm border-dashed">
            <div className="flex flex-col gap-2">
                <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Offer Management</span>
                <p className="text-sm font-medium text-foreground">
                    You are the owner of this market order. You can cancel it at any time to unlock your assets from the escrow.
                </p>
            </div>

            <ElevatedButton 
                onClick={() => cancelOffer({ offer, type })}
                color="#EF4444" 
                className="w-full py-4 text-xs font-black uppercase tracking-widest rounded-xl"
                disabled={isPending}
            >
                {isPending ? 'Cancelling...' : 'Cancel & Reclaim Assets'}
            </ElevatedButton>
        </div>
    )
}