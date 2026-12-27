import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface ThemedSelectOption {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
}

interface ThemedSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: ThemedSelectOption[];
  ariaLabel?: string;
  leadingIcon?: React.ReactNode;
  size?: 'sm' | 'md';
  alignMenu?: 'left' | 'right';
  menuMinWidthClass?: string;
  buttonClassName?: string;
}

export const ThemedSelect: React.FC<ThemedSelectProps> = ({
  id,
  value,
  onChange,
  options,
  ariaLabel,
  leadingIcon,
  size = 'md',
  alignMenu = 'left',
  menuMinWidthClass = 'min-w-full',
  buttonClassName = '',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const listboxId = `${id || generatedId}-listbox`;

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const isCompact = size === 'sm';

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 text-left transition-all duration-200 ${
          isCompact
            ? 'px-3 py-1.5 rounded-full text-xs font-semibold bg-[#181818] border border-white/15 hover:border-[#d30707]/60 text-white'
            : 'px-3.5 py-2.5 rounded-xl text-sm font-medium bg-[#181818] border border-white/15 hover:border-[#d30707]/60 text-white'
        } ${
          open ? 'border-[#d30707] ring-2 ring-[#d30707]/25' : ''
        } ${buttonClassName}`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {leadingIcon && <span className="shrink-0 text-[#ff4a4a]">{leadingIcon}</span>}
          <span className="truncate">{selectedOption?.label}</span>
          {selectedOption?.badge && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff6b6b] shrink-0">
              {selectedOption.badge}
            </span>
          )}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#b0b0b0] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#ff4a4a]' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute z-50 mt-2 ${menuMinWidthClass} max-h-72 overflow-y-auto rounded-xl bg-[#161616] border border-[#d30707]/40 shadow-[0_18px_40px_rgba(0,0,0,0.75)] py-1.5 animate-fadeIn ${
            alignMenu === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[#d30707]/20 text-white font-bold'
                      : 'text-[#d4d4d4] hover:bg-white/8 hover:text-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm truncate flex items-center gap-2">
                      <span className="truncate">{opt.label}</span>
                      {opt.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff6b6b] shrink-0">
                          {opt.badge}
                        </span>
                      )}
                    </div>
                    {opt.sublabel && (
                      <div className="text-[11px] text-[#999999] truncate">{opt.sublabel}</div>
                    )}
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#ff4a4a] shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
