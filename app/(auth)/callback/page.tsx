'use client'; 

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/config/supabase-client'; 

export default function AuthCallbackPage() {
    const router = useRouter();

    async function exchangeCode(){
        const { searchParams, origin } = new URL(window.location.href);
        const code = searchParams.get('code')

        const next = '/portfolio' 

        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code)
          if (error) {
            return router.replace(`${origin}/login?error=${error}`)
          }`${origin}${next}`
        }
        router.replace(`${origin}${next}`)
    }

    useEffect(()=>{
        exchangeCode()
    },[router])

    return (
        <div className="flex justify-center items-center h-screen text-white">
            Finalizing secure login...
        </div>
    );
}