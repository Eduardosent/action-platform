import { ExternalLink } from "lucide-react";

export function OnChainLink({ label, address, url }: { label: string, address: string, url: string }) {
  return (
    <div className="flex flex-col gap-2 group">
      <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest px-1">{label}</span>
      <a 
        href={url} 
        target="_blank" 
        className="text-[10px] font-mono text-amber-500 hover:text-amber-400 bg-background p-3 rounded-xl border border-border flex items-center justify-between group-hover:border-amber-500/50 transition-all"
      >
        <span className="truncate max-w-[180px]">{address}</span>
        <ExternalLink className="size-3 shrink-0" />
      </a>
    </div>
  )
}
