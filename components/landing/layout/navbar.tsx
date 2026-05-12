'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link' 
import { useTranslations } from 'next-intl'
import { LanguageSelector } from '@/components/landing/ui'
import { useRouter } from 'next/navigation'

// Navigation anchors for the landing page
const NAV_LINKS = [
    { href: '#action', label: 'Action' },
    { href: '#token', label: 'Token' },
    { href: '#roadmap', label: 'Roadmap' },
]

/**
 * Handles smooth scrolling for anchor links
 * @param e - React synthetic event
 * @param closeMenu - Optional callback to close mobile menu after selection
 */
const handleSmoothScroll = (
    e: any, 
    closeMenu?: () => void 
) => {
    e.preventDefault()
    const targetId = e.currentTarget.getAttribute('href')
    const targetElement = document.querySelector(targetId)

    if (targetElement) {
        window.scroll({
            top: targetElement.offsetTop, 
            behavior: 'smooth'
        })
    }
    
    if (closeMenu) {
        closeMenu();
    }
}


export function Navbar() {
    const t = useTranslations('Landing.Navbar')
    const router = useRouter();

    const [isVisible, setIsVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    const [isMenuOpen, setIsMenuOpen] = useState(false) 

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
    const closeMenu = () => setIsMenuOpen(false) 

    // Logic to hide/show navbar based on scroll direction (auto-hide on scroll down)
    useEffect(() => {
        const controlNavbar = () => {
            const currentScrollY = window.scrollY
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setIsVisible(false)
                if (isMenuOpen) closeMenu(); 
            } else {
                setIsVisible(true)
            }
            setLastScrollY(currentScrollY)
        }
        window.addEventListener('scroll', controlNavbar)
        return () => window.removeEventListener('scroll', controlNavbar)
    }, [lastScrollY, isMenuOpen])


    return (
        <nav
            className={`
                fixed top-0 w-full z-50 
                border-b border-white/5 bg-[#020617]/80 backdrop-blur-md
                transition-transform duration-300 ease-in-out
                ${isVisible ? 'translate-y-0' : '-translate-y-full'}
            `}
        >
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between"> 

                {/* LEFT GROUP: LOGO + PROJECT NAME */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 transition-all duration-300 group-hover:scale-110">
                        <Image 
                            src="/act-logo.png" 
                            alt="Action Protocol Logo" 
                            width={40} 
                            height={40}
                            className="object-contain transition-all duration-500 group-hover:brightness-125 group-hover:contrast-110"
                            loading='lazy'
                        />
                        {/* Glow and border effects on hover */}
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 to-yellow-500/20 blur-xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 scale-150 group-hover:scale-125" />
                        <div className="absolute inset-0 rounded-full border border-amber-400/0 group-hover:border-amber-400/30 transition-all duration-500" />
                    </div>
                    
                    <div className="flex items-center tracking-tighter text-xl">
                        <span className="font-light text-slate-400 group-hover:text-slate-200 transition-colors duration-300">
                            {t('project_name')}
                        </span>
                        <span className="text-emerald-400 font-bold group-hover:text-amber-400 transition-colors duration-300">.</span>
                    </div>
                </Link>

                {/* CENTRAL GROUP: NAVIGATION LINKS AND ACCESS BUTTON (DESKTOP) */}
                <div className="hidden lg:flex items-center justify-center space-x-8 flex-grow">
                    
                    {/* Scroll Links */}
                    <div className="flex space-x-6">
                        {NAV_LINKS.map((item) => (
                            <a 
                                key={item.href} 
                                href={item.href} 
                                // Desktop: Passing only the event
                                onClick={(e) => handleSmoothScroll(e)}
                                className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors duration-300 tracking-wider uppercase"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Access/Login Button */}
                    <Link href="/login">
                    <button className="
                        cursor-pointer
                        bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 
                        px-7 py-2 rounded-full text-sm font-bold tracking-wider
                        shadow-[0_0_15px_rgba(251,191,36,0.6)] 
                        transition-all duration-300 ease-out 
                        hover:shadow-[0_0_15px_rgba(251,191,36,0.9)]
                        active:scale-[0.98]
                    ">
                        Login
                    </button>
                    </Link>
                </div>


                {/* RIGHT GROUP: STATUS BADGE + LANGUAGE SELECTOR + HAMBURGER (MOBILE) */}
                <div className="flex items-center gap-4 ml-auto lg:ml-0"> 
                    
                    {/* STATUS BADGE: Hidden on very small mobile screens */}
                    <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
                        {t('badge')}
                    </div>

                    {/* DROPDOWN LANGUAGE SELECTOR */}
                    <LanguageSelector />
                    
                    {/* MOBILE MENU TOGGLE (Only visible on small screens) */}
                    <button 
                        onClick={toggleMenu}
                        className="lg:hidden text-white w-8 h-8 flex items-center justify-center focus:outline-none"
                    >
                        {isMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        )}
                    </button>

                </div>

            </div>

            {/* COLLAPSIBLE MOBILE MENU */}
            <div className={`
                lg:hidden absolute top-16 left-0 w-full bg-[#020617] border-b border-white/5 
                transition-all duration-300 ease-in-out
                ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
            `}>
                <div className="flex flex-col items-center py-6 space-y-4">
                    
                    {/* Mobile Menu Scroll Links */}
                    {NAV_LINKS.map((item) => (
                        <a 
                            key={item.href} 
                            href={item.href} 
                            // Mobile: Passing event and closeMenu function
                            onClick={(e) => handleSmoothScroll(e, closeMenu)}
                            className="text-lg font-medium text-slate-300 hover:text-amber-400 transition-colors duration-300 w-full text-center py-2"
                        >
                            {item.label}
                        </a>
                    ))}

                    {/* Mobile Access/Login Button */}
                    <Link href={'/login'} className="relative z-[60]">
                    <button
                     onClick={()=>router.push('/login')}
                     className="
                        bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-900 
                        px-10 py-3 rounded-full text-base font-bold tracking-wider mt-4 w-3/4
                        shadow-[0_0_15px_rgba(251,191,36,0.6)] 
                        transition-all duration-300 ease-out 
                        hover:shadow-[0_0_15px_rgba(251,191,36,0.9)]
                        active:scale-[0.98]
                    ">
                        Login
                    </button>
                    </Link>
                    
                </div>
            </div>

        </nav>
    )
}