"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInvestors } from '@/hooks/queries';
import { ElevatedButton, TextBack } from '@/components/platform/ui';

export default function InvestorsPage() {
  const { data: investors, isLoading } = useInvestors();

  return (
    <div className="max-w-7xl mx-auto min-h-screen bg-background text-foreground">
      <TextBack to='portfolio' className='mb-4'></TextBack>
      {/* Header */}
      <header className="mb-12">
            <div className="flex items-center justify-between w-full">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">
                        Investors
                    </h1>
<p className="text-text-secondary text-sm lg:text-base max-w-xl">
  An Investor Account is a Program Derived Address (PDA) on the blockchain designed to manage your project tokens and automate profit distribution.
</p>
                </div>
            </div>
      </header>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-orange-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
{investors?.map((investor) => {
  const totalValue = investor.amount * (investor.project_details?.share_price || 0);
  const status = investor.project_details?.status;
  
  // Lógica de recompensas pendientes
  const hasPendingRewards = (investor.project_details?.total_profits_deposited || 0) !== (investor.last_claimed_profits || 0);

  const statusStyles = {
    PreSale: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    PublicSale: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Development: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Profits: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  };

  const currentStyle = statusStyles[status as keyof typeof statusStyles] || "bg-slate-500/10 text-slate-500 border-slate-500/20";

  return (
    <div 
      key={investor.public_key} 
      className="bg-surface border border-border rounded-3xl p-6 flex flex-col gap-6 shadow-sm relative overflow-hidden"
    >
      {/* 1. Header: Imagen y Status */}
      <div className="flex justify-between items-center">
        <div className="relative h-14 w-14 rounded-xl overflow-hidden">
          <Image
            src={`${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}${investor.project_details?.token_image}`}
            alt="token"
            fill
            className="object-cover"
          />
        </div>
        <span className={`${currentStyle} px-3 py-1 rounded-md text-[10px] font-bold uppercase border`}>
          {status || 'Active'}
        </span>
      </div>

      {/* 2. Datos Directos */}
      <div className="space-y-1 font-mono text-sm">
        <p className="text-foreground">
          <span className="text-text-secondary">symbol:</span> {investor.project_details?.symbol}
        </p>
        <p className="text-foreground">
          <span className="text-text-secondary">amount:</span> {investor.amount.toLocaleString()}
        </p>
        <p className="text-foreground font-bold">
          <span className="text-text-secondary">total:</span> ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
        <p className="text-foreground font-bold">
          <span className="text-text-secondary">profits:</span> ${investor.profits.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* 3. Acción: ElevatedButton */}
      <Link href={`/portfolio/investors/${investor.public_key}`} className="w-full">
        <ElevatedButton 
          color={hasPendingRewards ? '#A855F7' : '#FFBF00'} 
          className="w-full py-3 font-bold uppercase tracking-widest text-sm text-black"
        >
          {hasPendingRewards ? "View & Claim" : "View"}
        </ElevatedButton>
      </Link>
    </div>
  );
})}
        </div>
      )}
    </div>
  );
}