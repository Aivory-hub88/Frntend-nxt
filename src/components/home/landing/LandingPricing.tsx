'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';
import s from './landing.module.css';

// Section 8 — Pricing: keeps currency toggle (IDR / USD), resolves free vs paid diagnostic,
// defines "3 uses", and provides a worked Intelligence Credits example.
export default function LandingPricing({ headingAs: Heading = 'h2', compact = false }: { headingAs?: 'h1' | 'h2'; compact?: boolean } = {}) {
  const { language } = useLanguage();
  const [currency, setCurrency] = useState<'IDR' | 'USD' | null>(null);

  useEffect(() => {
    setCurrency(language === 'id' ? 'IDR' : 'USD');
  }, [language]);

  const activeCurrency = currency || 'USD';

  return (
    <section id="pricing-section" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>Pricing</span>
          <Heading className={s.h2}>
            Transparent pricing for diagnostics
            <br />
            <span className={s.dim}>and ongoing AI operations</span>
          </Heading>

          {/* Currency toggle — GPU-composited Liquid Glass swell pill */}
          <div className="sticky top-24 z-50 flex justify-center mt-2">
            <div
              role="group"
              aria-label="Currency"
              className="relative inline-flex items-center gap-1 rounded-full bg-black/[0.055] p-1.5 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(15,23,42,0.07),0_1px_0_rgba(255,255,255,0.9)]"
            >
              {(['IDR', 'USD'] as const).map((c) => {
                const isSelected = activeCurrency === c;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setCurrency(c)}
                    className={`relative z-10 inline-flex h-8 cursor-pointer items-center justify-center rounded-full px-5 text-[13px] font-semibold select-none transition-colors duration-200 active:scale-[0.97] ${
                      isSelected ? 'text-[#111214]' : 'text-[#52525b] hover:text-[#111214]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="pricing-currency-liquid-lens"
                        aria-hidden="true"
                        transition={{
                          layout: { type: 'spring', stiffness: 360, damping: 26, mass: 0.85 },
                        }}
                        className="pointer-events-none absolute inset-0 -z-10 rounded-full"
                      >
                        <motion.span
                          key={activeCurrency}
                          initial={{ scaleX: 1.08, scaleY: 1.24, opacity: 0.72 }}
                          animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.8 }}
                          className="block h-full w-full rounded-full bg-gradient-to-b from-white/95 via-white/85 to-white/75 backdrop-blur-md backdrop-saturate-[200%] shadow-[0_8px_22px_-6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(148,163,184,0.28)]"
                        />
                      </motion.span>
                    )}
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
          <PaymentMethods />
        </div>
      </div>
      <PricingStepOne currency={activeCurrency} variant="landing" />
      <PricingStepTwo currency={activeCurrency} variant="landing" compact={compact} />
    </section>
  );
}
