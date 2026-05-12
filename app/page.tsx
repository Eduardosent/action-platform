'use client'

import { ActionFlowSection, ActionSection, Footer, HeroSection, Navbar, TokenomicsSection, UtilitiesSection } from '@/components/landing'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-500/30">   
      {/* NAVBAR */}
      <Navbar/>
      <HeroSection />
      <ActionSection />
      <ActionFlowSection />
      <UtilitiesSection />
      <TokenomicsSection />
      <Footer />
    </div>
  )
}