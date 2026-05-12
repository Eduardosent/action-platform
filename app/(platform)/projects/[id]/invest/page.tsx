'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ShieldCheck, Lock, ShoppingCart, ArrowRight } from 'lucide-react'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import { useInvest, useInvestor, useProject } from '@/hooks/queries'
import { useAuth } from '@/hooks'

export default function InvestPage() {
  const { id } = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const { data: project, isPending } = useProject(id as string)
  const { mutate: invest, isPending: isInvesting } = useInvest()
  const [amount, setAmount] = useState<number>(0)

  const { data: investor } = useInvestor(project?.public_key as string)

  const isAdmin = useMemo(() => project?.user_id === user?.id, [project, user])

  // STATE LOGIC - Respecting PreSale and blocking in later phases
  const status = project?.status as string
  const isPresale = status === 'PreSale'
  const isPublicSale = status === 'PublicSale'
  const isClosed = status === 'Development' || status === 'Profits'
  
  // Investment only allowed if it's PublicSale OR PreSale being Admin (and not closed)
  const canInvest = ((!isPresale || (isPresale && isAdmin)) && !isClosed)

  const stats = useMemo(() => {
    if (!project) return null
    const available = project.total_shares - project.tokens_sold
    const alreadyOwned = investor?.amount || 0 
    const limitPerUser = (!isAdmin && project.purchase_limit) 
      ? Math.floor((project.total_shares * project.purchase_limit) / 100)
      : null
    const maxPossible = limitPerUser !== null 
      ? Math.min(available, Math.max(0, limitPerUser - alreadyOwned)) 
      : available

    return { available, limitPerUser, maxPossible, alreadyOwned }
  }, [project, isAdmin, investor])

  if (isPending) return <div className="p-20 text-center animate-pulse font-black text-text-secondary">LOADING TRANSACTION TERMINAL...</div>
  if (!project) return <div className="p-20 text-center font-bold">PROJECT NOT FOUND</div>

  const handleMax = () => stats && setAmount(stats.maxPossible)

  const handleInvest = () => {
    if (isClosed) {
      router.push('/market')
      return
    }
    if (amount <= 0 || !canInvest) return;

    invest({
      project: project.public_key,
      amount: amount,              
      symbol: project.symbol,
      price: project.share_price
    });
  }

  return (
    <div className="max-w-2xl mx-auto pb-20">
      <TextBack to='project' className='mb-4'></TextBack>

      <div className="bg-surface border border-border rounded-[2.5rem] overflow-hidden shadow-2xl">
        {/* DYNAMIC BANNER */}
        <div className={`py-3 px-8 text-center text-[10px] font-black uppercase tracking-[0.3em] text-white transition-colors ${
          isPresale ? 'bg-amber-500' : 
          isPublicSale ? 'bg-emerald-500' : 
          'bg-slate-800'
        }`}>
          {isPresale 
            ? (isAdmin ? 'Pre-Sale: Admin Access' : 'Pre-Sale: Admin Only') 
            : isPublicSale 
              ? 'Public Sale Active' 
              : `Status: ${project.status} (Sale Closed)`}
        </div>

        <div className="p-10 space-y-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h1 className="text-3xl font-black text-foreground tracking-tighter">{project.title}</h1>
              <p className="text-text-secondary font-bold text-sm uppercase tracking-tight">{project.symbol} • Share Price: ${project.share_price} USDC</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Available Shares</p>
              <p className="text-2xl font-black text-foreground">{isClosed ? '0' : stats?.available.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-4">
            {!isClosed ? (
              <>
                <div className="flex justify-between items-end px-2">
                  <label className="text-xs font-black text-foreground uppercase tracking-widest">Amount of Shares</label>
                  {stats?.limitPerUser && !isAdmin && (
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                      Limit: {stats.limitPerUser} shares ({project.purchase_limit}%)
                    </span>
                  )}
                  {isAdmin && (
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 uppercase">
                      Admin: No Purchase Limit
                    </span>
                  )}
                </div>

                {!isAdmin && stats?.limitPerUser && (
                  <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary">
                    Owned: {stats.alreadyOwned} / Limit: {stats.limitPerUser} — <span className="text-amber-500">{stats.maxPossible > 0 ? `Available: ${stats.maxPossible}` : "Limit Reached"}</span>
                  </p>
                )}
                
                <div className="relative group">
                  <input 
                    type="number" 
                    disabled={!canInvest}
                    value={amount || ''}
                    onChange={(e) => setAmount(Math.min(Number(e.target.value), stats?.maxPossible || 0))}
                    placeholder="0"
                    className="w-full bg-background border-2 border-border rounded-[1.5rem] py-6 px-8 text-4xl font-black text-foreground focus:outline-none focus:border-amber-500 transition-all placeholder:opacity-20 disabled:opacity-50"
                  />
                  {canInvest && (
                    <button 
                      onClick={handleMax}
                      className="absolute right-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-surface border border-border rounded-xl text-[10px] font-black uppercase hover:bg-background transition-colors"
                    >
                      Max
                    </button>
                  )}
                </div>
              </>
            ) : (
              /* CLOSED PURCHASE SCREEN */
              <div className="bg-background border-2 border-dashed border-border rounded-[1.5rem] p-10 text-center space-y-3">
                <ShoppingCart className="size-10 text-text-secondary mx-auto opacity-20" />
                <h3 className="text-lg font-black text-foreground uppercase tracking-tight">Project Fully Funded</h3>
                <p className="text-xs text-text-secondary font-bold leading-relaxed max-w-sm mx-auto">
                  Primary funding is completed. You can buy {project.symbol} tokens from other users in the Market RWA.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4">
            {!isClosed && (
              <div className="flex items-start gap-4 p-5 bg-background/50 rounded-2xl border border-border">
                <ShieldCheck className="size-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-black text-foreground uppercase tracking-tight">On-Chain Security</p>
                  <p className="text-[11px] text-text-secondary font-medium mt-1 leading-relaxed">
                    Your investment is secured by the Solana Network. Tokens will be issued directly to your investor account (PDA) for this project upon confirmation.
                  </p>
                </div>
              </div>
            )}

            {!canInvest && !isClosed && (
              <div className="flex items-start gap-4 p-5 bg-red-500/5 border border-red-500/20 rounded-2xl">
                <Lock className="size-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-black text-red-600 uppercase tracking-tight">Access Restricted</p>
                  <p className="text-[11px] text-red-700/70 font-bold mt-1 leading-relaxed">
                    The Pre-Sale phase is currently exclusive to the project administrator. Public investment will open soon.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4">
            <ElevatedButton 
              onClick={handleInvest}
              color={isClosed ? "#3b82f6" : (stats?.available === 0 || !canInvest) ? "#d1d5db" : "#10b981"}
              className="w-full py-6 text-sm font-black uppercase tracking-[0.4em]"
            >
              {isInvesting ? 'PROCESSING...' : 
               isClosed ? 'Go to Market RWA' : 
               canInvest ? 'Confirm Investment' : 'Investment Locked'}
              {isClosed && <ArrowRight className="inline-block ml-2 size-4" />}
            </ElevatedButton>
            
            {!isClosed && (
              <p className="text-center text-[10px] font-black text-text-secondary uppercase tracking-[0.2em]">
                Total: ${(amount * project.share_price).toLocaleString()} USDC
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}