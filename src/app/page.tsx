import Navbar from '@/components/home/Navbar';
import HeroSection from '@/components/home/HeroSection';
import Footer from '@/components/Footer';
import ScrollRevealProvider from '@/components/home/ScrollRevealProvider';
import { AmbientBackground } from '@/components/ui/AmbientBackground';
import ProofStripSection from '@/components/home/landing/ProofStripSection';
import OperatingCycleSection from '@/components/home/landing/OperatingCycleSection';
import PlatformArchitectureSection from '@/components/home/landing/PlatformArchitectureSection';
import GovernanceSection from '@/components/home/landing/GovernanceSection';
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

        <div id="landing-bands" className={`${styles.landing} ${styles.airy} no-word-split`}>
          <SectionReveal rootId="landing-bands" />
          {/* Section 2 — Proof strip (Client logos + NVIDIA) */}
          <ProofStripSection />
          {/* Section 3 — Every product, with Suite and Mail up close */}
          <PlatformArchitectureSection />
          {/* Section 4 — How it works: where to start */}
          <OperatingCycleSection />
          {/* Section 5 — Privacy, approvals and connected systems */}
          <GovernanceSection />
          {/* Section 6 — Pricing: the platform, then Mail and Suite */}
          <LandingPricing compact />
          {/* Section 7 — Closing CTA + FAQ */}
          <ClosingCTA />
        </div>

        {/* Section 8 — Footer signature & hidden scraper honeypot */}
        <Footer landingAmbient />
      </section>
    </main>
  );
}
