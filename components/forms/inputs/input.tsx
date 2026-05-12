import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    isHighlighted?: boolean;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ label, isHighlighted, error, ...props }, ref) => (
    <div className="flex flex-col gap-2 w-full">
        <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.15em] ml-1">
            {label}
        </label>
        <input 
            {...props}
            ref={ref}
            className={`w-full px-5 py-4 rounded-2xl text-sm focus:outline-none transition-all placeholder:text-text-secondary/30 disabled:cursor-not-allowed bg-surface border ${
                error 
                    ? "border-rose-500 focus:ring-rose-500/10" 
                    : (isHighlighted 
                        ? "bg-amber-500/5 border-2 border-amber-500/50 text-amber-500 font-bold" 
                        : "border-border text-foreground focus:ring-2 focus:ring-amber-500/10")
            }`}
        />
        {error && (
            <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider ml-1">
                {error}
            </span>
        )}
    </div>
))
Input.displayName = 'Input'