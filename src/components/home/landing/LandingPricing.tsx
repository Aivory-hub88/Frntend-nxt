'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';
import PillToggle from './PillToggle';
import s from './landing.module.css';

// Sold separately from the plans above. Suite has no price here until it goes on sale.
const SOLD_SEPARATELY = [
  { name: 'Aivory Mail', icon: '/app-icons/mail.webp', body: 'Private business email, priced per year', href: '/product/mail', cta: 'See Mail plans' },
  { name: 'Aivory Suite', icon: '/app-icons/suite.webp?v=3', body: 'Sheet, Paper, Drive, Calendar and PDF', href: '/product/suite', cta: 'Explore Suite' },
];

// Section 6 — Pricing: keeps currency toggle (IDR / USD), resolves free vs paid diagnostic,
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
            Transparent pricing for daily operations
            <br />
            <span className={s.dim}>and a diagnostic when you need direction</span>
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
      <PricingStepTwo currency={activeCurrency} variant="landing" compact={compact} />
      <PricingStepOne currency={activeCurrency} variant="landing" />
      {compact && (
        <div className={s.wrap}>
          <h3 className="pb-6 pt-4 text-center text-[17px] font-medium tracking-[-0.01em]">Also from Aivory, sold separately</h3>
          <div className="flex flex-col gap-4 md:flex-row">
            {SOLD_SEPARATELY.map((product) => (
              <a key={product.name} href={product.href} className="flex flex-1 items-center gap-4 rounded-[24px] bg-[#f5f5f7] p-5 text-[#0f1f26] no-underline">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.icon} alt="" width={52} height={52} className="h-[52px] w-[52px] shrink-0 object-contain" />
                <span className="min-w-0">
                  <b className="block text-[17px] font-semibold">{product.name}</b>
                  <span className="block text-[14px] text-[#3d474c]">{product.body}</span>
                  <span className="mt-1 block text-[14px] font-medium text-[#0066cc]">{product.cta}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
