import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import ImpactStudiesSection from '@/components/home/landing/ImpactStudiesSection';
import s from '@/components/home/landing/landing.module.css';

export const metadata: Metadata = {
  title: 'Strategy & Diagnostic — Aivory Aether | Aivory',
  description:
    'Assess operational maturity across 6 dimensions, rank bottlenecks, and turn insights into an executable AI transformation blueprint and roadmap.',
  alternates: { canonical: '/product/strategy' },
};

export default function ProductStrategyPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">

        <HeroSection
          eyebrow="01 · Aivory Aether"
          suiteLabel="Strategy & Diagnostic"
          title="From Operational Clarity to an Executable Roadmap"
          subtitle="Assess how your business operates today, pinpoint the highest-leverage bottlenecks, and sequence AI initiatives with measurable ROI."
        />

        <ProductCategoryNav />

        {/* Aivory Aether Lockup & Overview */}
        <section
          className="bg-[#f5f6f7] text-[#0f1f26] pt-10 pb-6"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
            <img
              src="/landing/aether/aivory-aether-black.svg"
              alt="Aivory Aether"
              width={421}
              height={40}
              className="h-8 w-auto object-contain"
            />
          </div>
        </section>

        <CategoryFeatureBlock
          id="analysis"
          eyebrow="01 · Discover"
          title="Business Operations Analysis"
          description="Aivory Aether learns your business before it asks a single question — scoring Strategy, Data, Process, People, Governance, and Security to surface the leaks costing the most time."
          bullets={[
            '15-checkpoint operational maturity diagnostic',
            'Industry median benchmarking across 6 core dimensions',
            'Ranked list of bottlenecks with estimated time & cost impact',
          ]}
          visual={
            <div className={`${s.hwCard} ${s.aeA}`} data-ae="teal">
              <div className={s.hwMock} aria-hidden="true">
                <div className={s.aeSource}>
                  <span className={s.aeLive} />
                  <span>Reading northwind-logistics.com</span>
                  <span className={s.aeBar}><i /></span>
                </div>
                <dl className={s.aeProfile}>
                  <div><dt>Industry</dt><dd>Freight forwarding</dd></div>
                  <div><dt>Team</dt><dd>40 people</dd></div>
                </dl>
                <div className={s.aeTools}>
                  <span data-c="violet">Odoo</span>
                  <span data-c="red">Gmail</span>
                  <span data-c="green">Sheets</span>
                </div>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="blueprint"
          eyebrow="02 · Design"
          title="Transformation Blueprint"
          description="Every next question adapts to your last answer — turning diagnostic insights into a prioritised target architecture with clear KPIs and human approval gates."
          bullets={[
            'Adaptive questioning tailored to your tools and team size',
            'Prioritised automation backlog ranked by ROI & readiness',
            'Clear KPI targets for cycle time and manual effort reduction',
          ]}
          reverse
          visual={
            <div className={`${s.hwCard} ${s.aeB}`} data-ae="peach">
              <div className={s.hwMock} aria-hidden="true">
                <ol className={s.aePath}>
                  <li data-done>Profile</li>
                  <li data-on>Approvals</li>
                  <li>Costs</li>
                  <li>Plan</li>
                </ol>
                <div className={s.aeEcho}>Invoices wait about 3 days for approval</div>
                <div className={s.aeAsk}>
                  <span className={s.aeOrb} />
                  Who signs them off today, and in which app?
                </div>
                <div className={s.aeChips}>
                  <span data-sel>✓ Finance lead, by email</span>
                  <span>Owner, in Odoo</span>
                  <span>Nobody owns it</span>
                </div>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="roadmap"
          eyebrow="03 · Plan"
          title="Transformation Roadmap"
          description="Leave with a plan you can act on — not a chat log. Review your ranked automations, estimated weekly hours saved, and launch straight into Workflow Builder."
          bullets={[
            'Phased delivery milestones with acceptance criteria',
            'Estimated hours saved and cycle-time targets per workflow',
            'Ready to hand directly into Workflow Builder',
          ]}
          visual={
            <div className={`${s.hwCard} ${s.aeC}`} data-ae="indigo">
              <div className={s.aePlanWrap} aria-hidden="true">
                <div className={`${s.hwMock} ${s.aePlanCard}`}>
                  <div className={s.aePlanHead}>
                    Your plan<small>Built from 18 answers</small>
                  </div>
                  <ol className={s.aePlan}>
                    <li><b data-c="blue">1</b><span>Match invoices to POs in Odoo</span><em>12 h/week</em></li>
                    <li><b data-c="orange">2</b><span>Route approvals over $500 to Finance</span><em>3 days → 4 h</em></li>
                    <li><b data-c="green">3</b><span>Chase late payers automatically</span><em>DSO −9 days</em></li>
                  </ol>
                </div>
                <div className={`${s.hwMock} ${s.aeReady}`}>
                  <b>Blueprint ready</b>
                  <small>3 automations, ranked by impact</small>
                  <span className={s.aeReadyBtn}>Open blueprint</span>
                </div>
              </div>
            </div>
          }
        />

        <div className="bg-[#f5f6f7] text-[#0f1f26] [&>section]:!bg-transparent">
          <ImpactStudiesSection />
        </div>

        <ProductClosingCTA
          secondaryCta={{ label: 'Explore Workflow & Console', href: '/product/workflow' }}
        />
      </main>
      <Footer />
    </div>
  );
}
