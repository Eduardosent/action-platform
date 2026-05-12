'use client'

import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"
import { ThemeToggle } from '@/components/platform/ui'; 
import { useAuth } from '@/hooks';

export default function MorePage(){
    const { signOut } = useAuth()
    return (
        <section className="space-y-4">
          <WalletMultiButton/>
          <ThemeToggle />
          <button 
          className='bg-foreground text-background px-6 py-2 rounded-xl font-bold hover:opacity-90 transition-all active:scale-95' 
          onClick={() => signOut()}
          >
          Sign Out
          </button>
      </section>
    )
}
