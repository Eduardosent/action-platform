import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export interface UtilityStep {
  id: string;
  title: string;
  description: string;
  colorClass: string;     // Main background color for front
  glowColor: string;      // Shadow/Glow color
  textColor: string;      // Text color for front
}

export type UtilityId = 'core' | 'stake' | 'rewards' | 'market' | 'governance';

export const UtilitiesSection: React.FC = () => {
  const t = useTranslations('Landing.Utilities');

  const utilities: UtilityStep[] = [
  {
    id: 'core',
    title: t('list.core.title'), 
    description: t('list.core.description'),
    colorClass: 'bg-gradient-to-b from-amber-500 to-amber-700',
    glowColor: 'rgba(245, 158, 11, 0.6)',
    textColor: 'text-white'
  },
  {
    id: 'stake',
    title: t('list.stake.title'),
    description: t('list.stake.description'),
    colorClass: 'bg-gradient-to-b from-purple-600 to-purple-800',
    glowColor: 'rgba(147, 51, 234, 0.6)',
    textColor: 'text-purple-50'
  },
  {
    id: 'rewards',
    title: t('list.rewards.title'),
    description: t('list.rewards.description'),
    colorClass: 'bg-gradient-to-b from-yellow-400 to-yellow-600',
    glowColor: 'rgba(250, 204, 21, 0.6)',
    textColor: 'text-yellow-950'
  },
  {
    id: 'market',
    title: t('list.market.title'),
    description: t('list.market.description'),
    colorClass: 'bg-gradient-to-b from-cyan-500 to-blue-700',
    glowColor: 'rgba(6, 182, 212, 0.6)',
    textColor: 'text-white'
  },
  {
    id: 'governance',
    title: t('list.governance.title'),
    description: t('list.governance.description'),
    colorClass: 'bg-gradient-to-b from-rose-500 to-pink-700',
    glowColor: 'rgba(244, 63, 94, 0.6)',
    textColor: 'text-white'
  }
];

  return (
    <section id="token" className="relative w-full bg-[#0c0a09] py-12 md:py-20 overflow-hidden">
      
      {/* Background - Amber Tones */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-30%] left-[20%] w-[50%] h-[50%] rounded-full bg-orange-600/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-[1400px]">
        
        {/* Compact Header */}
        <div className="mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase"
          >
            {t('header_title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">ACT</span>
          </motion.h2>
        </div>

        {/* 
          Flex Layout Logic:
          - Gap: 12px (gap-3) to save space.
          - Mobile: 100% width.
          - Tablet (MD): 33.33% minus gap (3 per row). The remaining 2 will wrap and center thanks to justify-center.
          - Desktop (LG+): 20% minus gap (5 per row). Fits all in one line.
        */}
        <div className="flex flex-wrap justify-center gap-3 [perspective:1000px]">
          {utilities.map((util, index) => (
             <motion.div
                key={util.id}
                className="w-full md:w-[calc(33.33%-8px)] lg:w-[calc(20%-10px)]"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
             >
                <FlipCard item={util} />
             </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

const FlipCard = ({ item }: { item: UtilityStep }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="h-[320px] w-full cursor-pointer group [perspective:1000px]"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500 ease-out [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        initial={{ rotateY: 0 }}
      >
        {/* FRONT SIDE */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-xl ${item.colorClass} flex flex-col items-center justify-center p-4 border border-white/10 [backface-visibility:hidden]`}
          style={{ 
            boxShadow: `0 0 20px ${item.glowColor}` 
          }}
        >
          {/* Noise Texture */}
          <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay pointer-events-none rounded-xl" />
          
          <h3 className={`text-2xl lg:text-3xl font-black text-center leading-none tracking-tighter ${item.textColor} drop-shadow-md`}>
            {item.title}
          </h3>
          
          <div className="absolute bottom-6 w-12 h-1 bg-white/40 rounded-full" />
        </div>

        {/* BACK SIDE */}
        <div 
          className="absolute inset-0 w-full h-full rounded-xl bg-[#1c1917] border-2 flex flex-col items-center justify-center p-5 text-center overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ borderColor: item.glowColor }}
        >
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ background: `radial-gradient(circle at center, ${item.glowColor}, transparent 80%)` }} 
          />
          
          <h4 className="text-xs font-bold text-white mb-3 uppercase tracking-widest opacity-60">
            {item.title}
          </h4>
          <p className="text-white/90 text-sm font-medium leading-snug">
            {item.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
};