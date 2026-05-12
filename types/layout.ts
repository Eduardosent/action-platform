import React from 'react';
import { LucideIcon } from 'lucide-react';

export type ViewType = '/portfolio' | '/projects' | '/market' | '/more';

export interface NavItem {
  id: ViewType;
  label: string;
  icon: LucideIcon;
}

export interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  onNavigate: (view: ViewType) => void;
}