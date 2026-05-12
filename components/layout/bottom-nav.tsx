'use client';

import React from 'react';
import { NavItem } from '@/types/layout';
import Link from 'next/link';

interface BottomNavProps {
  navItems: NavItem[];
  activeView: number;
  isVisible: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ navItems, activeView, isVisible }) => {
  return (
    <div 
      className={`md:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-foreground/10 pb-safe z-50 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex justify-around items-center h-16">
        {navItems.map((item,i) => {
          const isActive = activeView === i;
          return (
            <Link href={item.id} key={item.id} className="flex-1">
              <button
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200
                  ${isActive ? 'text-amber-500' : 'text-foreground/40 hover:text-foreground/70'}
                `}
              >
                <item.icon 
                  size={24} 
                  className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}
                  fill={isActive ? "currentColor" : "none"}
                  fillOpacity={0.2}
                />
                <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </div>
  );
};