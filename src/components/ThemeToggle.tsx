import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import type { ThemePreference } from '../utils/theme.ts';

interface ThemeToggleProps {
  preference: ThemePreference;
  onChange: (next: ThemePreference) => void;
  variant?: 'floating' | 'drawer';
}

const OPTIONS: Array<{
  value: ThemePreference;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: 'system', label: 'Auto', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
];

export function ThemeToggle({
  preference,
  onChange,
  variant = 'floating',
}: ThemeToggleProps) {
  const layoutGroupId = variant === 'floating' ? 'floating-theme-pill' : 'drawer-theme-pill';

  if (variant === 'drawer') {
    return (
      <div
        role="radiogroup"
        aria-label="Color theme"
        className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#EAF2EE] dark:bg-[#121516] border border-[#D4E4DC] dark:border-[#2B3235]"
      >
        {OPTIONS.map(({ value, label, Icon }) => {
          const isActive = preference === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(value)}
              className={`relative py-2 px-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3559] dark:focus-visible:ring-[#45B665] ${
                isActive
                  ? 'text-[#0C3559] dark:text-[#F2F5F4]'
                  : 'text-[#526A62] dark:text-[#8C9796] hover:text-[#0C3559] dark:hover:text-[#F2F5F4]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutGroupId}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-white dark:bg-[#23292C] shadow-xs border border-[#D4E4DC] dark:border-[#343D41]"
                  aria-hidden="true"
                />
              )}
              <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="hidden md:inline-flex items-center gap-1 p-1.5 rounded-full bubble-nav fixed bottom-5 right-5 z-40"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const isActive = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(value)}
            className={`relative px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C3559] dark:focus-visible:ring-[#45B665] ${
              isActive
                ? 'text-white dark:text-[#121516]'
                : 'text-[#46635A] dark:text-[#9AA5A4] hover:text-[#0C3559] dark:hover:text-[#F2F5F4]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full bg-[#0C3559] dark:bg-[#F2F5F4]"
                aria-hidden="true"
              />
            )}
            <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
