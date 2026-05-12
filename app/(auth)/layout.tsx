'use client'

import React from 'react';
import Image from 'next/image'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-zinc-950 selection:bg-orange-500/30 selection:text-orange-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Glowing Orbs - Using standard Tailwind colors */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/30 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-600/20 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-red-900/20 rounded-full mix-blend-screen filter blur-[128px] opacity-40 animate-pulse delay-700"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
            <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
                <Image className='mb-4 self-center' width={60} height={60} src={"/act-logo.png"} alt='Action Logo'/>
                {children}
            </div>
      </div>
    </div>
  );
}