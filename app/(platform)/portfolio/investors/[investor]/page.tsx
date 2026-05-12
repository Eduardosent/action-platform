'use client'

import { useParams } from "next/navigation"
import { Wallet, Landmark, Coins, CheckCircle2 } from "lucide-react"
import { ElevatedButton, TextBack } from "@/components/platform/ui"
import { useInvestorDetails, useClaimProfits } from "@/hooks/queries"
import { formatBalance } from "@/utils"

export default function InvestorDetailPage() {
  const params = useParams()
  const { data: investor, isLoading } = useInvestorDetails(params?.investor as string)
  const { mutate: claim, isPending } = useClaimProfits()

  if (isLoading) return <div className="p-10 text-center animate-pulse text-text-secondary">Loading investment profile...</div>
  if (!investor) return <div className="p-10 text-center text-red-500">Investment not found</div>

  // Participation and earnings calculations
  const participationPercent = (investor.amount / investor.project_details.total_shares) * 100
  const totalAvailableProfits = investor.project_details.total_profits_deposited - investor.last_claimed_profits
  const pendingToClaim = totalAvailableProfits * (participationPercent / 100)
  
  // Can claim only if total_profits_deposited > last_claimed_profits
  const hasRewards = investor.project_details.total_profits_deposited > investor.last_claimed_profits

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8 animate-in fade-in duration-700">
      <TextBack to='investors' className='mb-[-10px]'></TextBack>
      
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border">
          <img 
            src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}${investor.project_details.token_image}`} 
            alt="Project" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{investor.project_details.title}</h1>
          <p className="text-text-secondary font-mono text-xs">{investor.public_key}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Coins className="text-blue-500" />} 
          label="Held Tokens" 
          value={`${investor.amount.toLocaleString()} ${investor.project_details.symbol}`} 
          subValue={`USD Value: $${(investor.amount * investor.project_details.share_price).toLocaleString()}`}
        />
        <StatCard 
          icon={<Landmark className="text-purple-500" />} 
          label="Total Project" 
          value={`$${investor.project_details.total_profits_deposited.toLocaleString()}`} 
          subValue="Distributed profits"
        />
        <StatCard 
          icon={<Wallet className="text-emerald-500" />} 
          label="Total Claimed" 
          value={`$${formatBalance(investor.profits,2)}`} 
          subValue="Withdrawal history"
        />
      </div>

      {/* Technical and Project Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-text-secondary uppercase tracking-widest">On-Chain Details</h4>
          <div className="bg-surface rounded-2xl p-6 border border-border space-y-4">
            <DetailRow label="Investor PDA" value={investor.public_key} />
            <DetailRow label="Project Vault" value={investor.project_token_vault} />
            <DetailRow label="Token Mint" value={investor.project_details.project_mint} />
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-text-secondary uppercase tracking-widest">Project Details</h4>
          <div className="bg-surface rounded-2xl p-6 border border-border space-y-4">
            <DetailRow label="Target Funding" value={`$${investor.project_details.target_funding.toLocaleString()}`} />
            <DetailRow label="Share Price" value={`$${investor.project_details.share_price}`} />
            <DetailRow label="Total Shares" value={investor.project_details.total_shares.toLocaleString()} />
            <DetailRow label="Status" value={investor.project_details.status} />
          </div>
        </div>
      </div>

      {/* Centralized Claim Section */}
      <div className="flex flex-col items-center justify-center p-10 bg-surface rounded-3xl border border-border space-y-6">
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold text-foreground">Profit Distribution</h3>
          <p className="text-text-secondary text-sm">Calculation based on your {participationPercent.toFixed(4)}% participation</p>
        </div>

        <div className="flex flex-col items-center">
          <span className="text-sm text-text-secondary uppercase font-bold tracking-wider">Estimated to claim</span>
          <div className="text-5xl font-black text-foreground">
            ${pendingToClaim.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-lg font-medium text-text-secondary">USDC</span>
          </div>
        </div>

        <ElevatedButton 
          color={"#FFBF00"} 
          className={"py-3 px-12 disabled:opacity-50 disabled:cursor-not-allowed"}
          disabled={!hasRewards || isPending}
          onClick={() => claim({ 
            project: investor.project, 
            symbol: investor.project_details.symbol 
          })}
        >
          {isPending ? "Claiming..." : hasRewards ? "Claim Utilities Now" : "Rewards Synced"}
        </ElevatedButton>
        
        {!hasRewards && !isPending && (
          <p className="text-xs text-text-secondary italic">Your account is synced with the latest profit deposit.</p>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, subValue }: { icon: any, label: string, value: string, subValue: string }) {
  return (
    <div className="bg-surface p-6 rounded-3xl border border-border shadow-sm">
      <div className="p-2 w-fit rounded-xl bg-background border border-border mb-4">{icon}</div>
      <p className="text-text-secondary text-xs font-bold uppercase tracking-wider">{label}</p>
      <h2 className="text-2xl font-black text-foreground mt-1">{value}</h2>
      <p className="text-xs text-text-secondary mt-1">{subValue}</p>
    </div>
  )
}

function DetailRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col space-y-1">
      <span className="text-text-secondary text-xs font-bold uppercase">{label}</span>
      <span className="text-foreground font-mono text-sm break-all bg-background/50 p-2 rounded border border-border/50">
        {value}
      </span>
    </div>
  )
}