"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"

export function ActionFlowSection() {
  const t = useTranslations('Landing.ActionFlowSection');

  // Header translations
  const headerBadge = t('header.badge');
  const headerTitle1 = t('header.title_part_1');
  const headerTitle2 = t('header.title_part_2');
  const headerDescription = t('header.description');

  // SVG translations
  const entities = {
    project_title: t('svg.entities.project_title'),
    project_subtitle: t('svg.entities.project_subtitle'),
    action_title: t('svg.entities.action_title'),
    action_subtitle: t('svg.entities.action_subtitle'),
    investor_title: t('svg.entities.investor_title'),
    investor_subtitle: t('svg.entities.investor_subtitle'),
    manager_title: t('svg.entities.manager_title'),
    manager_subtitle: t('svg.entities.manager_subtitle')
  };

  const steps = {
    step_1_title: t('svg.steps.step_1_title'),
    step_1_subtitle: t('svg.steps.step_1_subtitle'),
    step_2_title: t('svg.steps.step_2_title'),
    step_2_subtitle: t('svg.steps.step_2_subtitle'),
    step_3_title: t('svg.steps.step_3_title'),
    step_3_subtitle: t('svg.steps.step_3_subtitle'),
    step_4_title: t('svg.steps.step_4_title'),
    step_4_subtitle: t('svg.steps.step_4_subtitle'),
    step_5_title: t('svg.steps.step_5_title'),
    step_5_subtitle: t('svg.steps.step_5_subtitle'),
    step_6_title: t('svg.steps.step_6_title'),
    step_6_subtitle: t('svg.steps.step_6_subtitle')
  };

  const legend = {
    investment_flow: t('svg.legend.investment_flow'),
    profit_distribution: t('svg.legend.profit_distribution')
  };


  return (
    <section className="relative w-full py-12 md:py-20 overflow-hidden bg-[#0a0f1a]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase text-amber-400 border border-amber-400/30 rounded-full">
            {headerBadge}
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            {headerTitle1}<span className="text-amber-400">{headerTitle2}</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            {headerDescription}
          </p>
        </motion.div>

        {/* Flow Diagram - Pure SVG */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-6xl mx-auto"
        >
          <svg viewBox="0 0 1000 850" className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>

              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <marker id="arrowGold" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                <path d="M2,2 L10,6 L2,10 L4,6 Z" fill="#f59e0b" />
              </marker>
              <marker id="arrowGreen" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                <path d="M2,2 L10,6 L2,10 L4,6 Z" fill="#22c55e" />
              </marker>
            </defs>

            {/* ============ ARROWS WITH LABELS - Repositioned ============ */}

            {/* Arrow 1: ADMINISTRADOR -> ACTION (Buscar financiamiento) */}
            <g>
              <path
                d="M 780 580 Q 680 480, 580 430"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowGold)"
                filter="url(#glow)"
                strokeOpacity="0.9"
              >
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0" dur="2s" repeatCount="indefinite" />
              </path>
              <rect
                x="700"
                y="440"
                width="170"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <text x="785" y="462" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">
                {steps.step_1_title}
              </text>
              <text x="785" y="480" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_1_subtitle}
              </text>
            </g>

            {/* Arrow 2: ACTION -> PROYECTO (Aprueba) */}
            <g>
              <path
                d="M 500 300 Q 500 220, 500 160"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowGold)"
                filter="url(#glow)"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0,500;500,0"
                  dur="2s"
                  begin="0.3s"
                  repeatCount="indefinite"
                />
              </path>
              <rect
                x="310"
                y="200"
                width="145"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <text x="382" y="222" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">
                {steps.step_2_title}
              </text>
              <text x="382" y="240" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_2_subtitle}
              </text>
            </g>

            {/* Arrow 3: INVERSOR -> ACTION (Compra tokens PT) */}
            <g>
              <path
                d="M 220 580 Q 320 480, 420 430"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowGold)"
                filter="url(#glow)"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0,1000;1000,0"
                  dur="2s"
                  begin="0.6s"
                  repeatCount="indefinite"
                />
              </path>
              <rect
                x="130"
                y="440"
                width="160"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <text x="210" y="462" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">
                {steps.step_3_title}
              </text>
              <text x="210" y="480" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_3_subtitle}
              </text>
            </g>

            {/* Arrow 4: PROYECTO -> ADMINISTRADOR (Retira financiamiento) */}
            <g>
              <path
                d="M 600 90 Q 780 120, 850 550"
                stroke="#f59e0b"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrowGold)"
                filter="url(#glow)"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0,1500;1500,0"
                  dur="3s"
                  begin="0.9s"
                  repeatCount="indefinite"
                />
              </path>
              <rect
                x="770"
                y="200"
                width="180"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <text x="860" y="222" textAnchor="middle" fill="#fbbf24" fontSize="13" fontWeight="700">
                {steps.step_4_title}
              </text>
              <text x="860" y="240" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_4_subtitle}
              </text>
            </g>

            {/* Arrow 5: ADMINISTRADOR -> ACTION (Deposita ganancias) - REUBICADO */}
            <g>
              <path
                d="M 800 700 Q 650 780, 500 550"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeDasharray="8 5"
                fill="none"
                markerEnd="url(#arrowGreen)"
                filter="url(#glow)"
              >
                <animate attributeName="stroke-dashoffset" values="100;0" dur="1.5s" repeatCount="indefinite" />
              </path>
              <rect
                x="570"
                y="720"
                width="160"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#22c55e"
                strokeWidth="1.5"
              />
              <text x="650" y="742" textAnchor="middle" fill="#4ade80" fontSize="13" fontWeight="700">
                {steps.step_5_title}
              </text>
              <text x="650" y="760" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_5_subtitle}
              </text>
            </g>

            {/* Arrow 6: ACTION -> INVERSOR (Distribuye ganancias) - REUBICADO */}
            <g>
              <path
                d="M 500 550 Q 350 780, 200 700"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeDasharray="8 5"
                fill="none"
                markerEnd="url(#arrowGreen)"
                filter="url(#glow)"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="100;0"
                  dur="1.5s"
                  begin="0.5s"
                  repeatCount="indefinite"
                />
              </path>
              <rect
                x="270"
                y="720"
                width="175"
                height="52"
                rx="6"
                fill="#0a0f1a"
                fillOpacity="0.95"
                stroke="#22c55e"
                strokeWidth="1.5"
              />
              <text x="357" y="742" textAnchor="middle" fill="#4ade80" fontSize="13" fontWeight="700">
                {steps.step_6_title}
              </text>
              <text x="357" y="760" textAnchor="middle" fill="#94a3b8" fontSize="11">
                {steps.step_6_subtitle}
              </text>
            </g>

            {/* ============ ENTITIES - NO CIRCLES ============ */}

            {/* PROYECTO (top center) - Building illustration */}
            <g transform="translate(500, 85)">
              <g transform="translate(-60, -60) scale(2.2)" filter="url(#glowStrong)">
                <rect x="12" y="25" width="44" height="38" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <path d="M6 25 L34 5 L62 25" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
                <rect x="18" y="32" width="9" height="9" fill="#f59e0b" opacity="0.5" />
                <rect x="41" y="32" width="9" height="9" fill="#f59e0b" opacity="0.5" />
                <rect x="18" y="48" width="9" height="9" fill="#f59e0b" opacity="0.5" />
                <rect x="41" y="48" width="9" height="9" fill="#f59e0b" opacity="0.5" />
                <rect x="29" y="50" width="10" height="13" fill="#f59e0b" opacity="0.7" />
              </g>
              <text x="0" y="95" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="700" letterSpacing="3">
                {entities.project_title}
              </text>
              <text x="0" y="115" textAnchor="middle" fill="#64748b" fontSize="12">
                {entities.project_subtitle}
              </text>
            </g>

            {/* ACTION (center) - Bank illustration - NO GLOW CIRCLE ABOVE */}
            <g transform="translate(500, 400)">
              <g transform="translate(-85, -80) scale(2.5)" filter="url(#glowStrong)">
                <path d="M5 24 L35 5 L65 24" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
                <line x1="5" y1="24" x2="65" y2="24" stroke="#f59e0b" strokeWidth="2.5" />
                <rect x="12" y="26" width="7" height="28" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <rect x="27" y="26" width="7" height="28" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <rect x="42" y="26" width="7" height="28" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <rect x="57" y="26" width="7" height="28" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <rect x="5" y="54" width="60" height="7" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <circle cx="35" cy="15" r="5" fill="#f59e0b" opacity="0.7">
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                </circle>
              </g>
              <text x="0" y="120" textAnchor="middle" fill="#fbbf24" fontSize="36" fontWeight="800" letterSpacing="6">
                {entities.action_title}
              </text>
              <text x="0" y="145" textAnchor="middle" fill="#64748b" fontSize="13">
                {entities.action_subtitle}
              </text>
            </g>

            {/* INVERSOR (bottom left) - Person with coin */}
            <g transform="translate(140, 680)">
              <g transform="translate(-55, -80) scale(2)" filter="url(#glowStrong)">
                <circle cx="30" cy="15" r="13" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
                <path d="M30 28 L30 52" stroke="#60a5fa" strokeWidth="2.5" />
                <path d="M30 38 L14 52" stroke="#60a5fa" strokeWidth="2.5" />
                <path d="M30 38 L50 32" stroke="#60a5fa" strokeWidth="2.5" />
                <path d="M30 52 L16 72" stroke="#60a5fa" strokeWidth="2.5" />
                <path d="M30 52 L44 72" stroke="#60a5fa" strokeWidth="2.5" />
                <circle cx="56" cy="28" r="12" fill="none" stroke="#fbbf24" strokeWidth="2">
                  <animate attributeName="stroke-opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="56" y="34" textAnchor="middle" fill="#fbbf24" fontSize="14" fontWeight="bold">
                  $
                </text>
              </g>
              <text x="0" y="75" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="700" letterSpacing="3">
                {entities.investor_title}
              </text>
              <text x="0" y="95" textAnchor="middle" fill="#64748b" fontSize="12">
                {entities.investor_subtitle}
              </text>
            </g>

            {/* ADMINISTRADOR (bottom right) - Executive */}
            <g transform="translate(860, 680)">
              <g transform="translate(-55, -80) scale(2)" filter="url(#glowStrong)">
                <circle cx="30" cy="12" r="13" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <path d="M30 25 L25 38 L30 58 L35 38 Z" fill="#f59e0b" opacity="0.6" />
                <path d="M10 32 L30 25 L50 32 L50 68 L10 68 Z" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <path d="M18 32 L30 46" stroke="#f59e0b" strokeWidth="1.5" />
                <path d="M42 32 L30 46" stroke="#f59e0b" strokeWidth="1.5" />
                <rect x="54" y="52" width="20" height="16" rx="2" fill="none" stroke="#f59e0b" strokeWidth="2">
                  <animate attributeName="stroke-opacity" values="0.6;1;0.6" dur="2.5s" repeatCount="indefinite" />
                </rect>
                <path d="M58 52 L58 47 L70 47 L70 52" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              </g>
              <text x="0" y="75" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="700" letterSpacing="2">
                {entities.manager_title}
              </text>
              <text x="0" y="95" textAnchor="middle" fill="#64748b" fontSize="12">
                {entities.manager_subtitle}
              </text>
            </g>

            {/* Legend */}
            <g transform="translate(500, 830)">
              <line x1="-150" y1="0" x2="-110" y2="0" stroke="#f59e0b" strokeWidth="3" />
              <text x="-100" y="5" fill="#94a3b8" fontSize="12">
                {legend.investment_flow}
              </text>
              <line x1="50" y1="0" x2="90" y2="0" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="8 5" />
              <text x="100" y="5" fill="#94a3b8" fontSize="12">
                {legend.profit_distribution}
              </text>
            </g>
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
