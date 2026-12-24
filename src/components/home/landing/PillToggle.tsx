'use client';

import { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * The pricing section's segmented pill, shared by the currency and billing
 * period choices so the two always look and move the same.
 */
export default function PillToggle<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
}) {
  const layoutId = useId();
  return (
    <div
      role="group"
      aria-label={label}
      className="relative inline-flex items-center gap-1 rounded-full bg-black/[0.055] p-1.5 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(15,23,42,0.07),0_1px_0_rgba(255,255,255,0.9)]"
    >
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option.value)}
            className={`relative z-10 inline-flex h-8 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-5 text-[13px] font-semibold select-none transition-colors duration-200 active:scale-[0.97] ${
              isSelected ? 'text-[#111214]' : 'text-[#52525b] hover:text-[#111214]'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={`pricing-lens-${layoutId}`}
                aria-hidden="true"
                transition={{
                  layout: { type: 'spring', stiffness: 360, damping: 26, mass: 0.85 },
                }}
                className="pointer-events-none absolute inset-0 -z-10 rounded-full"
              >
                <motion.span
                  key={value}
                  initial={{ scaleX: 1.08, scaleY: 1.24, opacity: 0.72 }}
                  animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.8 }}
                  className="block h-full w-full rounded-full bg-gradient-to-b from-white/95 via-white/85 to-white/75 backdrop-blur-md backdrop-saturate-[200%] shadow-[0_8px_22px_-6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(148,163,184,0.28)]"
                />
              </motion.span>
            )}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
