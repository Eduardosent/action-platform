'use client'

import { Clock, CheckCircle2, XCircle, ArrowRight, FileText } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Proposal } from '@/types/platform'

export function ProposalCard({ proposal }: { proposal: Proposal }) {
    const statusStyles = {
        pending: { bg: 'bg-amber-500/20', text: 'text-amber-500', icon: Clock, label: 'PENDING' },
        approved: { bg: 'bg-emerald-500/20', text: 'text-emerald-500', icon: CheckCircle2, label: 'APPROVED' },
        rejected: { bg: 'bg-rose-500/20', text: 'text-rose-500', icon: XCircle, label: 'REJECTED' }
    }

    const currentStatus = statusStyles[proposal.status];

    return (
        <div className="group bg-surface border border-border rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:border-amber-500/20 transition-all duration-500">
            <div className="relative h-52 w-full overflow-hidden">
                {proposal.image_urls?.[0] ? (
                    <Image 
                        src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}${proposal.image_urls[0]}`} 
                        alt={proposal.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-background/50">
                        <FileText className="size-10 text-text-secondary/20" />
                    </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                <div className={`absolute top-5 right-5 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10 ${currentStatus.bg} ${currentStatus.text} flex items-center gap-2 shadow-lg`}>
                    <currentStatus.icon className="size-3.5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{currentStatus.label}</span>
                </div>

                <div className="absolute bottom-5 left-5">
                    <span className="bg-amber-500 text-black px-2.5 py-1 rounded-lg font-black text-[10px] tracking-widest">
                        {proposal.symbol}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col gap-5">
                <div className="min-h-[60px]">
                    <h3 className="text-foreground font-bold text-lg lg:text-xl leading-tight line-clamp-2 group-hover:text-amber-500 transition-colors">
                        {proposal.title}
                    </h3>
                </div>

                <div className="flex items-center justify-between p-4 bg-background/50 rounded-2xl border border-border">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-text-secondary uppercase font-bold tracking-tighter">Target Funding</span>
                        <span className="text-foreground font-bold text-base">${proposal.target_funding.toLocaleString()}</span>
                    </div>
                    
                        <button className="flex items-center justify-center size-10 bg-foreground text-background rounded-xl hover:bg-amber-500 hover:text-black transition-all cursor-pointer shadow-lg shadow-black/10">
                            <ArrowRight className="size-5" />
                        </button>
                </div>
            </div>
        </div>
    )
}