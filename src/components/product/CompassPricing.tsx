import { PlanCardsSection } from '@/components/product/PlanCardsSection';
import { COMPASS_PLANS } from '@/lib/compass-plans';
import { formatUsd } from '@/lib/pricing';

export function CompassPricing({ beforeFilm = false }: { beforeFilm?: boolean }) {
  return (
    <PlanCardsSection
      id="compass-pricing"
      title="Aivory Compass pricing"
      intro="Reports and answers from the databases, sheets and files you already have."
      marker="dot"
      beforeFilm={beforeFilm}
      plans={COMPASS_PLANS.map((plan) => ({
        ...plan,
        price: formatUsd(plan.price),
        cta: 'Get started',
        ctaLabel: `Get started with Compass ${plan.name}`,
        href: `/contact?plan=${plan.id}`,
      }))}
    />
  );
}
