import React, { InputHTMLAttributes, useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

interface InputLoginProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const InputLogin: React.FC<InputLoginProps> = ({ 
  label, 
  error, 
  icon, 
  type = 'text',
  className = '',
  ...props 
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="w-full space-y-1.5">
      <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1">
        {label}
      </label>
      <div className="relative group">
        {/* Icon positioned absolute left */}
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-brand-400 transition-colors">
            {icon}
          </div>
        )}

        <input
          type={inputType}
          className={`
            w-full bg-zinc-900/50 backdrop-blur-sm
            border border-zinc-800 rounded-xl
            py-3 ${icon ? 'pl-10' : 'pl-4'} ${isPassword ? 'pr-12' : 'pr-4'}
            text-zinc-100 placeholder:text-zinc-600
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500/50
            hover:border-zinc-700
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : ''}
            ${className}
          `}
          {...props}
        />

        {/* Password Toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 focus:outline-none p-1 rounded-md transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-1.5 text-red-400 text-xs ml-1 animate-in slide-in-from-top-1 fade-in duration-200">
          <AlertCircle size={12} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};