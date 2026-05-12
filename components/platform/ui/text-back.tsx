import { ArrowLeft } from 'lucide-react'
import { SmartBack } from './smart-back'

interface TextBackProps {
  to?: string;
  className?: string;
}

export const TextBack = ({ to, className }: TextBackProps) => {
  return (
    <SmartBack>
      <span className={`group flex items-center gap-2 text-[10px] font-bold text-text-secondary hover:text-foreground uppercase tracking-tight transition-colors cursor-pointer ${className}`}>
        <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-0.5" />
        {to ? `Back to ${to}` : 'Back'}
      </span>
    </SmartBack>
  )
}