// DynamicTitle.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Paso 1: Definir la Interfaz para un solo Título
interface TitleItem {
  start: string;
  end: string;
}

// Paso 2: Definir la Interfaz para las Props del Componente
interface DynamicTitleProps {
  titles: TitleItem[]; // Indica que 'titles' es un array de TitleItem
}

// Configuración de la animación de transición
const titleVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.7, ease: [0.6, -0.05, 0.01, 0.9] },
}

// Paso 3: Aplicar la Interfaz de Props al componente
export function DynamicTitle({ titles }: DynamicTitleProps) {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  
  // Lógica de temporizador (rotación cada 4 segundos)
  useEffect(() => {
    const interval = setInterval(() => {
      // Avanzar al siguiente índice. Si llega al final, vuelve a 0.
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length)
    }, 4000)

    // Limpieza
    return () => clearInterval(interval)
  }, [titles])

  // Uso seguro de TypeScript: currentTitle tiene el tipo TitleItem
  const currentTitle: TitleItem = titles[currentTitleIndex]; 

  return (
    <div className="relative h-[150px] sm:h-[180px] lg:h-[200px] flex items-center">
      <AnimatePresence mode="wait">
        <motion.h1 
          key={currentTitleIndex} 
          variants={titleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white"
        >
          {currentTitle.start}<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-500">
            {currentTitle.end}
          </span>
        </motion.h1>
      </AnimatePresence>
    </div>
  )
}