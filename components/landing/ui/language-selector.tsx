'use client'

import { useState, useRef, useEffect } from 'react'
import { getCookie, setCookie } from 'cookies-next'
import { useRouter } from 'next/navigation'
import { ChevronDown, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { LANGUAGES, LanguageCode } from '@/constants/languages'

export function LanguageSelector() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [currentLang, setCurrentLang] = useState<LanguageCode>('es')
  const dropdownRef = useRef<HTMLDivElement>(null)

  // 1. Cargar idioma actual al montar
  useEffect(() => {
    const saved = getCookie('NEXT_LOCALE') as LanguageCode
    if (saved && LANGUAGES.some(l => l.code === saved)) {
      setCurrentLang(saved)
    }
  }, [])

  // 2. Cerrar si hacen click fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (code: LanguageCode) => {
    setCookie('NEXT_LOCALE', code, { maxAge: 60 * 60 * 24 * 365 }) // 1 año
    setCurrentLang(code)
    setIsOpen(false)
    router.refresh()
  }

  // Buscar el objeto del idioma actual para mostrar su bandera en el botón
  const activeLang = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0]

  return (
    <div className="relative" ref={dropdownRef}>
      
      {/* BOTÓN TRIGGER */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-200
          ${isOpen 
            ? 'bg-white/10 border-white/20 text-white' 
            : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }
        `}
      >
        <span className="text-base leading-none">{activeLang.flag}</span>
        <span className="text-xs font-bold uppercase tracking-wider">{activeLang.code}</span>
        <ChevronDown 
          size={12} 
          className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>

      {/* DROPDOWN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-48 bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
          >
            <div className="max-h-64 overflow-y-auto py-1 custom-scrollbar">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleSelect(lang.code)}
                  className={`
                    w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors
                    ${currentLang === lang.code 
                      ? 'bg-blue-600/10 text-blue-400' 
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg leading-none">{lang.flag}</span>
                    <span className="font-medium">{lang.label}</span>
                  </div>
                  
                  {currentLang === lang.code && (
                    <Check size={14} className="text-blue-400" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}