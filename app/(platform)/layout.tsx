'use client';

import React, { useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { 
  PieChart, 
  Briefcase, 
  Menu, 
  ArrowLeftRight
} from 'lucide-react';
import { NavItem } from '@/types/layout';
import { BottomNav, Sidebar } from '@/components/layout';

interface AppLayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: '/portfolio', label: 'Portfolio', icon: PieChart },
  { id: '/projects', label: 'Projects', icon: Briefcase },
  { id: '/market', label: 'Market RWA', icon: ArrowLeftRight, },
  { id: '/more', label: 'More', icon: Menu },
];

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

const pathPriority = (() => {
    switch (true) {
      case pathname.startsWith('/projects'):
        return 1;
      case pathname.startsWith('/market'):
        return 2;
      case pathname.startsWith('/more'):
        return 3;
      default: return 0;
    }
  })();

  const [showBottomNav, setShowBottomNav] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastScrollTopRef = useRef(0);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    
    const currentScrollTop = scrollContainerRef.current.scrollTop;
    const diff = currentScrollTop - lastScrollTopRef.current;
    
    if (Math.abs(diff) > 10) {
      if (diff > 0 && currentScrollTop > 50) {
        setShowBottomNav(false);
      } else {
        setShowBottomNav(true);
      }
      lastScrollTopRef.current = currentScrollTop;
    }
  };

  return (
    /* bg-background y text-foreground ahora vienen de tus variables CSS */
    <div className='platform-layout flex min-h-screen bg-surface text-foreground font-sans transition-colors duration-300 selection:bg-amber-500/30 selection:text-amber-200'>
      
      {/* Sidebar de escritorio */}
      <Sidebar 
        navItems={NAV_ITEMS} 
        activeView={pathPriority} 
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Mobile Header: border-foreground/10 para que el borde sea sutil en ambos temas */}
        {/* <header className="md:hidden h-16 border-b border-border flex items-center justify-between px-6 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
          <Logo />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-[10px] font-black text-white">
                {user?.email?.substring(0, 2).toUpperCase() || 'AP'}
              </span>
            </div>
          </div>
        </header> */}

        {/* Contenedor de Contenido Principal */}
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar scroll-smooth bg-background"
        >
          {/* Botón de Logout: usa text-background para contrastar con el fondo del botón */}
          <div className="p-4">
          </div>

<div className={`
            w-full min-h-full transition-all duration-300 ease-in-out
            ${isCollapsed 
              ? 'max-w-[1400px] mx-auto px-6 md:px-20 lg:px-32' 
              : 'max-w-7xl mx-auto px-4 md:px-8'
            } 
            pt-4 pb-24 md:pt-8 md:pb-8
          `}>
            {children}
          </div>
        </div>

      </main>

      {/* Navegación móvil */}
      <BottomNav 
        navItems={NAV_ITEMS} 
        activeView={pathPriority} 
        isVisible={showBottomNav}
      />
    </div>
  );
};

export default AppLayout;