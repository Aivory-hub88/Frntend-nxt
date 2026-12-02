'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';

export default function PricingClientWrapper({
  withBackground = false,
  headingAs = 'h2',
}: {
  withBackground?: boolean;
  headingAs?: 'h1' | 'h2';
}) {
  const { language } = useLanguage();
  const [currency, setCurrency] = useState<'IDR' | 'USD' | null>(null);
  const Heading = headingAs;

  useEffect(() => {
    setCurrency(language === 'id' ? 'IDR' : 'USD');
  }, [language]);

  const activeCurrency = currency || 'USD';

  return (
    <div id="pricing-section" className={`w-full pt-16 ${withBackground ? 'bg-[#E4E6E8]' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <Heading
            className="text-[26px] sm:text-[28px] md:text-[28px] lg:text-[34px] font-normal tracking-tight text-[#1a1a1a]"
            style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
          >
            Transparent pricing for diagnostics and ongoing AI operations
          </Heading>
          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-[1.6] text-[#494949]">
            <strong className="font-semibold text-[#1a1a1a]">Free vs. paid:</strong>{' '}
            Your Aivory account and the{' '}
            <Link href="/free-diagnostic" className="font-semibold text-[#1a1a1a] underline underline-offset-2">
              short 3-minute readiness analysis
            </Link>{' '}
            are free. Full 3-run Diagnostic packages and monthly Operating Plans are paid below.
          </p>
        </div>
        <div className="flex justify-center sticky top-24 z-50">
          <div
            className="bg-white/75 p-1.5 rounded-full inline-flex border border-[#494949]/15 shadow-sm backdrop-blur-md"
            role="group"
            aria-label="Currency"
          >
            <button
              type="button"
              aria-pressed={activeCurrency === 'IDR'}
              onClick={() => setCurrency('IDR')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCurrency === 'IDR' ? 'bg-[#c4c9b8] text-[#1a1a1a] shadow-sm' : 'text-[#494949]/60 hover:text-[#494949]'
              }`}
            >
              IDR
            </button>
            <button
              type="button"
              aria-pressed={activeCurrency === 'USD'}
              onClick={() => setCurrency('USD')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCurrency === 'USD' ? 'bg-[#c4c9b8] text-[#1a1a1a] shadow-sm' : 'text-[#494949]/60 hover:text-[#494949]'
              }`}
            >
              USD
            </button>
          </div>
        </div>
        <div className="mt-7 mb-2">
          <PaymentMethods />
        </div>
      </div>
      <div style={{ zoom: 0.75 }} className="transition-opacity duration-300">
        <PricingStepOne currency={activeCurrency} />
        <PricingStepTwo currency={activeCurrency} />
      </div>
    </div>
  );
}
