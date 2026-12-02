import Navbar from '@/components/home/Navbar';
import HeroSection from '@/components/home/HeroSection';
import Footer from '@/components/Footer';
import ScrollRevealProvider from '@/components/home/ScrollRevealProvider';
import { AmbientBackground } from '@/components/ui/AmbientBackground';
import ProofStripSection from '@/components/home/landing/ProofStripSection';
import OperatingCycleSection from '@/components/home/landing/OperatingCycleSection';
import PlatformArchitectureSection from '@/components/home/landing/PlatformArchitectureSection';
import PromoVideoSection from '@/components/home/landing/PromoVideoSection';
import AtAnyScaleSection from '@/components/home/landing/AtAnyScaleSection';
import GovernanceSection from '@/components/home/landing/GovernanceSection';
import ImpactStudiesSection from '@/components/home/landing/ImpactStudiesSection';
import LandingPricing from '@/components/home/landing/LandingPricing';
import ClosingCTA from '@/components/home/landing/ClosingCTA';
import { CtaCursor } from '@/components/ui/CtaCursor';
import SectionReveal from '@/components/home/landing/SectionReveal';
import styles from '@/components/home/landing/landing.module.css';
import { JsonLd, buildHomePageGraph, siteUrlFromHeaders } from '@/lib/seo';

export default function HomePage() {
  const siteUrl = siteUrlFromHeaders();

  return (
    <main className="relative">
      <JsonLd data={buildHomePageGraph(siteUrl)} />
      <ScrollRevealProvider />
      <section style={{ padding: 0 }} className="relative isolate z-[1] bg-[#03141b]">
        <AmbientBackground className="fixed inset-0 z-0" />

        <Navbar inPlace />
        <CtaCursor />
        {/* Section 1 (Hero) + Section 2 (Proof strip directly under hero) */}
        <HeroSection />

        <div id="landing-bands" className={`${styles.landing} no-word-split`}>
          <SectionReveal rootId="landing-bands" />
          {/* Section 2 — Proof strip (Client logos + NVIDIA, Product Hunt, SaaSHub) */}
          <ProofStripSection />
          {/* Section 3 — Operating cycle */}
          <OperatingCycleSection />
          {/* Section 4 — Platform architecture (3 products, 1 governance layer + Aether & Cervo highlights) */}
          <PlatformArchitectureSection />
          {/* Product walkthrough film */}
          <PromoVideoSection />
          {/* Section 5 — At Any Scale */}
          <AtAnyScaleSection />
          {/* Section 6 — Security and governance */}
          <GovernanceSection />
          {/* Section 7 — Impact Studies (Sample AI Readiness Report fallback) */}
          <ImpactStudiesSection />
          {/* Section 8 — Pricing (Currency toggle kept, free vs paid & credits explained) */}
          <LandingPricing />
          {/* Section 9 — Closing CTA + FAQ */}
          <ClosingCTA />
        </div>

        {/* Section 9 — Footer signature & hidden scraper honeypot */}
        <Footer landingAmbient />
      </section>
    </main>
  );
}
