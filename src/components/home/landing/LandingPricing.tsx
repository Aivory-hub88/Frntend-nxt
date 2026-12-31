'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/components/context/LanguageContext';
import PricingStepOne from '@/components/home/PricingStepOne';
import PricingStepTwo from '@/components/home/PricingStepTwo';
import PaymentMethods from '@/components/home/PaymentMethods';
import {
  COMPASS_PRODUCTS,
  DRIVE_STORAGE_PRODUCTS,
  SUITE_PRODUCTS,
  formatUsd,
} from '@/lib/pricing';
import { GrainPlanCard, STEP_TWO_WORLDS } from './GrainPlanCard';
import LandingPricingCompact from './LandingPricingCompact';
import PillToggle from './PillToggle';
import s from './landing.module.css';

const CARD_MIST =
  'linear-gradient(185deg, rgba(164, 210, 255, 0) 46%, rgba(164, 210, 255, 0.38) 100%), linear-gradient(to bottom right, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.82))';

const SUITE_ARTS = [
  '/landing/pricing/flora/plan-suite5.webp?v=flow',
  '/landing/pricing/flora/plan-suite10.webp?v=flow',
  '/landing/pricing/flora/plan-suite15.webp?v=flow',
] as const;

const MAIL_ARTS = [
  '/landing/pricing/flora/plan-mail5.webp?v=flow',
  '/landing/pricing/flora/plan-mail10.webp?v=flow',
  '/landing/pricing/flora/plan-mail15.webp?v=flow',
] as const;

const COMPASS_ARTS = [
  '/landing/pricing/flora/plan-compass1.webp?v=flow',
  '/landing/pricing/flora/plan-compass2.webp?v=flow',
  '/landing/pricing/flora/plan-compass3.webp?v=flow',
] as const;

const PRICING_ANCHORS = [
  { href: '#operations', label: 'Operations' },
  { href: '#suite', label: 'Suite & Drive' },
  { href: '#mail', label: 'Mail' },
  { href: '#compass', label: 'Compass' },
  { href: '#diagnostics', label: 'Diagnostics' },
];

const MAIL_PLANS = [
  {
    id: 'mail_annual_5',
    title: '5 mailboxes',
    subtitle: 'Small teams',
    price: 15,
    note: 'Early Access until Feb 2027 · Regular $29/year',
    features: [
      'Custom domain email',
      'Mail Guard anti-phishing in Rust',
      'Malware attachment quarantine',
      'Hide My Email aliases',
      'Passkey sign-in',
    ],
  },
  {
    id: 'mail_annual_10',
    title: '10 mailboxes',
    subtitle: 'Growing teams',
    price: 25,
    note: 'Early Access until Feb 2027 · Regular $49/year',
    badge: 'Popular',
    features: [
      'Custom domain email',
      'Mail Guard anti-phishing in Rust',
      'Malware attachment quarantine',
      'Hide My Email aliases',
      'Optional zero-access encryption',
      'Passkey sign-in',
    ],
  },
  {
    id: 'mail_annual',
    title: '15 mailboxes',
    subtitle: 'Full teams',
    price: 35,
    note: 'Early Access until Feb 2027 · Regular $69/year',
    features: [
      'Custom domain email',
      'Mail Guard anti-phishing in Rust',
      'Malware attachment quarantine',
      'Hide My Email aliases',
      'Optional zero-access encryption',
      'Tracker blocking & Passkeys',
    ],
  },
];

