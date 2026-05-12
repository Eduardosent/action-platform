import React, { useState } from 'react';
import { useTranslations } from 'next-intl'; 
import { 
  Activity, 
  Database,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';
import { ACTION_TOKENOMICS } from '@/constants/landing';

// --- Internal Helper for Chart Rendering ---
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, value } = props;

  return (
    <g>
      <text x={cx} y={cy} dy={-8} textAnchor="middle" fill="#fff" className="text-4xl font-bold font-mono tracking-tighter" style={{ textShadow: `0 0 20px ${fill}` }}>
        {value}%
      </text>
      <text x={cx} y={cy} dy={24} textAnchor="middle" fill={fill} className="text-[10px] font-bold uppercase tracking-[0.2em]">
        {/* ✅ USO DIRECTO DEL NOMBRE LOCALIZADO */}
        {payload.name} 
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 4}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        className="filter drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]" 
      />
      {/* Outer Glow Ring segment - AMBER */}
      <path d={`M${cx},${cy - outerRadius - 12} L${cx},${cy - outerRadius - 8}`} stroke={fill} strokeWidth={2} />
    </g>
  );
};

export const TokenomicsSection: React.FC = () => {
  // Inicialización correcta de next-intl
  const t = useTranslations('Landing.Tokenomics');
  const [activeIndex, setActiveIndex] = useState(0);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  
  // Mapear allocations: Usamos item.name (la clave snake_case) para buscar la traducción.
  const localizedAllocations = ACTION_TOKENOMICS.allocations.map(item => ({
    ...item,
    // Usamos la clave snake_case para acceder a la traducción del nombre
    name: t(`distribution.allocations.${item.name}.name`), 
    description: t(`distribution.allocations.${item.name}.description`),
  }));

  // Mapear vesting stages: Usamos item.stage (la clave snake_case) para buscar la traducción de TODOS los valores.
  const localizedVesting = ACTION_TOKENOMICS.vesting.map(item => ({
    // El stage (e.g., 'development') es la clave
    stage: t(`vesting.stages.${item.stage}.stage`), 
    // TGE Unlock (parte del valor es fija en el JSON)
    tgeUnlock: t(`vesting.stages.${item.stage}.tge_unlock`),
    // Cliff y Vesting Period ahora usan la clave snake_case del constants
    cliff: t(`vesting.stages.${item.stage}.cliff_period`),
    vestingPeriod: t(`vesting.stages.${item.stage}.vesting_period`),
  }));

  return (
    // FONDO CORREGIDO: Degradado lineal de ÁMBAR OSCURO arriba a PÚRPURA OSCURO abajo
    <section 
      className="relative w-full overflow-hidden py-12 md:py-24 px-4 lg:px-8 space-y-12" 
      style={{ 
        background: 'linear-gradient(180deg, #3A2000 0%, #1A0033 100%)',
        boxShadow: 'inset 0 0 100px rgba(0,0,0,0.5)'
      }} 
    >
      <div className='max-w-[1400px] mx-auto'>
      
      {/* 🌟 BRILLO SUPERIOR ÁMBAR 🌟 */}
      <div 
        className="absolute top-0 left-1/2 w-[1200px] h-[1200px] rounded-full -translate-x-1/2 -translate-y-[65%] blur-[200px] bg-amber-500/15 z-0" 
        style={{ 
          pointerEvents: 'none',
          opacity: 0.3 
        }} 
      />
      
      {/* 🟣 BRILLO INFERIOR PÚRPURA 🟣 */}
      <div 
        className="absolute bottom-0 left-0 w-[900px] h-[900px] rounded-full -translate-x-1/3 translate-y-1/3 blur-[150px] bg-purple-700/25 z-0" 
        style={{ 
          pointerEvents: 'none',
          opacity: 0.4 
        }} 
      />
      
      {/* Section Header (Contenido - Z-10) */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-8">
        <div className="space-y-4">
          {/* Amber System Status Badge - BRIGHTER */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-amber-500/50 bg-amber-500/10 text-amber-500 text-[10px] font-mono tracking-[0.2em] uppercase backdrop-blur-md shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
            </span>
            {t('system_status')}
          </div>
          <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter font-display mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">
              {t('header_title')}
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed font-light">
              {t('header_description_part_1')} <span className="text-amber-500 font-bold drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]">{t('header_description_part_2')}</span>. {t('header_description_part_3')}
            </p>
          </div>
        </div>

        {/* Key Stats Capsules */}
        <div className="flex flex-col [@media(min-width:400px)]:flex-row gap-4">
            {/* Suministro Total */}
            <div className="tech-card px-8 py-5 flex flex-col justify-center min-w-[160px] group hover:border-amber-500/50 transition-all bg-[#080C14]">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-2">{t('stats.total_supply')}</p>
              <p className="text-2xl font-mono font-bold text-white tabular-nums tracking-tight group-hover:text-amber-500 group-hover:drop-shadow-[0_0_10px_rgba(245,158,11,0.5)] transition-all">
                {ACTION_TOKENOMICS.totalSupply.toLocaleString('en-US')}
              </p>
            </div>
            {/* Símbolo Ticker */}
            <div className="tech-card px-8 py-5 flex flex-col justify-center min-w-[160px] group hover:border-amber-500/50 transition-all bg-[#080C14]">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-2">{t('stats.ticker_symbol')}</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-mono font-bold text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)] transition-all">
                  {ACTION_TOKENOMICS.ticker}
                </p>
              </div>
            </div>
        </div>
      </div>

      <hr className="border-white/5" />

      {/* Main Content Grid (Contenido - Z-10) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Chart & Allocations (Span 7) */}
        <div className="lg:col-span-7 tech-card p-1">
          <div className="h-full bg-[#03060D]/90 rounded-[14px] p-6 lg:p-10 relative overflow-hidden backdrop-blur-sm">
            {/* Tech Corners - AMBER */}
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-amber-500"></div>
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-amber-500"></div>

            <div className="flex items-center justify-between mb-10 relative z-10">
              <h3 className="text-lg font-bold text-white font-mono uppercase tracking-widest flex items-center gap-3">
                {/* Database Icon - AMBER */}
                <Database className="w-5 h-5 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                {t('distribution.title')}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full pb-6">
              {/* Internal Chart Logic */}
              <div className="relative flex justify-center h-[360px] w-full">
                {/* Chart Glow - AMBER */}
                <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl scale-75 opacity-30 animate-pulse"></div>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      {...{
                        activeIndex,
                        activeShape: renderActiveShape,
                        data: localizedAllocations, 
                        cx: "50%",
                        cy: "50%",
                        innerRadius: 80,
                        outerRadius: 100,
                        fill: "#8884d8",
                        dataKey: "value",
                        onMouseEnter: onPieEnter,
                        paddingAngle: 4,
                        stroke: "none",
                        cornerRadius: 4
                      } as any}
                    >
                      {localizedAllocations.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.5)" strokeWidth={2} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="space-y-2">
                {localizedAllocations.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 rounded border border-transparent hover:border-amber-500/20 hover:bg-amber-500/5 transition-all group cursor-default">
                    <div className="flex items-center gap-4">
                      <div className="w-1 h-8 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-200 group-hover:text-white font-display tracking-wide">{item.name}</span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">{item.value}% Allocation</span>
                      </div>
                    </div>
                    {/* Hover text -> AMBER */}
                    <span className="text-sm font-mono font-bold text-slate-400 group-hover:text-amber-500 group-hover:drop-shadow-[0_0_5px_rgba(245,158,11,0.5)] tabular-nums tracking-tight">
                      {(item.tokens / 1_000_000).toFixed(0)}M
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Vesting Schedule (Span 5) */}
        <div className="lg:col-span-5 tech-card p-1 flex flex-col h-full">
          <div className="h-full bg-[#03060D]/90 rounded-[14px] p-6 lg:p-8 flex flex-col relative backdrop-blur-sm">
            {/* Tech Corners - AMBER */}
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-amber-500"></div>
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-amber-500"></div>

            <h3 className="text-lg font-bold text-white font-mono uppercase tracking-widest flex items-center gap-3 mb-8">
              <Activity className="w-4 h-4 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
              {t('vesting.title')}
            </h3>
            
            <div className="flex-1 overflow-hidden">
              <div className="w-full">
                <div className="grid grid-cols-12 gap-4 pb-4 border-b border-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] font-mono">
                  <div className="col-span-4">{t('vesting.pool_header')}</div>
                  <div className="col-span-4 text-right">{t('vesting.cliff_header')}</div>
                  <div className="col-span-4 text-right">{t('vesting.vest_header')}</div>
                </div>
                <div className="space-y-3 mt-4">
                  {localizedVesting.map((v) => (
                    <div key={v.stage} className="grid grid-cols-12 gap-4 py-3 items-center hover:bg-white/5 rounded px-2 transition-all border-l-2 border-transparent hover:border-amber-500/50 group">
                      <div className="col-span-4">
                        <div className="font-bold text-slate-200 text-sm group-hover:text-white">{v.stage}</div>
                        <div className="text-[10px] text-slate-500 mt-1 font-mono group-hover:text-amber-500 transition-colors">{v.tgeUnlock}</div>
                      </div>
                      <div className="col-span-4 text-right text-xs font-mono text-slate-400">{v.cliff}</div>
                      <div className="col-span-4 text-right">
                          <span className="text-xs font-mono text-white">
                            {v.vestingPeriod}
                          </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      </div>

    </section>
  );
};