'use client'
import { Loader2, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { CurrencyInput } from '@/components/forms/inputs'

interface UpdateFormProps {
  email: string
  buyAmount: string
  setBuyAmount: (amount: string) => void
  loading: boolean
  status: 'success' | 'error' | 'limit' | null
  currentAmount: string
  onSubmit: (e: React.FormEvent) => void
  onReset: () => void
  ACT_PRICE: number
  MAX_INVESTMENT: number
  MIN_INVESTMENT: number
}

export function UpdateForm({
  email,
  buyAmount,
  setBuyAmount,
  loading,
  status,
  currentAmount,
  onSubmit,
  onReset,
  ACT_PRICE,
  MAX_INVESTMENT,
  MIN_INVESTMENT
}: UpdateFormProps) {
  const t = useTranslations('Landing.Form')

  return (
    <div className="bg-[#0f172a]/80 backdrop-blur-md border border-amber-500/20 p-8 rounded-2xl shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] relative z-10">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle className="text-emerald-400" size={18} />
          </div>
          <h3 className="text-lg font-bold text-white">
            {t('already_registered_title')}
          </h3>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">
          {t('already_registered_msg')}
        </p>
      </div>

      <div className="bg-[#020617]/50 rounded-xl p-4 mb-6 border border-white/5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-slate-500 uppercase tracking-wider">
            {t('registered_email')}
          </span>
          <span className="text-sm text-white font-medium">{email}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-500 uppercase tracking-wider">
            {t('current_interest')}
          </span>
          <span className="text-sm text-amber-400 font-bold">
            ${parseFloat(currentAmount)} USD
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <CurrencyInput
          value={buyAmount}
          onChange={(value, numericValue) => setBuyAmount(value)}
          label={t('amount_label')}
          placeholder={currentAmount}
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
            <><RefreshCw className="w-5 h-5" /> {t('update_button')}</>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="w-full text-slate-500 hover:text-slate-400 text-xs font-medium transition-colors"
        >
          {t('use_different_email')}
        </button>
      </form>
    </div>
  )
}