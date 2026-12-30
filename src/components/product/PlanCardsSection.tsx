import Link from 'next/link';
import { ArrowRight, CircleCheck } from 'lucide-react';

export interface PlanCard {
  id: string;
  name: string;
  price: string;
  features: string[];
  cta: string;
  ctaLabel: string;
  href: string;
  /** The plan drawn forward, with the dark button. */
  highlight?: boolean;
}

/** A title and three monthly plans side by side, used for the prices on the product overview. */
export function PlanCardsSection({
  id,
  title,
  intro,
  plans,
  marker = 'check',
  beforeFilm = false,
}: {
  id: string;
  title: string;
  intro: string;
  plans: PlanCard[];
  marker?: 'check' | 'dot';
  /** Set on the section right above the product film, which overlaps what precedes it. */
  beforeFilm?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-36 bg-white text-[#0f172a]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className={`mx-auto max-w-[1100px] px-6 pt-16 md:pt-20 ${beforeFilm ? 'pb-40 md:pb-44' : 'pb-16 md:pb-20'}`}>
        <div className="text-center">
          <h2 id={`${id}-title`} className="text-[32px] font-bold leading-[1.15] tracking-[-0.025em] md:text-[40px]">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[#475569]">{intro}</p>
        </div>

        <ul className="mt-12 grid list-none grid-cols-1 items-center gap-4 p-0 md:grid-cols-3 md:gap-5">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`flex flex-col rounded-[20px] border p-7 ${
                plan.highlight
                  ? 'border-[#0f172a] bg-white shadow-[0_24px_48px_-24px_rgba(15,23,42,0.28)]'
                  : 'border-[#e2e8f0] bg-[#f8fafc]'
              }`}
            >
              <h3 className="text-[16px] font-semibold">{plan.name}</h3>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-[40px] font-bold leading-none tracking-[-0.03em] tabular-nums">{plan.price}</span>
                <span className="text-[15px] text-[#64748b]">/ month</span>
              </p>
              <ul className="mt-6 list-none space-y-2.5 p-0 text-[14px] text-[#334155]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    {marker === 'check' ? (
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <span className="mx-[5px] mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#94a3b8]" aria-hidden="true" />
                    )}
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                aria-label={plan.ctaLabel}
                className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-[#0f172a] text-white hover:bg-[#1e293b]'
                    : 'border border-[#cbd5e1] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
                }`}
              >
                {plan.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
