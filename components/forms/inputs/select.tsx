import { ChevronDown } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

interface SelectProps {
    label: string;
    options: any[];
    value?: any;
    onChange: (value: any) => void;
    placeholder?: string;
    icon?: React.ReactNode;
    renderTrigger?: (selected: any) => React.ReactNode;
    renderItem: (option: any, isSelected: boolean) => React.ReactNode;
    error?: string;
    // Props for search
    onSearch?: (query: string) => void;
    isSearching?: boolean;
}

export const Select = React.forwardRef<HTMLDivElement, SelectProps>(({ 
    label, options, value, onChange, placeholder, icon, renderTrigger, renderItem, error,
    onSearch, isSearching // Si estas no vienen, el select es normal
}, ref) => {
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const [localSearch, setLocalSearch] = useState("")

    React.useImperativeHandle(ref, () => containerRef.current!)

    const selectedOption = options?.find(opt => opt.value === value || opt.public_key === value)

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false)
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    return (
        <div className={`flex flex-col gap-2 w-full relative ${isOpen ? 'z-[100]' : 'z-10'}`} ref={containerRef}>
            <label className="text-[10px] font-black text-text-secondary uppercase tracking-[0.15em] ml-1 flex items-center gap-2">
                {icon && <span className="text-amber-500">{icon}</span>}
                {label}
            </label>
            
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full min-h-[58px] px-5 py-4 rounded-2xl text-sm flex items-center justify-between border bg-surface transition-all ${
                    error ? "border-rose-500" : (isOpen ? "border-amber-500 ring-2 ring-amber-500/10" : "border-border")
                }`}
            >
                <div className="flex-1 min-w-0 text-left">
                    {renderTrigger ? renderTrigger(selectedOption) : (
                        <span className={`truncate ${selectedOption ? "font-bold text-foreground" : "text-text-secondary/40"}`}>
                            {selectedOption ? (selectedOption.label || selectedOption.symbol) : placeholder}
                        </span>
                    )}
                </div>
                <ChevronDown className={`size-4 shrink-0 ml-2 ${isOpen ? 'rotate-180 text-amber-500' : 'text-text-secondary'}`} />
            </button>

            {isOpen && (
                <div className="absolute top-[calc(100%+8px)] left-0 w-full z-[200] bg-white">
                    <div className="border border-border rounded-2xl shadow-xl overflow-hidden w-full">
                        
                        {/* BUSCADOR: Solo aparece si pasas onSearch */}
                        {onSearch && (
                            <div className="p-2 border-b border-border/10">
                                <input 
                                    autoFocus
                                    className="w-full border border-border/20 rounded-xl px-4 py-2 text-xs text-foreground focus:outline-none focus:border-amber-500/50"
                                    placeholder="Type to search..."
                                    value={localSearch}
                                    onChange={(e) => {
                                        setLocalSearch(e.target.value);
                                        onSearch(e.target.value);
                                    }}
                                />
                            </div>
                        )}

                        <div className="max-h-[280px] overflow-y-auto custom-scrollbar">
                            {isSearching ? (
                                <div className="p-6 text-center text-[10px] font-bold text-amber-500 uppercase animate-pulse">
                                    Fetching data...
                                </div>
                            ) : options?.length > 0 ? (
                                options.map((option) => {
                                    const val = option.value || option.public_key
                                    const isSelected = value === val
                                    return (
                                        <div
                                            key={val}
                                            onClick={() => { 
                                                onChange(val); 
                                                setIsOpen(false); 
                                                setLocalSearch("");
                                            }}
                                            className={`px-5 py-2.5 cursor-pointer border-b border-border/10 last:border-0 flex items-center justify-between transition-colors bg-white`}
                                        >
                                            <div className="flex-1 min-w-0">
                                                {renderItem(option, isSelected)}
                                            </div>
                                            {isSelected && <div className="size-1.5 rounded-full bg-amber-500 shrink-0 ml-3" />}
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="p-6 text-center text-[10px] font-bold text-text-secondary uppercase">
                                    No results found
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            {error && <span className="text-[10px] font-bold text-rose-500 uppercase ml-1 mt-1">{error}</span>}
        </div>
    )
})