'use client'

import { useRouter } from 'next/navigation'
import React from 'react'

interface SmartBackProps {
    children: React.ReactNode
    fallback?: string
    className?: string
}

export const SmartBack = ({ 
    children, 
    fallback = '/portfolio', 
    className = "" 
}: SmartBackProps) => {
    const router = useRouter()

    const handleBack = (e: React.MouseEvent) => {
        e.stopPropagation()

        if (typeof window !== 'undefined' && window.history.length > 1) {
            router.back()
        } else {
            router.push(fallback)
        }
    }

    return (
        <div 
            onClick={handleBack}
            className={`inline-flex items-center cursor-pointer w-fit h-fit ${className}`}
            style={{ 
                display: 'inline-flex',
                maxWidth: 'max-content'
            }}
        >
            {children}
        </div>
    )
}