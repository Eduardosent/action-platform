'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Check, Calendar } from 'lucide-react'
import { WaitingListForm } from '@/components/forms/waiting-list/waiting-list-form'
import { useTranslations } from 'next-intl'
import { DynamicTitle } from '@/components/landing'

export function HeroSection() {
  const t = useTranslations('Landing.Hero')

  const rotatingTitles = [
    { start: t('title_1_start'), end: t('title_1_end') },
    { start: t('title_2_start'), end: t('title_2_end') },
    { start: t('title_3_start'), end: t('title_3_end') },
  ];

  return (
    <section className="relative w-full pt-32 pb-24 overflow-hidden">
      
      {/* 1. ATMÓSFERA DE FONDO (Grid + Spotlight) */}
      <div className="absolute inset-0 w-full h-full bg-[#020617] -z-10">
        {/* Patrón de grilla tecnológica */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        {/* Luz ambiental dorada detrás del texto */}
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-amber-500/10 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* COLUMNA IZQUIERDA: TEXTO */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* BADGE MEJORADO (Ámbar) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(245,158,11,0.2)] backdrop-blur-sm"
            >
              <ShieldCheck size={14} className="text-amber-400" />
              {t('badge')}
            </motion.div>
            
            {/* TÍTULO (Gradiente Dorado) */}
            <DynamicTitle titles={rotatingTitles}/>
            
            {/* ANUNCIO DE LANZAMIENTO Q1 2026 */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm font-medium"
            >
              <Calendar size={16} className="text-blue-400" />
              {t('launch_schedule')}
            </motion.div>
            
            {/* DESCRIPCIÓN */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-400 leading-relaxed max-w-xl border-l-2 border-white/10 pl-6"
            >
              {t('description')}
            </motion.p>

            {/* FEATURES (Chips modernos) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              <FeatureChip text={t('features.backed_assets')} />
              <FeatureChip text={t('features.funded_projects')} />
              <FeatureChip text={t('features.dynamic_invest')} />
              <FeatureChip text={t('features.open_access')} />
            </motion.div>
          </div>

          {/* COLUMNA DERECHA: FORMULARIO */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Brillo dorado detrás del formulario */}
            <div className="absolute -inset-0.5 bg-gradient-to-br from-amber-500/20 to-yellow-600/20 rounded-2xl blur-xl opacity-50"></div>
            <WaitingListForm />
          </motion.div>

        </div>
      </div>
    </section>
  )
}

function FeatureChip({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-slate-300 hover:bg-white/10 hover:border-amber-500/30 transition-all cursor-default group">
      <Check size={14} className="text-emerald-400 shrink-0 group-hover:text-amber-400 transition-colors" />
      {text}
    </div>
  )
}