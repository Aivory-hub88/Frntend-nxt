import { PlanCardsSection } from '@/components/product/PlanCardsSection';
import { SUITE_PRODUCTS, formatUsd } from '@/lib/pricing';

/** The middle plan is the one drawn forward. */
const HIGHLIGHT_PEOPLE = 10;

/** Aivory Suite prices on the product overview. Same figures as /product/suite, from lib/pricing. */
export function SuiteTeamPricing() {
  return (
    <PlanCardsSection
      id="suite-pricing"
      title="Simple team pricing"
      intro="Aivory Suite: Paper, Sheet, Calendar, Drive, and e-Sign for everyone at one price per team."
      plans={SUITE_PRODUCTS.map((plan) => ({
        id: plan.id,
        name: `Up to ${plan.people} people`,
        price: formatUsd(plan.price),
        features: [
          `${plan.storageGb} GB shared team storage`,
          'Paper, Sheet, Calendar & Drive',
          'Aivory e-Sign & public /verify',
          '14 currencies & multi-region tax',
        ],
        cta: 'Choose plan',
        ctaLabel: `Choose the plan for up to ${plan.people} people`,
        href: `/checkout/${plan.id}`,
        highlight: plan.people === HIGHLIGHT_PEOPLE,
      }))}
    />
  );
}
