'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { CoinSelect, Input } from '@/components/forms/inputs'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import { usePlaceBuyOffer, usePlaceSellOffer, useProjects, useStablecoins } from '@/hooks/queries'
import { placeOfferSchema, type PlaceOfferFormValues } from '@/types/forms/place-offer'
import { useDebounce } from '@/hooks'
import z from 'zod'

export default function PlaceOfferPage() {
    const router = useRouter()
    const [query, setQuery] = useState<string>('');
    const debouncedQuery = useDebounce(query, 300); 
    const { data: projects, isLoading } = useProjects({searchQuery:debouncedQuery});
    const { mutateAsync: placeSellOffer } = usePlaceSellOffer()
    const { mutateAsync: placeBuyOffer } = usePlaceBuyOffer()
    const { data: stablecoins } = useStablecoins()
    const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy')

    const dynamicSchema = placeOfferSchema.superRefine((values, ctx) => {
        const selectedProject = projects?.find(p => p.public_key === values.project);
        const max = selectedProject?.total_shares ?? 0;

        if (values.amount > max) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: `Amount exceeds total shares (Max: ${max})`,
                path: ['amount'],
            });
        }
    });

    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors ,isValid , isSubmitting}
    } = useForm<PlaceOfferFormValues>({
        resolver: zodResolver(dynamicSchema),
        defaultValues: {
            project: '',
            payment_mint: '',
            amount: 0,
            price: 0,
            target: ''
        },
        mode: 'onChange' 
    })

    const amount = watch('amount')
    const price = watch('price')
    const selectedProjectKey = watch('project');

    const onSubmit = async(data: PlaceOfferFormValues) => {
        if (orderType === 'sell') {
            await placeSellOffer(data)
        } else {
            await placeBuyOffer(data)
        }
    }

    const mul = Number(amount || 0) * Number(price || 0);
    const fee = orderType === 'buy' ? mul / 100 : 0;
    const total = mul + fee;

    const projectSymbol = projects?.find(p => p.public_key === selectedProjectKey)?.symbol;
    const selectedPaymentKey = watch('payment_mint');
    const paymentSymbol = stablecoins?.find(s => s.public_key === selectedPaymentKey)?.symbol;

    const displaySymbol = orderType === 'sell' ? projectSymbol : paymentSymbol;
    const needed = `${orderType === 'sell' ? amount : total} ${displaySymbol}`

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-[850px] mx-auto flex flex-col gap-8 pb-20">
            
            <TextBack to='Market'></TextBack>
            <div className="flex items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground uppercase tracking-tight">Place Market Offer</h1>
                    <p className="text-text-secondary text-sm">Configure your RWA order on Solana</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 flex flex-col gap-6 bg-card border border-border p-8 rounded-3xl">
                    
                    {/* TOGGLE BUY/SELL */}
                    <div className="flex p-1 bg-surface border border-border rounded-2xl">
                        <button 
                            type="button"
                            onClick={() => setOrderType('buy')}
                            className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                                orderType === 'buy' ? 'bg-[#22C55E] text-white shadow-lg' : 'text-text-secondary'
                            }`}
                        >
                            Buy Offer
                        </button>
                        <button 
                            type="button"
                            onClick={() => setOrderType('sell')}
                            className={`flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
                                orderType === 'sell' ? 'bg-[#EF4444] text-white shadow-lg' : 'text-text-secondary'
                            }`}
                        >
                            Sell Offer
                        </button>
                    </div>

                    {/* PROJECT SELECT */}
                    <Controller
                        name="project"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <CoinSelect 
                                {...field}
                                label="Project to Trade"
                                placeholder="Select a RWA Project..."
                                error={error?.message}
                                options={projects?.map(p => ({
                                    public_key: p.public_key,
                                    symbol: p.symbol,
                                    logo_url: p.token_image,
                                })) || []}
                                onSearch={(e) => setQuery(e)}
                                isSearching={isLoading}
                            />
                        )}
                    />

                    {/* AMOUNT AND PRICE */}
                    <div className="grid grid-cols-2 gap-4">
                        <Input 
                            {...register('amount', { 
                                valueAsNumber: true,
                                validate: (value) => {
                                    const project = projects?.find((p) => p.public_key === selectedProjectKey);
                                    const max = project?.total_shares ?? 0;
                                    
                                    if (value > max) return `Amount exceeds available shares (Max: ${max})`;
                                    if (value <= 0) return "Number must be greater than 0";
                                    return true;
                                }
                            })}
                            label="Amount of Tokens" 
                            placeholder="0" 
                            type="number"
                            error={errors.amount?.message}
                        />
                        <Input 
                            {...register('price', { valueAsNumber: true })}
                            label="Price per Token" 
                            placeholder="0" 
                            type="number"
                            error={errors.price?.message}
                        />
                    </div>

                    {/* PAYMENT MINT SELECT */}
                    <Controller
                        name="payment_mint"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <CoinSelect 
                                {...field}
                                label="Payment Currency"
                                placeholder="Select a stablecoin"
                                error={error?.message}
                                options={stablecoins || []}
                            />
                        )}
                    />

                    <Input 
                        {...register('target')}
                        label="Specific Target Wallet (Optional)" 
                        placeholder="Solana Public Key"
                        error={errors.target?.message}
                    />
                </div>

                {/* ORDER SUMMARY */}
                <div className="flex flex-col gap-6">
                    <div className="bg-surface border border-border p-6 rounded-3xl flex flex-col gap-6 sticky top-6">
                        <h3 className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Order Summary</h3>
                        
                        <div className="flex flex-col gap-4">
                            <div className="p-4 bg-card border border-border rounded-2xl flex flex-col gap-2">
                                <div className="flex justify-between text-[11px]">
                                    <span className="text-text-secondary">Tokens:</span>
                                    <span className="text-foreground font-bold">{amount || '0'}</span>
                                </div>
                                <div className="flex justify-between text-[11px]">
                                    <span className="text-text-secondary">Unit Price:</span>
                                    <span className="text-foreground font-bold">{price || '0'}</span>
                                </div>
                                {orderType === 'buy' && (
                                    <div className="flex justify-between text-[11px]">
                                        <span className="text-text-secondary">Fee 1%:</span>
                                        <span className="text-foreground font-bold">{fee}</span>
                                    </div>
                                )}
                            </div>

                            <div className="px-2 flex flex-col gap-3">
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-bold text-text-secondary uppercase tracking-tighter">Total Value</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-2xl font-bold text-foreground leading-none">
                                            {total}
                                        </span>
                                        <span className="text-[10px] font-bold text-text-secondary uppercase">
                                            {paymentSymbol}
                                        </span>
                                    </div>
                                </div>

                                {isValid && (
                                    <div className="bg-border/10 border border-border/30 rounded-xl px-4 py-3 flex items-center justify-between group">
                                        <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">You need</span>
                                        <span className="text-[11px] font-bold text-foreground bg-surface px-2 py-1 rounded-md border border-border/50">
                                            {needed}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <ElevatedButton 
                            type="submit" 
                            color={orderType === 'buy' ? '#22C55E' : '#EF4444'} 
                            className="w-full py-4 text-xs font-bold"
                        >
                            {isSubmitting ? 'PROCESSING...' : (orderType === 'sell' ? 'CREATE SELL OFFER' : 'CREATE BUY OFFER')}
                        </ElevatedButton>
                    </div>
                </div>
            </div>
        </form>
    )
}