import Link from 'next/link';
import { SUITE_PRODUCTS, formatUsd } from '@/lib/pricing';

/** The three Aivory Suite prices. Everything is included in each, so only the size differs. */
export function SuitePlans() {
  return (
    <section
      id="plans"
      className="scroll-mt-36 bg-[#f5f6f7] text-[#0f1f26]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-12 md:py-20 lg:px-24">
        <h2 className="text-[32px] font-light leading-[1.16] tracking-[-0.025em] md:text-[40px]">
          One Price for the Whole Team
        </h2>
        <p className="mt-4 max-w-[58ch] text-[16px] font-light leading-[1.7] text-[#0f1f26]/70">
          Every plan has Sheet, Paper, Drive, Calendar, and the PDF editor. Choose the size of your team, pay, and add people by
          their email address.
        </p>

        <ul className="mt-10 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3 md:gap-5">
          {SUITE_PRODUCTS.map((plan) => (
            <li key={plan.id} className="flex flex-col rounded-[24px] bg-white p-7 md:p-8">
              <h3 className="text-[17px] font-semibold tracking-[-0.01em]">Up to {plan.people} people</h3>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-[48px] font-light leading-none tracking-[-0.04em] tabular-nums">
                  {formatUsd(plan.price)}
                </span>
                <span className="text-[15px] text-[#0f1f26]/65">a month for the team</span>
              </p>
              <p className="mt-4 text-[15px] text-[#0f1f26]/75">{plan.storageGb} GB of storage to share</p>
              <Link
                href={`/checkout/${plan.id}`}
                aria-label={`Choose the plan for up to ${plan.people} people`}
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-[#0f1f26] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#24363e]"
              >
                Choose this plan
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[72ch] text-[14.5px] font-light leading-[1.7] text-[#0f1f26]/70">
          You pay for one month at a time, and it does not renew by itself. When a plan ends, your files stay yours to
          open, export, and delete. People outside your team can read and comment on what you share with them. Aivory Mail
          is sold separately.
        </p>
      </div>
    </section>
  );
}
