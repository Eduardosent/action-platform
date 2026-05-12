'use client'
import React, { useMemo } from 'react'

interface CurrencyInputProps {
  value: string
  onChange: (value: string, numericValue: number, name?: string) => void
  name?: string
  id?: string
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: boolean
  errorMessage?: string
  
  // Configuración de moneda
  currencySymbol?: string
  showConversion?: boolean
  conversionRate?: number
  conversionCurrency?: string
  
  // Info adicional
  leftInfo?: string | React.ReactNode
  rightInfo?: string | React.ReactNode
  
  // Validación
  onAmountChange?: (amount: number, formatted: string) => void
  decimalPlaces?: number
}

export function CurrencyInput({
  value,
  onChange,
  name,
  id,
  label,
  placeholder,
  disabled = false,
  required = false,
  error = false,
  errorMessage,
  currencySymbol = '$',
  showConversion = false,
  conversionRate = 1,
  conversionCurrency = 'ACT',
  leftInfo,
  rightInfo,
  onAmountChange,
  decimalPlaces = 2
}: CurrencyInputProps) {
  // Calcular conversión en tiempo real
  const conversionValue = useMemo(() => {
    const amount = parseFloat(value)
    if (isNaN(amount) || amount <= 0) return '0'
    return (amount / conversionRate).toLocaleString('es-ES')
  }, [value, conversionRate])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value

    // Permitir solo números y un punto decimal
    if (!/^\d*\.?\d*$/.test(newValue)) return

    // Si hay un punto, limitar decimales
    if (newValue.includes('.')) {
      const [integer, decimal] = newValue.split('.')
      if (decimal && decimal.length > decimalPlaces) {
        newValue = `${integer}.${decimal.slice(0, decimalPlaces)}`
      }
    }

    const numericValue = parseFloat(newValue) || 0
    onChange(newValue, numericValue, name)
    onAmountChange?.(numericValue, newValue)
  }

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      
      <div className="relative group/input">
        {/* Prefijo de moneda */}
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold group-focus-within/input:text-amber-400 transition-colors z-10">
          {currencySymbol}
        </span>

        <input
          type="text"
          inputMode="decimal"
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={handleChange}
          disabled={disabled}
          required={required}
          className={`w-full pl-8 pr-24 py-3.5 bg-[#020617]/50 rounded-xl border transition-all text-white placeholder:text-slate-600 outline-none ${
            error 
              ? 'border-red-500/50 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50' 
              : 'border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50'
          }`}
        />

        {/* Sufijo de conversión */}
        {showConversion && value && parseFloat(value) > 0 && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/20">
            {conversionValue} {conversionCurrency}
          </div>
        )}
      </div>

      {/* Información adicional */}
      {(leftInfo || rightInfo) && (
        <div className="flex flex-row justify-between">
          {leftInfo && (
            <p className="text-[10px] text-slate-600 ml-1 mt-1">
              {leftInfo}
            </p>
          )}
          {rightInfo && (
            <p className="text-[10px] text-slate-600 ml-1 mt-1">
              {rightInfo}
            </p>
          )}
        </div>
      )}

      {error && errorMessage && (
        <p className="text-red-400 text-xs ml-1">{errorMessage}</p>
      )}
    </div>
  )
}