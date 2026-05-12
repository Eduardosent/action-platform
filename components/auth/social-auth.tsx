import { useAuth } from "@/hooks"
import { CircleDashed, Wallet } from "lucide-react"

export const SocialAuth = () => {
      const { signInWithGoogle, signInWithWeb3 } = useAuth()
return (          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl border border-white/5 transition-all duration-200 text-sm font-medium group"
            onClick={()=>signInWithWeb3()}>
               <Wallet className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
               Web3
            </button>
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-xl border border-white/5 transition-all duration-200 text-sm font-medium group"
            onClick={()=>signInWithGoogle()}>
               <CircleDashed className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
               Google
            </button>
          </div>)
}