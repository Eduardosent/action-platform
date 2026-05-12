'use client'
import React from 'react'

interface BaseInputProps {
  value: string
  onChange: (value: string, name?: string) => void
  name?: string
  id?: string
  label?: string
  placeholder?: string
  type?: 'text' | 'email' | 'password' | 'tel'
  disabled?: boolean
  required?: boolean
  error?: boolean
  errorMessage?: string
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  className?: string
  inputClassName?: string
}

export function BaseInput({
  value,
  onChange,
  name,
  id,
  label,
  placeholder,
  type = 'text',
  disabled = false,
  required = false,
  error = false,
  errorMessage,
  onFocus,
  onBlur,
  className = '',
  inputClassName = ''
}: BaseInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value, name)
  }

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">
          {label}
        </label>
      )}
      
      <div className="group/input relative">
        <input
          type={type}
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={onFocus}
          onBlur={onBlur}
          disabled={disabled}
          required={required}
          className={`w-full px-4 py-3.5 bg-[#020617]/50 rounded-xl border transition-all text-white placeholder:text-slate-600 outline-none ${
            error 
              ? 'border-red-500/50 focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50' 
              : 'border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50'
          } ${inputClassName}`}
        />
      </div>

      {error && errorMessage && (
        <p className="text-red-400 text-xs ml-1">{errorMessage}</p>
      )}
    </div>
  )
}