// Section 6 — Pricing: homepage shows the simplified 3-card chooser (`compact`),
// while `/pricing` renders every product in anchored sections using GrainPlanCard.
export default function LandingPricing({
  headingAs: Heading = 'h2',
  compact = false,
}: {
  headingAs?: 'h1' | 'h2';
  compact?: boolean;
} = {}) {
  const { language } = useLanguage();
  const router = useRouter();
  const [currency, setCurrency] = useState<'IDR' | 'USD' | null>(null);

  useEffect(() => {
    setCurrency(language === 'id' ? 'IDR' : 'USD');
  }, [language]);

  if (compact) {
    return <LandingPricingCompact headingAs={Heading} />;
  }

  const activeCurrency = currency || 'USD';

  return (
    <section id="pricing-section" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>Pricing</span>
          <Heading className={s.h2}>
            All Aivory plans, in one place
            <br />
            <span className={s.dim}>start with one product and add more when ready</span>
          </Heading>

          <nav
            aria-label="Pricing sections"
            className="mt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {PRICING_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full bg-[#f5f5f7] px-4 py-2 text-[13.5px] font-medium text-[#0f172a] no-underline transition-colors hover:bg-[#0f172a] hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Currency toggle — GPU-composited Liquid Glass swell pill */}
          <div className="sticky top-24 z-50 flex justify-center mt-5">
            <PillToggle
              label="Currency"
              value={activeCurrency}
              onChange={setCurrency}
              options={[
                { value: 'IDR', label: 'IDR' },
                { value: 'USD', label: 'USD' },
              ]}
            />
          </div>
          <PaymentMethods />
        </div>
      </div>

      <div id="operations" className="scroll-mt-24">
        <PricingStepTwo currency={activeCurrency} variant="landing" compact={false} />
      </div>

      {/* Aivory Suite */}
      <div id="suite" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/app-icons/suite.webp?v=3" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/wordmarks/suite.svg" alt="Aivory Suite" width={150} height={22} className="h-[22px] w-auto object-contain" />
            </div>
            <h3 className="text-[35px] font-semibold tracking-[-0.02em] text-[#111214] lg:text-[43px]">
              Paper, Sheet, Calendar, Drive &amp; e-Sign
            </h3>
            <p className="mt-2 text-[15px] text-[#475569]">
              One flat monthly price per team, with 20 GB of encrypted Drive storage per person.
            </p>
          </div>
          <div
            className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 md:grid-cols-3"
            style={{ display: 'grid' }}
          >
            {SUITE_PRODUCTS.map((plan, idx) => (
              <GrainPlanCard
                key={plan.id}
                world={STEP_TWO_WORLDS[idx]}
                surface="floral"
                art={SUITE_ARTS[idx]}
                badge={plan.people === 10 ? 'Most popular' : undefined}
                title={`Suite ${plan.people}`}
                subtitle={`Up to ${plan.people} people`}
                price={formatUsd(plan.price)}
                priceSuffix="per month"
                priceSuffixStrong
                note={`${plan.storageGb} GB Drive storage included`}
                features={[
                  { text: `Up to ${plan.people} team seats`, strong: true },
                  { text: `${plan.storageGb} GB AES-256-GCM Drive`, strong: true },
                  { text: 'Paper DOCX & PDF editor' },
                  { text: 'Sheet WASM engine & multi-region tax' },
                  { text: 'Aivory e-Sign (SHA-256 + Ed25519)' },
                  { text: 'Self-destructing transfer links' },
                ]}
                cta={`Choose Suite ${plan.people}`}
                onCta={() => router.push(`/checkout/${plan.id}`)}
              />
            ))}
          </div>

          <div
            className="relative isolate mx-auto mt-6 max-w-6xl overflow-hidden rounded-[24px] p-6 ring-1 ring-white/75 shadow-[0_24px_40px_-28px_rgba(20,30,60,0.22)]"
            style={{ background: CARD_MIST }}
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/img-element */}
                <img src="/app-icons/drive.svg" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                {/* eslint-disable-next-line @next/next/img-element */}
                <img src="/wordmarks/drive.svg" alt="Aivory Drive" width={118} height={17} className="h-[17px] w-auto object-contain" />
                <h4 className="text-[15.5px] font-semibold text-[#17181c]">extra storage add-ons</h4>
              </div>
              <span className="text-[13.5px] text-[#475569]">
                Per-file AES-256-GCM encryption · stackable anytime
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {DRIVE_STORAGE_PRODUCTS.map((addon) => (
                <Link
                  key={addon.id}
                  href={`/checkout/${addon.id}`}
                  className="flex flex-col rounded-[16px] bg-white/85 px-4 py-3.5 text-[#17181c] no-underline shadow-[inset_0_0_0_1px_rgba(23,24,28,0.06)] transition-colors hover:bg-[#0f1115] hover:text-white"
                >
                  <span className="text-[14.5px] font-semibold">
                    +{addon.storageGb >= 1000 ? `${addon.storageGb / 1000} TB` : `${addon.storageGb} GB`}
                  </span>
                  <span className="mt-1 text-[13.5px] opacity-75 tabular-nums">
                    {formatUsd(addon.price)}/month
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Aivory Mail */}
      <div id="mail" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/app-icons/mail.webp" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/wordmarks/mail.svg" alt="Aivory Mail" width={140} height={22} className="h-[22px] w-auto object-contain" />
            </div>
            <h3 className="text-[35px] font-semibold tracking-[-0.02em] text-[#111214] lg:text-[43px]">
              Private business email on your domain
            </h3>
            <p className="mt-2 text-[15px] text-[#475569]">
              Mail Guard anti-phishing, malware quarantine, Hide My Email, Passkeys, and optional zero-access encryption.
            </p>
          </div>
          <div
            className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 md:grid-cols-3"
            style={{ display: 'grid' }}
          >
            {MAIL_PLANS.map((plan, idx) => (
              <GrainPlanCard
                key={plan.id}
                world={STEP_TWO_WORLDS[idx]}
                surface="floral"
                art={MAIL_ARTS[idx]}
                badge={plan.badge}
                title={plan.title}
                subtitle={plan.subtitle}
                price={formatUsd(plan.price)}
                priceSuffix="per year"
                priceSuffixStrong
                note={plan.note}
                features={plan.features.map((text, fi) => ({ text, strong: fi < 2 }))}
                cta="See Mail details"
                onCta={() => router.push('/product/mail')}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Aivory Compass */}
      <div id="compass" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/app-icons/compass.svg" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              {/* eslint-disable-next-line @next/next/img-element */}
              <img src="/wordmarks/compass.svg" alt="Aivory Compass" width={170} height={22} className="h-[22px] w-auto object-contain" />
            </div>
            <h3 className="text-[35px] font-semibold tracking-[-0.02em] text-[#111214] lg:text-[43px]">
              Ask questions across your live business data
            </h3>
            <p className="mt-2 text-[15px] text-[#475569]">
              Connect spreadsheets, accounting, and store databases without building dashboards.
            </p>
          </div>
          <div
            className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-5 md:grid-cols-3"
            style={{ display: 'grid' }}
          >
            {COMPASS_PRODUCTS.map((plan, idx) => {
              const tier = plan.name.replace('Aivory Compass ', '');
              return (
                <GrainPlanCard
                  key={plan.id}
                  world={STEP_TWO_WORLDS[idx]}
                  surface="floral"
                  art={COMPASS_ARTS[idx]}
                  badge={tier === 'Growth' ? 'Most popular' : undefined}
                  title={tier}
                  subtitle={`${plan.companies} ${plan.companies === 1 ? 'company' : 'companies'}`}
                  price={formatUsd(plan.price)}
                  priceSuffix="per month"
                  priceSuffixStrong
                  note={plan.sourcesLabel}
                  features={[
                    { text: `${plan.companies} ${plan.companies === 1 ? 'company workspace' : 'company workspaces'}`, strong: true },
                    { text: plan.sourcesLabel, strong: true },
                    { text: 'Ask questions in plain language' },
                    { text: 'Source-cited answers & charts' },
                    { text: 'Read-only data connectors' },
                  ]}
                  cta={`Choose ${tier}`}
                  onCta={() => router.push(`/checkout/${plan.id}`)}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div id="diagnostics" className="scroll-mt-24 pt-6">
        <PricingStepOne currency={activeCurrency} variant="landing" />
      </div>
    </section>
  );
}
