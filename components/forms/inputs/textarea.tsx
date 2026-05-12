import React from "react"

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string, error?: string }>(({ label, error, ...props }, ref) => (
    <div className="flex flex-col gap-2 w-full">
        <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.15em] ml-1">
            {label}
        </label>
        <textarea 
            {...props}
            ref={ref}
            rows={6}
            className={`w-full px-5 py-4 rounded-2xl text-sm focus:outline-none transition-all resize-none placeholder:text-text-secondary/30 bg-surface border text-foreground focus:ring-2 focus:ring-amber-500/10 ${
                error ? "border-rose-500/50 bg-rose-500/5" : "border-border"
            }`}
        />
        {error && <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider ml-1">{error}</span>}
    </div>
))
Textarea.displayName = 'Textarea'