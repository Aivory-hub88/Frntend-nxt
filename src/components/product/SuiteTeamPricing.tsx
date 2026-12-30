import Link from 'next/link';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { SUITE_PRODUCTS, formatUsd } from '@/lib/pricing';

/** The middle plan is the one drawn forward. */
const HIGHLIGHT_PEOPLE = 10;

/** Aivory Suite prices on the product overview. Same figures as /product/suite, from lib/pricing. */
export function SuiteTeamPricing() {
  return (
    <section
      id="suite-pricing"
      aria-labelledby="suite-pricing-title"
      className="scroll-mt-36 bg-white text-[#0f172a]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1100px] px-6 py-16 md:py-24">
        <div className="text-center">
          <h2 id="suite-pricing-title" className="text-[32px] font-bold leading-[1.15] tracking-[-0.025em] md:text-[40px]">
            Simple team pricing
          </h2>
          <p className="mx-auto mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[#475569]">
            Aivory Suite: Paper, Sheet, Calendar, Drive, and e-Sign for everyone at one price per team.
          </p>
        </div>

        <ul className="mt-12 grid list-none grid-cols-1 items-center gap-4 p-0 md:grid-cols-3 md:gap-5">
          {SUITE_PRODUCTS.map((plan) => {
            const highlight = plan.people === HIGHLIGHT_PEOPLE;
            return (
              <li
                key={plan.id}
                className={`flex flex-col rounded-[20px] border p-7 ${
                  highlight ? 'border-[#0f172a] bg-white shadow-[0_24px_48px_-24px_rgba(15,23,42,0.28)]' : 'border-[#e2e8f0] bg-[#f8fafc]'
                }`}
              >
                <h3 className="text-[16px] font-semibold">Up to {plan.people} people</h3>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="text-[40px] font-bold leading-none tracking-[-0.03em] tabular-nums">{formatUsd(plan.price)}</span>
                  <span className="text-[15px] text-[#64748b]">/ month</span>
                </p>
                <ul className="mt-6 list-none space-y-2.5 p-0 text-[14px] text-[#334155]">
                  {[
                    `${plan.storageGb} GB shared team storage`,
                    'Paper, Sheet, Calendar & Drive',
                    'Aivory e-Sign & public /verify',
                    '14 currencies & multi-region tax',
                  ].map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/checkout/${plan.id}`}
                  aria-label={`Choose the plan for up to ${plan.people} people`}
                  className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${
                    highlight
                      ? 'bg-[#0f172a] text-white hover:bg-[#1e293b]'
                      : 'border border-[#cbd5e1] bg-white text-[#0f172a] hover:bg-[#f1f5f9]'
                  }`}
                >
                  Choose plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
