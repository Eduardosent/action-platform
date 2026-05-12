'use client'

import { Plus, Loader2 } from 'lucide-react'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import Link from 'next/link'
import { useProposals } from '@/hooks/queries'
import { ProposalCard } from '@/components/platform/projects/proposals'

export default function UserProposalsPage() {
    const { data: proposals, isPending } = useProposals()

    return (
        <div className="flex flex-col gap-8">
            <TextBack to='projects' className='mb-[-20px]'></TextBack>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex flex-col gap-3 max-w-3xl">
                    <h1 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                        Project Management
                    </h1>
                    <p className="text-text-secondary text-sm lg:text-base leading-relaxed">
                        Become a manager of a business or property project in El Salvador and receive funding for your project. 
                        Your proposal must be technically and financially viable to be approved by the Action Protocol committee.
                    </p>
                </div>

                <Link href="/projects/proposals/create" className="shrink-0">
                    <ElevatedButton color='#FFBF00' className="px-6 whitespace-nowrap">
                        <div className="flex items-center justify-center gap-2">
                            <Plus className="size-5 stroke-[3px]" />
                            <span className="font-bold uppercase text-xs tracking-wider">CREATE PROPOSAL</span>
                        </div>
                    </ElevatedButton>
                </Link>
            </div>

            {isPending ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-64 rounded-[2rem] bg-surface border border-border animate-pulse flex items-center justify-center">
                            <Loader2 className="size-6 text-text-secondary animate-spin opacity-20" />
                        </div>
                    ))}
                </div>
            ) : proposals && proposals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-4">
                    {proposals.map((proposal) => (
                        <ProposalCard key={proposal.id} proposal={proposal} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-40">
                    <p className="text-text-secondary text-lg font-medium opacity-50">
                        No proposals registered yet.
                    </p>
                </div>
            )}
        </div>
    )
}