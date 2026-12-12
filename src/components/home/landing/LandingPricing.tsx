'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';
import { trackEvent } from '@/lib/analytics';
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
            <span className={s.dim}>and ongoing AI operations.</span>
          </Heading>

          {/* Free vs. paid clarity — clean editorial lede, no boxed banner */}
          <p className={s.lede}>
            Your account and{' '}
            <Link
              href="/free-diagnostic"
              onClick={() => trackEvent('signup_click', { location: 'pricing' })}
              className="font-semibold text-[#0f1f26] underline underline-offset-4 hover:opacity-75"
            >
              3-minute readiness check
            </Link>{' '}
            are free (no card required). Full 3-run Diagnostic packages and monthly Operating Plans are paid below.
          </p>

          {/* Currency toggle — kept visible per directive */}
          <div className="sticky top-24 z-50 flex justify-center mt-2">
            <div
              className="bg-white/75 p-1.5 rounded-full inline-flex border border-[#494949]/15 shadow-sm backdrop-blur-md"
              role="group"
              aria-label="Currency"
            >
              {(['IDR', 'USD'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={activeCurrency === c}
                  onClick={() => setCurrency(c)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeCurrency === c ? 'bg-[#c4c9b8] text-[#1a1a1a] shadow-sm' : 'text-[#494949]/60 hover:text-[#494949]'
                  }`}
                >
                  {c}
                </button>
              ))}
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
