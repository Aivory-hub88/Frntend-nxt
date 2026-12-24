'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

import { useLanguage } from '@/components/context/LanguageContext';
import { FX_MARGIN_MULTIPLIER } from '@/lib/checkout-format';
import { PlanConfirmModal } from '@/components/payment/PlanConfirmModal';
import { ANNUAL_DISCOUNT_PERCENT, ANNUAL_PRODUCT_FOR, PRODUCT_IDS, getProductById } from '@/lib/pricing';
import { CtaCursor } from '@/components/ui/CtaCursor';
import { GrainPlanCard, STEP_TWO_WORLDS } from '@/components/home/landing/GrainPlanCard';

type Billing = 'monthly' | 'annual';
/* ─── Icons ─── */
function ArrowUpRight({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function ArrowDownRight({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 7v10H7" />
      <path d="M7 7l10 10" />
    </svg>
  );
}

function StepIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#494949" aria-hidden="true">
      <rect x="4" y="4" width="4" height="4" rx="1.3" />
      <rect x="16" y="4" width="4" height="4" rx="1.3" />
      <rect x="10" y="10" width="4" height="4" rx="1.3" />
      <rect x="4" y="16" width="4" height="4" rx="1.3" />
      <rect x="16" y="16" width="4" height="4" rx="1.3" />
    </svg>
  );
}

/* ─── Intelligence Credits ───
 * Monthly allowance per plan and tokens per credit. Must equal
 * TIER_ALLOWANCES and TOKENS_PER_CREDIT_PEAK/OFFPEAK in avry-backend's
 * app/services/tiers.py, which is what is actually granted and charged: a
 * credit is a slice of LLM spend, so it buys more tokens off-peak. */
const TOKENS_PER_CREDIT = { peak: 17250, offpeak: 26700 };

function creditFeatures(credits: number): string[] {
  const m = (n: number) => `${Math.round(n / 1e6)}M`;
  return [
    `${credits.toLocaleString('en-US')} Intelligence Credits / month`,
    `≈ ${m(credits * TOKENS_PER_CREDIT.peak)}–${m(credits * TOKENS_PER_CREDIT.offpeak)} AI tokens / month`,
  ];
}

/* ─── Plan Data ─── */
interface Plan {
  name: string;
  description: string;
  price: number;
  customPriceString?: string;
  frequency: string;
  billingNote?: string;
  features: string[];
  cta: string;
  productId?: string;
  mostPopular?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Operational',
    description: 'Individuals and small teams',
    price: 15,
    frequency: '/month',
    billingNote: 'Billed monthly',
    features: [
      '1 seat',
      ...creditFeatures(1500),
      'Operational Workspace',
      'Business Workflows',
      'Operational Dashboard',
      'Standard Governance & Approval Gates',
      'Telegram or Slack',
    ],
    cta: 'Start with Operational',
    productId: PRODUCT_IDS.OPERATIONAL,
  },
  {
    name: 'Business',
    description: 'Growing teams',
    price: 50,
    frequency: '/month',
    billingNote: 'Billed monthly',
    features: [
      '5 seats',
      ...creditFeatures(6500),
      'Shared Multi-Team Workspace',
      'Advanced Business Workflows',
      'Executive Dashboard',
      'Department Governance & Audit Trail',
      'Multi-channel Deployment',
      'Operational Orchestration',
      'Usage Analytics',
    ],
    cta: 'Start with Business',
    productId: PRODUCT_IDS.BUSINESS,
    mostPopular: true,
  },
  {
    name: 'Enterprise',
    description: 'Large organizations',
    price: 0,
    customPriceString: 'Custom',
    frequency: 'Contact Sales',
    billingNote: 'Custom scope & deployment',
    features: [
      'Custom seat allocation (no fixed seat cap)',
      'Custom Intelligence Credit allowance',
      'Unlimited Operational Workspaces',
      'Unlimited Business Workflows',
      'Enterprise Integrations (MCP & A2A)',
      'Advanced Governance & Action Audit Logs',
      'SSO & Role-Based Permissions',
      'Private or Dedicated Deployment',
      'Dedicated Support & SLA',
    ],
    cta: 'Talk to Sales',
    // Enterprise is sales-assisted, not self-serve checkout.
  },
];

