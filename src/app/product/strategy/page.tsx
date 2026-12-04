import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import {
  DiagnosticAnimation,
  BlueprintAnimation,
  RoadmapAnimation,
} from '@/components/product/OperationalFrameworkScenes';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'Strategy & Diagnostic — Aivory Aether | Aivory',
  description:
    'Assess operational maturity across 6 dimensions, rank bottlenecks, and turn insights into an executable AI transformation blueprint and roadmap.',
  alternates: { canonical: '/product/strategy' },
};

export default function ProductStrategyPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="01 · Aivory Aether"
          suiteLabel="Strategy & Diagnostic"
          title="From Operational Clarity to an Executable Roadmap"
          subtitle="Assess how your business operates today, pinpoint the highest-leverage bottlenecks, and sequence AI initiatives with measurable ROI."
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="analysis"
          eyebrow="01 · Discover"
          title="Business Operations Analysis"
          description="Every successful transformation begins with operational clarity. Score your company across Strategy, Data, Process, People, Governance, and Security — and see which leaks cost the most time."
          bullets={[
            '15-checkpoint operational maturity diagnostic',
            'Industry median benchmarking across 6 core dimensions',
            'Ranked list of bottlenecks with estimated impact',
          ]}
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d0f] p-3 shadow-xl">
              <DiagnosticAnimation />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="blueprint"
          eyebrow="02 · Design"
          title="Transformation Blueprint"
          description="Turn diagnostic findings into a target architecture. Prioritise workflows, map data layers, and define exactly which AI agents and human approval gates belong in each process."
          bullets={[
            'Prioritised automation backlog ranked by ROI & readiness',
            '4-layer target architecture: Capture, Enrich, Decide, Act',
            'Clear KPI targets for cycle time and manual effort reduction',
          ]}
          reverse
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d0f] p-3 shadow-xl">
              <BlueprintAnimation />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="roadmap"
          eyebrow="03 · Plan"
          title="Transformation Roadmap"
          description="Move from strategy to delivery with a phased 9-week implementation plan — from Foundation and Pilot to Scale and Optimise — with documented risk controls at every milestone."
          bullets={[
            'Phased delivery milestones with acceptance criteria',
            'Risk controls and governance checkpoints built in',
            'Ready to hand directly into Workflow Builder',
          ]}
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d0f] p-3 shadow-xl">
              <RoadmapAnimation />
            </div>
          }
        />

        <section
          className="border-t border-black/10 bg-[#E4E6E8] py-14 text-[#11110f]"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto flex max-w-[1480px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center md:px-12 lg:px-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/55">
                Free Diagnostic
              </p>
              <h3 className="mt-2 text-[26px] font-light tracking-[-0.02em]">
                Run a free diagnostic on your business in 3 minutes
              </h3>
            </div>
            <Link
              href="/free-diagnostic"
              className="inline-flex items-center gap-2 rounded-full bg-[#11110f] px-6 py-3 text-[14px] font-medium text-white no-underline transition-opacity hover:opacity-90"
            >
              <span>Check My Business</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Explore Workflow & Console', href: '/product/workflow' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
