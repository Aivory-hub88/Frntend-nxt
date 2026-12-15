import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import WorkflowBuilderDemo from '@/components/home/landing/WorkflowBuilderDemo';
import LandingCta from '@/components/home/landing/LandingCta';
import { GlassCard } from '@/components/liquid-glass';
import s from '@/components/home/landing/landing.module.css';

export const metadata: Metadata = {
  title: 'Workflow & Console — No-Code Automation',
  description:
    'Describe workflows in plain language, deploy to n8n, connect 100+ business apps, and monitor governed AI runs from the Operations Console.',
  alternates: { canonical: '/product/workflow' },
};

const TEMPLATE_BLUEPRINTS = [
  { name: 'Lead Qualification & CRM Routing', dept: 'Sales', flow: 'Form → BANT Score → HubSpot' },
  { name: 'Overdue Invoice Chasing', dept: 'Finance', flow: 'ERP Trigger → Draft → Approval' },
  { name: 'Inbound Support Ticket Triage', dept: 'Support', flow: 'Email / WhatsApp → Classify → Reply' },
  { name: 'Document Parsing & PO Sync', dept: 'Operations', flow: 'PDF → Extract → Odoo / ERP' },
  { name: 'Weekly Executive Digest', dept: 'Leadership', flow: 'Metrics → Summarize → Slack' },
];

const INTEGRATIONS: Array<{ name: string; icon: string; tint?: string }> = [
  { name: 'Slack', icon: '/integrations/icons/slack.svg' },
  { name: 'Gmail', icon: '/integrations/icons/gmail.svg' },
  { name: 'HubSpot', icon: '/integrations/icons/hubspot-svgrepo-com.svg', tint: '#ff7a59' },
  { name: 'Notion', icon: '/integrations/icons/notion.svg' },
  { name: 'Salesforce', icon: '/integrations/icons/salesforce.svg' },
  { name: 'GitHub', icon: '/integrations/icons/github.svg' },
  { name: 'WhatsApp', icon: '/integrations/icons/whatsapp.svg' },
  { name: 'Telegram', icon: '/integrations/icons/telegram.svg' },
  { name: 'Jira', icon: '/integrations/icons/jira.svg' },
  { name: 'Linear', icon: '/integrations/icons/linear.svg' },
  { name: 'Stripe', icon: '/integrations/icons/stripe-v2-svgrepo-com.svg', tint: '#635bff' },
  { name: 'Zendesk', icon: '/integrations/icons/zendesk.svg', tint: '#03363d' },
];

