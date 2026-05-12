'use client'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { FaFacebook, FaXTwitter, FaTelegram, FaLinkedin } from 'react-icons/fa6';

interface SuccessViewProps {
  isUpdate: boolean
  isCreate: boolean
  registeredEmail: string
  buyAmount: string
  currentAmount: string
  ACT_PRICE: number
  onBack: () => void
}

export function SuccessView({ 
  isUpdate, 
  isCreate, 
  registeredEmail, 
  buyAmount, 
  currentAmount, 
  ACT_PRICE, 
  onBack 
}: SuccessViewProps) {
  const t = useTranslations('Landing.Form')

  const socialLinks = [
    { name: 'Telegram', Icon: FaTelegram, href: 'https://t.me/ActionProtocolX' }, 
    { name: 'LinkedIn', Icon: FaLinkedin, href: 'https://www.linkedin.com/company/action-protocol/' },
  ];

  return (
    <div className="bg-[#0f172a]/90 backdrop-blur-xl border border-emerald-500/20 p-8 rounded-2xl shadow-2xl h-full min-h-[400px] flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-emerald-500/5 blur-xl"></div>
      
      <div className="relative w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 ring-1 ring-emerald-500/30">
        <CheckCircle className="w-8 h-8 text-emerald-400" />
      </div>
      
      <h3 className="relative text-xl font-bold text-white mb-2">
        {isUpdate ? t('update_title') : t('success_title')}
      </h3>
      
      <p className="relative text-slate-400 text-sm mb-4 max-w-xs mx-auto">
        {isUpdate ? `${t('update_msg')} ` : `${t('success_msg')} `}
        <b className="text-emerald-400">{registeredEmail}</b>
      </p>

      {isUpdate && buyAmount && (
        <div className="relative bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 mb-4 w-full max-w-xs">
          <p className="text-emerald-400 text-sm font-semibold">
            {t('new_amount')}: 
            <span className="text-amber-400 ml-1">
              ${parseFloat(buyAmount)} USD
            </span>
          </p>
          <p className="text-emerald-300 text-xs mt-1">
            {t('equivalent_to')}: {((parseFloat(buyAmount)) / ACT_PRICE)} ACT
          </p>
        </div>
      )}
      
      <button
        onClick={onBack}
        className="relative text-amber-400 hover:text-amber-300 text-sm font-semibold transition-colors flex items-center gap-2"
      >
        <ArrowRight className="w-4 h-4 rotate-180" />
        {t('back')}
      </button>

      <p className='text-amber-400 text-[13px] pb-2 pt-5'>{t('follow_us_prompt')}</p>
      <div className="relative flex items-center justify-center gap-4">
        {socialLinks.map(({ name, Icon, href }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={t('follow_us_on', { name })}
            // 🚨 CLASES MODIFICADAS AQUÍ 🚨
            className="text-amber-400 hover:text-amber-300 transition-transform duration-200 ease-in-out hover:scale-110"
            // 🚨 FIN CLASES MODIFICADAS 🚨
          >
            {/* El icono permanece con w-5 h-5 */}
            <Icon className="w-5 h-5" /> 
          </a>
        ))}
      </div>
    </div>
  )
}