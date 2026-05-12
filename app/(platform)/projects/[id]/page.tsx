'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { 
  ChevronLeft, ChevronRight, ExternalLink, 
  FileText, ShieldCheck, Info
} from 'lucide-react'
import { ElevatedButton, TextBack } from '@/components/platform/ui'
import { useProject } from '@/hooks/queries'
import { OnChainLink, PhaseInfoModal } from '@/components/platform/projects/id'
import { R2_URL } from '@/config'
import Link from 'next/link'

export default function ProjectDetailsPage() {
  const { id } = useParams()
  const { data: project, isPending } = useProject(id as string)
  const [currentImg, setCurrentImg] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  if (isPending) return (
    <div className="w-full h-96 flex items-center justify-center animate-pulse">
      <div className="text-text-secondary font-bold tracking-widest uppercase">Loading Project Assets...</div>
    </div>
  )

  if (!project) return (
    <div className="w-full h-96 flex flex-col items-center justify-center gap-4">
      <Info className="size-12 text-text-secondary opacity-20" />
      <p className="text-text-secondary font-bold">Project not found</p>
    </div>
  )

  const statusStyles: Record<string, string> = {
    PreSale: "bg-amber-500 shadow-amber-500/20",
    PublicSale: "bg-emerald-500 shadow-emerald-500/20",
    Development: "bg-blue-500 shadow-blue-500/20",
    Profits: "bg-purple-600 shadow-purple-600/20",
  }
  const currentStatusColor = statusStyles[project.status] || "bg-slate-500 shadow-slate-500/20"

  const progress = (project.tokens_sold / project.total_shares) * 100
  const solanaExplorer = (address: string) => `https://explorer.solana.com/address/${address}?cluster=devnet`

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % project.image_urls.length)
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + project.image_urls.length) % project.image_urls.length)

  return (
    <div className="flex flex-col gap-8 pb-20 max-w-7xl mx-auto">
      <TextBack className='mb-[-20px]'></TextBack>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="relative group aspect-square rounded-[2.5rem] overflow-hidden bg-surface border border-border shadow-2xl">
          {project.image_urls?.length > 0 ? (
            <>
              <img 
                src={`${R2_URL}${project.image_urls[currentImg]}`} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                alt={project.title}
              />
              {project.image_urls.length > 1 && (
                <>
                  <button onClick={prevImg} className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-background/60 backdrop-blur-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-500 hover:text-white">
                    <ChevronLeft className="size-6" />
                  </button>
                  <button onClick={nextImg} className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-2xl bg-background/60 backdrop-blur-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-500 hover:text-white">
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-secondary italic">No images available</div>
          )}
        </div>

        <div className="flex flex-col gap-7">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3">
                <span className={`px-4 py-1.5 rounded-xl text-white text-[10px] font-black uppercase tracking-widest shadow-lg ${currentStatusColor}`}>
                  {project.status}
                </span>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="p-1.5 rounded-full border border-border hover:bg-surface transition-colors group"
                >
                  <Info className="size-4 text-text-secondary group-hover:text-foreground" />
                </button>
              </div>
              <span className="text-text-secondary text-xs font-bold uppercase tracking-tighter">
                Minted on {new Date(project.created_at).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-5xl font-black text-foreground tracking-tight leading-none">
              {project.title}
            </h1>
            <p className="text-2xl text-text-secondary font-medium tracking-tight">
              {project.symbol} • El Tunco Beach, SV
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface py-2.5 px-4 rounded-2xl border border-border">
              <p className="text-[9px] font-black text-text-secondary uppercase tracking-widest leading-tight">Target Funding</p>
              <p className="text-xl font-black text-foreground">${project.target_funding.toLocaleString()}</p>
            </div>
            <div className="bg-surface py-2.5 px-4 rounded-2xl border border-border">
              <p className="text-[9px] font-black text-text-secondary uppercase tracking-widest leading-tight">Share Price</p>
              <p className="text-xl font-black text-foreground">${project.share_price} <span className="text-xs font-bold opacity-40 text-foreground">USDC</span></p>
            </div>
          </div>

          <div className="bg-surface py-3 px-5 rounded-[1.5rem] border border-border space-y-1.5 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-2xl font-black text-foreground leading-none">{progress.toFixed(1)}%</span>
                <p className="text-[8px] font-black text-text-secondary uppercase tracking-widest inline ml-2">Financing reached</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-foreground inline mr-2">{project.tokens_sold.toLocaleString()}</p>
                <p className="text-[8px] font-bold text-text-secondary uppercase tracking-tight inline">Av: {project.total_shares - project.tokens_sold}</p>
              </div>
            </div>
            <div className="h-1.5 w-full bg-background rounded-full border border-border overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${Math.max(progress, 2)}%` }}
              />
            </div>
          </div>
          <Link href={`/projects/${id}/invest`}>
            <ElevatedButton color="#FFBF00" className="w-full">
              Invest Now
            </ElevatedButton>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mt-8">
        <div className="lg:col-span-2 space-y-8">  
          <div className="text-text-secondary leading-[1.8] whitespace-pre-line text-lg font-medium bg-surface/40 p-10 rounded-[2.5rem] border border-border">
            {project.description}
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-black text-foreground uppercase tracking-tight">Legal Documentation</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.document_urls?.length > 0 ? (
                project.document_urls.map((doc: string, i: number) => (
                  <a key={i} href={`${R2_URL}${doc}`} target="_blank" className="flex items-center justify-between p-5 bg-surface border border-border rounded-2xl hover:border-amber-500 hover:bg-amber-500/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-background rounded-lg border border-border group-hover:border-amber-500/30">
                        <FileText className="size-5 text-text-secondary group-hover:text-amber-500" />
                      </div>
                      <span className="text-sm font-bold tracking-tight">Legal_Agreement_{i + 1}.pdf</span>
                    </div>
                    <ExternalLink className="size-4 text-text-secondary group-hover:text-amber-500" />
                  </a>
                ))
              ) : (
                <p className="text-sm text-text-secondary font-medium italic">No documents attached to this project.</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-border rounded-[2.5rem] p-8 space-y-8 shadow-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-amber-500" />
              <h3 className="font-black text-foreground uppercase text-xs tracking-[0.2em]">On-Chain Audit</h3>
            </div>
            
            <div className="space-y-6">
              <OnChainLink label="Project Mint" address={project.project_mint} url={solanaExplorer(project.project_mint)} />
              <OnChainLink label="Token Vault" address={project.project_token_vault} url={solanaExplorer(project.project_token_vault)} />
              <OnChainLink label="Project PDA" address={project.public_key} url={solanaExplorer(project.public_key)} />
              <OnChainLink label="Admin Authority" address={project.admin} url={solanaExplorer(project.admin)} />
            </div>

            <div className="pt-6 border-t border-border flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-secondary font-bold uppercase tracking-tighter">Purchase Limit</span>
                <span className="text-foreground font-black">{project.purchase_limit}%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-text-secondary font-bold uppercase tracking-tighter">Commission</span>
                <span className="text-foreground font-black">{project.commission_rate / 100}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PhaseInfoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialPhase={project.status} 
      />
    </div>
  )
}