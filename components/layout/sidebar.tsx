'use client';

import React, { useState } from 'react';
import { NavItem, ViewType } from '@/types/layout';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Logo } from './logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  navItems: NavItem[];
  activeView: number;
  isCollapsed: boolean;
  setIsCollapsed: (value:boolean)=>void;
}

export const Sidebar: React.FC<SidebarProps> = ({ navItems, activeView, isCollapsed, setIsCollapsed }) => {
  return (
    <>
      {/* Sidebar Container: Usa bg-background y border-foreground/5 */}
      <aside 
        className={`hidden md:flex flex-col h-screen bg-background border-r border-foreground/5 transition-all duration-300 ease-in-out overflow-hidden relative ${
          isCollapsed ? 'w-0 border-none' : 'w-72'
        }`}
      >
        <div className="flex flex-col h-full w-72">
          {/* Header / Brand */}
          <div className="h-20 flex items-center justify-between px-4 relative shrink-0">
            <Logo collapsed={false} />
            <button
              onClick={() => setIsCollapsed(true)}
              className="text-foreground/50 hover:text-foreground transition-colors p-2 rounded-lg hover:bg-foreground/5"
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 py-6 overflow-y-auto">
            <nav className="space-y-2 px-3">
              {navItems.map((item,i) => {
                const isActive = activeView === i;
                return (
                  <Link href={item.id} key={item.id}>
                    <button
                      className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 group relative
                        ${isActive 
                          ? 'bg-amber-500/10 text-amber-500' 
                          : 'text-foreground/50 hover:bg-foreground/5 hover:text-foreground'
                        }
                      `}
                    >
                      <item.icon 
                        size={24} 
                        className={`${isActive ? 'text-amber-500' : 'text-foreground/40 group-hover:text-foreground'}`} 
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                      <span className="ml-4 font-medium whitespace-nowrap overflow-hidden">
                        {item.label}
                      </span>
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-amber-500 rounded-r-full" />
                      )}
                    </button>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </aside>

      {/* Floating Toggle Button (v4 compatible) */}
      <div className={`hidden md:block fixed top-4 left-4 z-50 transition-all duration-300 ${isCollapsed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10 pointer-events-none'}`}>
        <button
          onClick={() => setIsCollapsed(false)}
          className="bg-background text-foreground p-2 rounded-lg border border-foreground/10 hover:border-amber-500/50 shadow-xl hover:text-amber-500 transition-colors"
          aria-label="Open sidebar"
        >
          <PanelLeftOpen size={24} />
        </button>
      </div>
    </>
  );
};