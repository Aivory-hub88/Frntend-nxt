import LandingPricing from '@/components/home/landing/LandingPricing';
import styles from '@/components/home/landing/landing.module.css';

// The pricing page is the landing page's pricing band, so the two cannot drift apart.
export default function PricingClientWrapper({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  return (
    <div className={`${styles.landing} no-word-split`}>
      <LandingPricing headingAs={headingAs} />
    </div>
  );
}
