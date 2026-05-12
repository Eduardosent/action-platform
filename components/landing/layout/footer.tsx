'use client'

import { useTranslations } from "next-intl"
import { FaTelegram, FaLinkedin } from 'react-icons/fa6'; 

export function Footer() {
    const t = useTranslations("Landing.Footer")
    
    // Social media links configuration
    const socialLinks = [
        { title: 'Telegram', Icon: FaTelegram, href: 'https://t.me/ActionProtocolX' }, 
        { title: 'LinkedIn', Icon: FaLinkedin, href: 'https://www.linkedin.com/company/action-protocol/' },
    ];

    return (
        <footer className="bg-slate-900 border-t border-white/10 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="gap-8 text-left flex justify-between">
                    
                    {/* Column 1: Logo and Slogan */}
                    <div className="col-span-2 lg:col-span-1 space-y-3">
                        <div className="w-10 h-10">
                            <img 
                                src="/act-logo.png" 
                                alt="Action Logo" 
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <p className="text-sm font-semibold text-white">ACTION</p>
                        <p className="text-xs text-slate-400">
                           {t('slogan_democratize')}
                        </p>
                    </div>

                    {/* Column 2: Social Media and Community */}
                    <div className="col-span-2 md:col-span-1">
                        <h3 className="text-sm font-semibold text-white mb-4">
                            {t('header_community')}
                        </h3>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <a 
                                    key={social.title}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={social.title}
                                    className="text-slate-400 hover:text-amber-400 transition-colors"
                                >
                                    <social.Icon className="w-6 h-6" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="mt-12 border-t border-white/5 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-slate-500 text-xs md:text-sm mb-4 md:mb-0">
                            &copy; {new Date().getFullYear()} ACTION. {t("all_rights_reserved")}.
                        </p>
                        <p className="text-slate-600 text-xs">
                           {t("tokenization_disclaimer")}
                        </p>
                    </div>
                </div>
                
            </div>
        </footer>
    )
}