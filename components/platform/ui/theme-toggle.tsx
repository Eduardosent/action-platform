'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-12 w-full bg-surface rounded-xl animate-pulse" />;

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex w-full items-center justify-between px-4 py-2.5 rounded-xl border-2 border-border bg-surface hover:border-amber-500 transition-all group"
    >
      <div className="flex items-center gap-3">
        <div className="text-foreground group-hover:text-amber-500 transition-colors">
          {isDark ? <Moon size={18} /> : <Sun size={18} />}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-sm font-bold text-foreground leading-none">Appearance</span>
          <span className="text-[10px] font-black text-text-secondary uppercase tracking-tighter">
            {isDark ? 'Dark Mode' : 'Light Mode'}
          </span>
        </div>
      </div>

      <div className={`relative h-5 w-9 rounded-full border-2 border-border transition-colors ${isDark ? 'bg-amber-500/10 border-amber-500/50' : 'bg-background'}`}>
        <div 
          className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full transition-all duration-200 ${
            isDark ? 'translate-x-4 bg-amber-500' : 'translate-x-0 bg-black'
          }`} 
        />
      </div>
    </button>
  );
}