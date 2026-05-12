'use client';

import { useState } from 'react';
import { ArrowUpDown, Loader2 } from 'lucide-react';
import { useBuyIco } from '@/hooks/queries';
import { ElevatedButton, TextBack } from '@/components/platform/ui';

export default function BuyAction() {
  const { mutate: buyIco, isPending } = useBuyIco();
  const [isActFirst, setIsActFirst] = useState(true);
  const [amount, setAmount] = useState<string>('100');
  
  const PRICE_ACT = 0.02;

  // Calculate final ACT amount for the transaction
  const actAmountToSend = isActFirst 
    ? Math.floor(Number(amount)) 
    : Math.floor(Number(amount) / PRICE_ACT);

  // Calculate USDC equivalent for UI display
  const usdcEquivalent = isActFirst ? Number(amount) * PRICE_ACT : Number(amount);

  return (
    <div>
      <TextBack to='Portfolio' className='mb-6'></TextBack>
      
      <div className="max-w-md mx-auto p-6 bg-surface border border-border rounded-2xl shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-6">Buy ACT</h2>

        <div className="flex flex-col gap-2 relative">
          {/* Upper Input Section */}
          <div className="bg-background border border-border p-4 rounded-xl min-h-[92px] flex flex-col justify-center">
            <label className="text-xs text-secondary block mb-1">
              {isActFirst ? 'You buy' : 'You pay'}
            </label>
            <div className="flex items-center justify-between gap-4">
              <input
                type="number"
                value={amount}
                disabled={isPending}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent text-2xl font-semibold text-foreground outline-none w-full disabled:opacity-50"
                placeholder="0.00"
              />
              <TokenBadge symbol={isActFirst ? 'ACT' : 'USDC'} />
            </div>
          </div>

          {/* Swap Currency Button */}
          <button 
            onClick={() => setIsActFirst(!isActFirst)}
            disabled={isPending}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface border border-border p-2.5 rounded-full hover:scale-110 active:scale-95 transition-all z-10 text-foreground shadow-sm disabled:opacity-50"
          >
            <ArrowUpDown size={18} />
          </button>

          {/* Lower Display/Input Section */}
          <div className="bg-background border border-border p-4 rounded-xl min-h-[92px] flex flex-col justify-center">
            <label className="text-xs text-secondary block mb-1">
              {isActFirst ? 'Estimated cost' : 'You receive'}
            </label>
            <div className="flex items-center justify-between gap-4">
              <div className="text-2xl font-semibold text-foreground truncate">
                {isActFirst 
                  ? usdcEquivalent.toLocaleString(undefined, { minimumFractionDigits: 2 }) 
                  : actAmountToSend.toLocaleString()}
              </div>
              <TokenBadge symbol={isActFirst ? 'USDC' : 'ACT'} />
            </div>
          </div>
        </div>

        {/* Pricing Info */}
        <div className="mt-4 flex justify-between text-sm text-secondary px-1">
          <span>Price</span>
          <span>1 ACT = 0.02 USDC</span>
        </div>

        {/* Action Button */}
        <ElevatedButton
          onClick={() => buyIco(actAmountToSend)}
          disabled={isPending}
          color="#f59e0b"
          className="w-full mt-6 h-12"
          icon={isPending ? <Loader2 className="animate-spin" size={16} /> : null}
        >
          {isPending ? 'Processing...' : 'BUY NOW'}
        </ElevatedButton>
      </div>
    </div>
  );
}

function TokenBadge({ symbol }: { symbol: 'ACT' | 'USDC' }) {
  return (
    <div className="flex items-center gap-2 bg-surface px-3 py-1.5 rounded-lg border border-border min-w-[112px] justify-center flex-shrink-0">
      <img 
        src={symbol === 'ACT' ? '/act-logo.png' : '/usdc-logo.png'} 
        alt={symbol} 
        className="w-6 h-6 rounded-full"
      />
      <span className="font-bold text-foreground text-sm">{symbol}</span>
    </div>
  );
}