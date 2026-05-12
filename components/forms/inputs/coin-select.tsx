import { Coins } from "lucide-react";
import { Select } from "./select";
import { R2_URL } from "@/config";

type Coin = {
    public_key: string;
    symbol: string;
    logo_url: string;
};

interface CoinSelectProps {
    label: string;
    options: Coin[];
    value?: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    // Props for search
    onSearch?: (query: string) => void;
    isSearching?: boolean;
}

export const CoinSelect = ({ label, options, value, onChange, onSearch, isSearching, placeholder, error }: CoinSelectProps) => {
    return (
        <Select
            onSearch={onSearch}
            isSearching={isSearching}
            label={label}
            options={options}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            error={error}
            icon={<Coins className="size-3" />}
            renderTrigger={(selected) => (
                <div className="flex items-center gap-3">
                    {selected ? (
                        <>
                            <img src={R2_URL + selected.logo_url} className="size-5 rounded-full shrink-0" alt="" />
                            <span className="font-bold truncate">{selected.symbol}</span>
                        </>
                    ) : (
                        <span className="text-text-secondary/40 font-normal">{placeholder}</span>
                    )}
                </div>
            )}
            renderItem={(option, isSelected) => (
                <div className="grid grid-cols-[24px_1fr] gap-3 items-center w-full">
                    <img src={R2_URL + option.logo_url} className="size-6 rounded-full shrink-0" alt="" />
                    <div className="flex flex-col min-w-0">
                        <span className={`text-sm font-bold truncate ${isSelected ? 'text-amber-500' : 'text-foreground'}`}>
                            {option.symbol}
                        </span>
                        <span className="text-[10px] text-text-secondary font-mono opacity-60 truncate">
                            {option.public_key}
                        </span>
                    </div>
                </div>
            )}
        />
    )
}