export default function PricingStepTwo({ currency, variant = 'default', compact = false }: { currency?: 'IDR' | 'USD'; variant?: 'default' | 'landing'; compact?: boolean }) {
  // 'landing' = the homepage band: same content and checkout, lighter card treatment.
  const landing = variant === 'landing';
  const { ref, isVisible } = useScrollAnimation();
  const { language, exchangeRate } = useLanguage();
  const router = useRouter();
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [billing, setBilling] = useState<Billing>('monthly');

  // What a card shows and checks out for the chosen billing period. Annual is
  // a separate product (12 months up front), priced from the catalogue.
  const offerFor = (plan: Plan) => {
    if (!plan.productId || billing === 'monthly') {
      return { productId: plan.productId, price: plan.price, frequency: plan.frequency, billingNote: plan.billingNote };
    }
    const productId = ANNUAL_PRODUCT_FOR[plan.productId];
    const annual = getProductById(productId)!;
    return {
      productId,
      price: annual.price,
      frequency: language === 'id' ? '/tahun' : '/year',
      billingNote: `Save ${ANNUAL_DISCOUNT_PERCENT}%, was ${formatAmount(annual.listPrice ?? annual.price)}. Billed annually`,
    };
  };

  const handleCtaClick = (plan: Plan) => {
    const { productId } = offerFor(plan);
    if (!productId) {
      router.push('/enterprise#contact-sales');
      return;
    }
    // Confirm the selection first; the modal's Continue opens checkout.
    setSelectedProduct(productId);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  // Helper to format exactly or fallback
  function formatAmount(usd: number) {
    const activeCurrency = currency || (language === 'id' ? 'IDR' : 'USD');
    if (activeCurrency === 'USD') return `$${usd.toLocaleString('en-US')}`;

    // For IDR, use the live exchangeRate with the shared FX margin (checkout-format.ts)
    const idrValue = usd * (exchangeRate * FX_MARGIN_MULTIPLIER);
    if (idrValue >= 1000000) {
      const juta = idrValue / 1000000;
      return `Rp ${parseFloat(juta.toFixed(2))} jt`;
    } else if (idrValue >= 1000) {
      const ribu = idrValue / 1000;
      return `Rp ${Math.round(ribu)} rb`;
    }
    return `Rp ${Math.round(idrValue)}`;
  }

  const getFormattedPrice = (plan: Plan) =>
    plan.customPriceString ? plan.customPriceString : formatAmount(offerFor(plan).price);

  return (
    <section ref={ref} onMouseMove={handleMouseMove} className={`animate-on-scroll ${isVisible ? 'is-visible' : ''} spotlight-section w-full ${landing ? 'bg-transparent py-12 md:py-16' : 'bg-[#E4E6E8] py-24'} text-[#494949] font-sans`}>
      {landing && <CtaCursor />}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-[13px] md:text-[14px] font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
            <span className="text-[#111214]">02</span> &middot; Operating Plan
          </p>
          <h2 className={`text-[35px] sm:text-[37px] md:text-[37px] lg:text-[43px] text-[#111214] ${landing ? 'font-light tracking-[-0.03em]' : 'font-normal tracking-tight'} mb-6`}>Pick how big you run it</h2>
        </div>

        {/* Billing period: same pill as the currency toggle above the section. */}
        <div className="mb-10 flex justify-center">
          <div
            role="group"
            aria-label="Billing period"
            className="relative inline-flex items-center gap-1 rounded-full bg-black/[0.055] p-1.5 shadow-[inset_0_1.5px_2px_rgba(15,23,42,0.07),0_1px_0_rgba(255,255,255,0.9)]"
          >
            {(['monthly', 'annual'] as const).map((option) => {
              const isSelected = billing === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setBilling(option)}
                  className={`relative z-10 inline-flex h-9 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[13px] font-semibold transition-colors duration-200 active:scale-[0.97] ${
                    isSelected ? 'text-[#111214]' : 'text-[#52525b] hover:text-[#111214]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pricing-billing-lens"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 360, damping: 26, mass: 0.85 }}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white/95 via-white/85 to-white/75 shadow-[0_8px_22px_-6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(148,163,184,0.28)]"
                    />
                  )}
                  {option === 'monthly'
                    ? language === 'id' ? 'Bulanan' : 'Monthly'
                    : language === 'id' ? 'Tahunan' : 'Annually'}
                  {option === 'annual' && (
                    <span className="text-[12px] font-bold text-green-800">
                      {language === 'id' ? `Hemat ${ANNUAL_DISCOUNT_PERCENT}%` : `Save ${ANNUAL_DISCOUNT_PERCENT}%`}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Plans Grid */}
        <div className={`max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 items-stretch ${landing ? 'gap-5 mb-12' : 'mb-20 gap-y-12 md:gap-x-8 md:gap-y-0'}`}>
          {plans.map((plan, idx) => {
            const activeCurrency = currency || (language === 'id' ? 'IDR' : 'USD');

            if (landing) {
              const offer = offerFor(plan);
              return (
                <GrainPlanCard
                  key={plan.name}
                  world={STEP_TWO_WORLDS[idx]}
              surface="floral"
                  art={`/landing/pricing/flora/plan-${plan.name.toLowerCase()}-${plan.name === 'Enterprise' ? 'v3' : 'v2'}.webp`}
                  badge={plan.mostPopular ? 'Most popular' : undefined}
                  title={plan.name}
                  subtitle={plan.description}
                  price={getFormattedPrice(plan)}
                  priceSuffix={plan.customPriceString ? '' : offer.frequency.replace(/^\//, 'per ')}
                  priceSmall={activeCurrency === 'IDR' && !plan.customPriceString}
                  priceSuffixStrong
                  note={offer.billingNote}
                  features={plan.features.map((text) => ({ text }))}
                  cta={plan.cta}
                  onCta={() => handleCtaClick(plan)}
                />
              );
            }

            return (
            <div 
              key={plan.name} 
              className={`flex flex-col ${
                idx === 0 ? 'md:pr-10 pb-12 border-b border-[#b0b5b4] md:border-b-0 md:pb-0' : idx === 1 ? 'md:px-10 md:border-x border-[#b0b5b4] pb-12 border-b md:border-b-0 md:pb-0' : 'md:pl-10'
              }`}
            >
              {/* Title */}
              <div className="flex-grow flex flex-col">
                <div className="min-h-[160px] pb-4">
                  <div className="h-6 mb-3">
                    {plan.mostPopular && (
                      <span className="inline-flex items-center px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#494949] border border-[#494949] rounded-full">
                        Best Value
                      </span>
                    )}
                  </div>
                  <h3 className="max-w-[380px] text-[18px] md:text-[20px] lg:text-[24px] font-normal leading-[1.1] text-[#494949]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 max-w-[340px] text-[13px] md:text-[14px] font-medium leading-[1.25] text-[#494949]">
                    {plan.description}
                  </p>
                </div>

              {/* Price */}
              <div className="flex items-center justify-start gap-3 py-6 mt-2">
                <span className={`transition-opacity duration-200 ${activeCurrency === 'IDR' && !plan.customPriceString ? 'text-[28px] sm:text-[32px] md:text-[38px]' : 'text-[42px] sm:text-[48px] md:text-[52px]'} font-extrabold leading-none whitespace-nowrap text-[#1a1a1a]`}>
                  {getFormattedPrice(plan)}
                </span>
                <div className="flex flex-col pt-1">
                  <span className="text-[14px] sm:text-[15px] md:text-[16px] font-normal leading-none text-[#494949] mb-[6px]">
                    {offerFor(plan).frequency}
                  </span>
                  <div className="w-full h-[5px] bg-[#c4c9b8]" />
                </div>
              </div>

              {/* Billing Note */}
              {offerFor(plan).billingNote && (
                <div className="mt-4 text-[13px] font-semibold text-[#8a8f8d] transition-opacity duration-300">
                  {offerFor(plan).billingNote}
                </div>
              )}

              {/* Features */}
              <ul className={`mt-14 space-y-2 text-[16px] md:text-[18px] font-medium leading-[1.35] text-[#494949]`}>
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="shrink-0">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              </div>

              {/* CTA */}
              <div className="pt-10 mt-auto">
                <button
                  type="button"
                  onClick={() => handleCtaClick(plan)}
                  className="w-full bg-[#c4c9b8] text-[#494949] py-[18px] px-6 text-[17px] md:text-[19px] font-medium text-center transition-colors hover:bg-[#b0b5a4]"
                >
                  {plan.cta}
                </button>
              </div>
            </div>
            );
          })}
        </div>

        {/* IC Explanation + Worked Example */}
        {compact ? (
          <details className="mx-auto mt-4 max-w-3xl text-[14px] leading-[1.65]">
            <summary className="cursor-pointer text-center font-semibold">How Intelligence Credits work</summary>
        <div className="mx-auto mt-6 max-w-5xl border-t-2 border-[#6f7473] pt-8 space-y-3">
          <p className="text-[16px] md:text-[17px] font-bold leading-[1.65] text-[#494949]">
            Intelligence Credits (IC) meter model usage across diagnostics, workflow builds, and live agent runs. 1 IC covers 17,250 AI tokens at peak hours and 26,700 off-peak, billed only for the tokens your team uses.
          </p>
          <p className="text-[15px] md:text-[16px] font-normal leading-[1.65] text-[#494949]">
            <strong>Credits example:</strong> A typical multi-step workflow run (such as reading an invoice PDF, matching a purchase order, and requesting approval in Slack) uses roughly 8–24 IC depending on document length. An Operational plan (1,500 IC/month) covers roughly 60–190 runs per month, and a Business plan (6,500 IC/month) covers roughly 270–800 runs per month. Top up anytime from $15 per 1,000 IC; purchased top-ups never expire.
          </p>
        </div>

          </details>
        ) : (
        <div className="mx-auto mt-20 max-w-5xl border-t-2 border-[#6f7473] pt-8 space-y-3">
          <p className="text-[16px] md:text-[17px] font-bold leading-[1.65] text-[#494949]">
            Intelligence Credits (IC) meter model usage across diagnostics, workflow builds, and live agent runs. 1 IC covers 17,250 AI tokens at peak hours and 26,700 off-peak, billed only for the tokens your team uses.
          </p>
          <p className="text-[15px] md:text-[16px] font-normal leading-[1.65] text-[#494949]">
            <strong>Credits example:</strong> A typical multi-step workflow run (such as reading an invoice PDF, matching a purchase order, and requesting approval in Slack) uses roughly 8–24 IC depending on document length. An Operational plan (1,500 IC/month) covers roughly 60–190 runs per month, and a Business plan (6,500 IC/month) covers roughly 270–800 runs per month. Top up anytime from $15 per 1,000 IC; purchased top-ups never expire.
          </p>
        </div>
        )}

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-[15px] md:text-[17px] font-medium leading-tight text-[#494949]">
            Approval gates, role-based access controls, and action audit trails included on every plan.
          </p>
        </div>
      </div>

      <PlanConfirmModal
        productId={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
