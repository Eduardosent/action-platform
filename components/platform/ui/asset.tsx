'use client'

import { formatBalance } from "@/utils";
import Image from "next/image";

interface AssetProps {
  token: {
    mint: string;
    image: string;
    symbol: string;
    name: string;
    amount: number;
    value: number;
    change: string;
  };
}

export const Asset = ({ token }: AssetProps) => {
  const totalValue = formatBalance(token.value * token.amount,2)

  return (
    <div className="group flex items-center justify-between px-4 py-0 bg-surface border-2 border-border rounded-2xl hover:border-amber-500/30 transition-all cursor-pointer h-[76px]">
      <div className="flex items-center gap-4">
        <div className="relative size-12 flex-shrink-0 overflow-hidden rounded-full border border-border">
          <Image
            src={token.image} 
            alt={token.symbol} 
            fill
            className="object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png';
            }}
          />
        </div>

        <div className="flex flex-col justify-center">
          <h4 className="font-bold text-foreground leading-tight">{token.symbol}</h4>
          <p className="text-[10px] text-text-secondary font-medium leading-tight">{token.name}</p>
        </div>
      </div>

      <div className="flex flex-col justify-center text-right">
        {/* Fila 1: Amount */}
        <p className="text-sm font-bold text-foreground leading-none">{formatBalance(token.amount,4)}</p>
        
        {/* Fila 2: Change y Value */}
        <div className="flex items-center justify-end gap-1.5 my-0.5">
          <span className="text-[9px] font-black text-emerald-500">
            {token.change}
          </span>
          <span className="text-[10px] text-text-secondary font-medium">
            ${token.value}
          </span>
        </div>

        {/* Fila 3: Total Value */}
        <p className="text-[11px] text-foreground leading-none">
          ${totalValue}
        </p>
      </div>
    </div>
  );
};