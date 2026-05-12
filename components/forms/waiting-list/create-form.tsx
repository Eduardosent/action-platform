'use client'
import { Loader2, ArrowRight, TrendingUp, Lock, AlertCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { BaseInput, CurrencyInput } from '@/components/forms/inputs'

interface CreateFormProps {
  email: string
  setEmail: (email: string) => void
  buyAmount: string
  setBuyAmount: (amount: string) => void
  loading: boolean
  status: 'success' | 'error' | 'duplicate' | 'limit' | null
  onSubmit: (e: React.FormEvent) => void
  ACT_PRICE: number
  MAX_INVESTMENT: number
  MIN_INVESTMENT: number
}

export function CreateForm({
  email,
  setEmail,
  buyAmount,
  setBuyAmount,
  loading,
  status,
  onSubmit,
  ACT_PRICE,
  MAX_INVESTMENT,
  MIN_INVESTMENT
}: CreateFormProps) {
  const t = useTranslations('Landing.Form')

  return (
    <div className="bg-[#0f172a]/80 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] relative z-10 group hover:border-amber-500/20 transition-colors duration-500">
      <div className="mb-8">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <TrendingUp className="text-amber-400" size={18} />
          </div>
          {t('title')}
        </h3>
        <p className="text-slate-400 text-sm mt-2 leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <BaseInput
          value={email}
          onChange={setEmail}
          label={t('email_label')}
          placeholder={t('email_placeholder')}
          type="email"
          required
          error={status === 'duplicate'}
          errorMessage={status === 'duplicate' ? t('errors.duplicate') : undefined}
        />

        <CurrencyInput
          value={buyAmount}
          onChange={(value, numericValue) => setBuyAmount(value)}
          label={t('amount_label')}
          placeholder={"100.00"}
          currencySymbol="$"
          showConversion={true}
          conversionRate={ACT_PRICE}
          conversionCurrency="ACT"
          leftInfo={`1 ACT = $${ACT_PRICE} USD`}
          rightInfo={t('investment_limits')}
          error={status === 'limit'}
          errorMessage={status === 'limit' ? t('errors.limit') : undefined}
          required
        />

        {status === 'error' && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
            {t('errors.connection')}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !buyAmount || parseFloat(buyAmount) <= 0}
          className="w-full py-4 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-500 hover:to-yellow-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-900/20 transition-all transform active:scale-[0.98]"
        >
          {loading ? (
            <><Loader2 className="animate-spin w-5 h-5" /> {t('cta_loading')}</>
          ) : (
            <>{t('cta_button')} <ArrowRight className="w-5 h-5" /></>
          )}
        </button>

        <p className="text-center text-[10px] text-slate-600 flex items-center justify-center gap-1.5 pt-2">
          <Lock size={10} /> {t('security')}
        </p>
      </form>
    </div>
  )
}