export default function ProductWorkflowPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">

        <HeroSection
          eyebrow="02 · Workflow & Console"
          suiteLabel="Automation Platform"
          title="Describe a Workflow. Deploy It to Production."
          subtitle="Turn plain-language instructions into governed n8n workflows, connect your existing tools, and monitor every execution from one console."
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="console"
          eyebrow="04 · Control"
          title="Operations Console"
          description="A unified executive workspace for monitoring live operations, reviewing flagged items, assigning owners, and approving workflow runs before external actions fire."
          bullets={[
            'Natural-language operational queries across connected tools',
            'Approval queues grouped by owner and business impact',
            'Full execution logs and audit trail per run',
          ]}
          visual={
            <div className={`${s.hwCard} ${s.aeD}`} data-ae="sage">
              <div className={s.hwDeploy} aria-hidden="true">
                <div className={`${s.hwMock} ${s.hwApprove}`}>
                  <div className={s.hwApproveTop}>
                    <img
                      className={s.hwAv}
                      src="/landing/agents/finance_invoice_ops.webp"
                      alt=""
                      width={40}
                      height={40}
                    />
                    <div>
                      <b>Refund over $500</b>
                      <small>Requested by Finance agent</small>
                    </div>
                    <span className={s.hwChip}>Needs approval</span>
                  </div>
                  <div className={s.hwBtns}>
                    <span data-p>Approve</span>
                    <span>Decline</span>
                  </div>
                </div>
                <ol className={`${s.hwMock} ${s.hwAudit}`}>
                  <li><i />Finance agent drafted the refund<small>09:41</small></li>
                  <li><i />Sent to Finance lead for approval<small>09:41</small></li>
                  <li><i data-ok />Approved and posted to Odoo<small>09:43</small></li>
                </ol>
              </div>
            </div>
          }
        />

        <section
          id="builder"
          className="scroll-mt-36 bg-[#f5f6f7] text-[#0f1f26]"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-12 md:py-20 lg:px-24">
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f1f26]/50">
                05 · Build
              </p>
              <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.025em] md:text-[40px]">
                Workflow Builder
              </h2>
              <p className="mt-4 text-[16px] font-light leading-[1.7] text-[#0f1f26]/70">
                Say it, and it builds. Describe a trigger, AI reasoning step, and human approval
                gate in plain English — then deploy straight to your n8n instance with zero lock-in. Aivory is also a{' '}
                <a
                  href="https://n8n.io/integrations/aivory/"
                  target="_blank"
                  rel="noopener"
                  className="underline decoration-[#0f1f26]/30 underline-offset-4 hover:decoration-[#0f1f26]"
                >
                  verified node on n8n
                </a>
                .
              </p>
            </div>
            <WorkflowBuilderDemo />
          </div>
        </section>

        <CategoryFeatureBlock
          id="templates"
          eyebrow="Template Library"
          title="Pre-Built Operational Flows"
          description="Start from proven workflow blueprints for invoice chasing, lead qualification, ticket triage, and weekly executive summaries — then customize in minutes."
          bullets={[
            'Ready-to-deploy templates across Finance, Sales, Support, and Ops',
            'Pre-wired human approval gates and error alerts',
          ]}
          visual={
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/55">
                  Production Blueprints
                </span>
                <span className="font-mono text-[11px] text-[#0f1f26]/45">n8n · Ready to deploy</span>
              </div>

              <div className="divide-y divide-black/[0.06]">
                {TEMPLATE_BLUEPRINTS.map((bp) => (
                  <div
                    key={bp.name}
                    className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 transition-colors hover:bg-black/[0.02]"
                  >
                    <div>
                      <div className="text-[14.5px] font-medium text-[#0f1f26]">{bp.name}</div>
                      <div className="mt-0.5 font-mono text-[11.5px] text-[#0f1f26]/50">
                        {bp.flow}
                      </div>
                    </div>
                    <span className="text-[12px] font-medium text-[#0f1f26]/55">{bp.dept}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/[0.07] px-6 py-5">
                <LandingCta href="/templates/lead-qualification" ghost>
                  View Lead Qualification Template
                </LandingCta>
              </div>
            </GlassCard>
          }
        />

        <CategoryFeatureBlock
          id="integrations"
          eyebrow="App Integrations"
          title="Connect 100+ Business Apps"
          description="Sync conversations, tickets, CRM records, and documents across your existing stack — with scoped credentials and role-based access."
          bullets={[
            'Native connectors for Slack, Gmail, HubSpot, Salesforce, Notion, Odoo, and more',
            'Custom HTTP API & MCP server support for internal systems',
          ]}
          reverse
          visual={
            <div className="grid grid-cols-3 gap-3 rounded-[24px] border border-black/[0.07] bg-white/85 p-6 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)] sm:grid-cols-4">
              {INTEGRATIONS.map((app) => (
                <div
                  key={app.name}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4"
                >
                  {app.tint ? (
                    <span
                      role="img"
                      aria-label={app.name}
                      className="h-6 w-6 block"
                      style={{
                        backgroundColor: app.tint,
                        WebkitMaskImage: `url(${app.icon})`,
                        maskImage: `url(${app.icon})`,
                        WebkitMaskRepeat: 'no-repeat',
                        maskRepeat: 'no-repeat',
                        WebkitMaskPosition: 'center',
                        maskPosition: 'center',
                        WebkitMaskSize: 'contain',
                        maskSize: 'contain',
                      }}
                    />
                  ) : (
                    <img
                      src={app.icon}
                      alt={app.name}
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  )}
                  <span className="text-[12px] text-[#0f1f26]/75">{app.name}</span>
                </div>
              ))}
            </div>
          }
        />

        <ProductClosingCTA
          secondaryCta={{ label: 'Explore Cervo AI Agents', href: '/product/agents' }}
        />
      </main>
      <Footer />
    </div>
  );
}
