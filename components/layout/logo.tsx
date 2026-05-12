import React from 'react';
import Image from 'next/image';

interface LogoProps {
  collapsed?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ collapsed = false }) => {
  return (
    <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-start'} transition-all duration-300`}>
      <Image width={30} height={30} src='/act-logo.png' alt='Act Logo' className="shrink-0" />
      <div 
        className={`ml-3 font-bold text-lg tracking-tight text-foreground whitespace-nowrap overflow-hidden transition-all duration-300 ${
          collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
        }`}
      >
        ACTION <span className="text-amber-500 font-black">FINANCE</span>
      </div>
    </div>
  );
};