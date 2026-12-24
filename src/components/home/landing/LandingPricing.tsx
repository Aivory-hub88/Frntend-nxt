'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';
import PillToggle from './PillToggle';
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
            <PillToggle
              label="Currency"
              value={activeCurrency}
              onChange={setCurrency}
              options={[{ value: 'IDR', label: 'IDR' }, { value: 'USD', label: 'USD' }]}
            />
          </div>
          <PaymentMethods />
        </div>
      </div>
      <PricingStepOne currency={activeCurrency} variant="landing" />
      <PricingStepTwo currency={activeCurrency} variant="landing" compact={compact} />
    </section>
  );
}
