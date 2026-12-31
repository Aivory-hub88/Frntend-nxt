'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { RollButton } from '@/components/ui/RollButton';
import { GlitchAscii } from './GlitchAscii';
import FloraDataLayer from './FloraDataLayer';
import s from './landing.module.css';

/** Matches GrainPlanCard's exact frosted baby-blue-to-white glass mist. */
const CARD_MIST =
  'linear-gradient(185deg, rgba(164, 210, 255, 0) 46%, rgba(164, 210, 255, 0.38) 100%), linear-gradient(to bottom right, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.82))';

/** Deepens the foot of the header art so bold white titles stay crisp on every photo. */
const SHADE = 'linear-gradient(180deg, rgba(12,16,28,0.06) 35%, rgba(12,16,28,0.58) 100%)';

interface PriceLine {
  label?: string;
  amount: string;
  period: string;
}

interface CompactCard {
  id: string;
  kicker: string;
  title: string;
  art: string;
  prices: PriceLine[];
  description: string;
  cta: string;
  href: string;
}

const COMPACT_CARDS: CompactCard[] = [
  {
    id: 'operations',
    kicker: 'Aivory Operations',
    title: 'Run your operations',
    art: '/landing/pricing/flora/plan-operational-lite.webp',
    prices: [{ amount: '$15', period: 'per month' }],
    description:
      'Agents and workflows take routine work off your team, and act only with your approval.',
    cta: 'See operations plans',
    href: '/pricing#operations',
  },
  {
    id: 'apps',
    kicker: 'Aivory Suite & Mail',
    title: 'Everyday apps',
    art: '/landing/pricing/flora/plan-business-lite.webp',
    prices: [
      { label: 'Suite', amount: '$10', period: 'per month' },
      { label: 'Mail', amount: '$15', period: 'per year' },
    ],
    description:
      'Documents, sheets, files, calendar, e-Sign, and business email. Starting prices cover 5 people.',
    cta: 'See app plans',
    href: '/pricing#suite',
  },
  {
    id: 'diagnostics',
    kicker: 'Compass & Diagnostics',
    title: 'Find what to fix',
    art: '/landing/pricing/flora/plan-enterprise-lite.webp',
    prices: [
      { label: 'Compass', amount: '$19', period: 'per month' },
      { label: 'Assessment', amount: '$79', period: 'one time' },
    ],
    description:
      'Connect live business data with Compass, or run a one-time roadmap to see what slows you down.',
    cta: 'See diagnostic options',
    href: '/pricing#compass',
  },
];

export default function LandingPricingCompact({
  headingAs: Heading = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const router = useRouter();
  return (
    <section id="pricing-section" className={`${s.band} ${s.light} scroll-mt-24`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>Pricing</span>
          <Heading className={s.h2}>
            Start with what you need
            <br />
            <span className={s.dim}>add the rest when you&apos;re ready</span>
          </Heading>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {COMPACT_CARDS.map((card) => (
            <article
              key={card.id}
              className="relative isolate flex flex-col overflow-hidden rounded-[24px] bg-transparent ring-1 ring-white/75 shadow-[0_24px_40px_-28px_rgba(20,30,60,0.22)]"
            >
              {/* Frosted surreal hero mist backdrop — matches GrainPlanCard */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 -z-20 scale-110 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/hero-new/hero-surreal-soft.webp')" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.78)]"
                style={{ background: CARD_MIST }}
              />

              {/* Floral art header with GlitchAscii + FloraDataLayer */}
              <div className="relative z-10 h-[210px] shrink-0">
                {/* eslint-disable-next-line @next/next/img-element */}
                <img
                  src={card.art}
                  alt=""
                  aria-hidden="true"
                  width={960}
                  height={820}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full select-none object-cover"
                />
                <GlitchAscii
                  name={card.art.match(/plan-([a-z]+)/)?.[1] ?? ''}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <FloraDataLayer
                  src={card.art}
                  from={0.68}
                  seed={card.art.length}
                  detail={false}
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-0" style={{ background: SHADE }} />

                <span className="absolute left-6 top-5 inline-flex items-center whitespace-nowrap rounded-full bg-white/90 px-4 py-[7px] text-[13px] font-semibold tracking-[0.005em] text-[#0f172a] shadow-[0_2px_10px_rgba(12,16,28,0.14),inset_0_0_0_1px_rgba(255,255,255,0.95)] backdrop-blur-[14px] backdrop-saturate-[1.5]">
                  {card.kicker}
                </span>

                <h3 className="absolute bottom-5 left-6 right-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.025em] text-white [text-shadow:0_1px_16px_rgba(12,16,28,0.45)]">
                  {card.title}
                </h3>
              </div>

              {/* Price area */}
              <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
                <div className="min-h-[82px]">
                  {card.prices.length === 1 ? (
                    <div>
                      <span className="block text-[12px] font-medium text-[#5c6070]">from</span>
                      <div className="mt-1 flex items-baseline gap-2 whitespace-nowrap">
                        <span className="text-[46px] font-extralight leading-none tracking-[-0.02em] text-[#17181c] tabular-nums">
                          {card.prices[0].amount}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#3a3d48]">
                          {card.prices[0].period}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="divide-y divide-[#17181c]/10">
                      {card.prices.map((line) => (
                        <div
                          key={line.label}
                          className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0"
                        >
                          <span className="text-[14.5px] font-semibold text-[#17181c]">
                            {line.label}
                          </span>
                          <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                            <span className="text-[11.5px] font-medium text-[#5c6070]">from</span>
                            <span className="text-[28px] font-extralight leading-none tracking-[-0.02em] text-[#17181c] tabular-nums">
                              {line.amount}
                            </span>
                            <span className="text-[12.5px] font-semibold text-[#3a3d48]">
                              {line.period}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <p className="mt-4 flex-1 border-t border-[#17181c]/12 pt-4 text-[14px] leading-[1.55] text-[#33364a]">
                  {card.description}
                </p>

                <div className="mt-6">
                  <RollButton onClick={() => router.push(card.href)} tone="ink">
                    {card.cta}
                  </RollButton>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link
            href="/pricing"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#17181c] px-7 text-[14px] font-medium text-white no-underline transition-opacity hover:opacity-90"
          >
            Compare all plans
          </Link>
          <Link
            href="/contact"
            className="text-[14px] font-medium text-[#17181c] underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            Large organization? Talk to sales
          </Link>
        </div>
      </div>
    </section>
  );
}
