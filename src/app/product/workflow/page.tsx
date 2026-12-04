import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ConsoleAnimation } from '@/components/product/OperationalFrameworkScenes';
import { WorkflowAnimation } from '@/components/product/WorkflowCanvasAnimation';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'Workflow & Console — No-Code Automation | Aivory',
  description:
    'Describe workflows in plain language, deploy to n8n, connect 100+ business apps, and monitor governed AI runs from the Operations Console.',
  alternates: { canonical: '/product/workflow' },
};

const TEMPLATE_TAGS = [
  'EMAIL TRIAGE',
  'LEAD ROUTING',
  'DOC PARSING',
  'ALERTS',
  'ANALYTICS',
  'CHATBOT',
  'INVOICE',
  'CRM SYNC',
  'SCHEDULER',
];

const INTEGRATIONS = [
  { name: 'Slack', icon: '/integrations/icons/slack.svg' },
  { name: 'Gmail', icon: '/integrations/icons/gmail.svg' },
  { name: 'HubSpot', icon: '/integrations/icons/hubspot-svgrepo-com.svg' },
  { name: 'Notion', icon: '/integrations/icons/notion.svg' },
  { name: 'Salesforce', icon: '/integrations/icons/salesforce.svg' },
  { name: 'GitHub', icon: '/integrations/icons/github.svg' },
  { name: 'WhatsApp', icon: '/integrations/icons/whatsapp.svg' },
  { name: 'Telegram', icon: '/integrations/icons/telegram.svg' },
  { name: 'Jira', icon: '/integrations/icons/jira.svg' },
  { name: 'Linear', icon: '/integrations/icons/linear.svg' },
  { name: 'Stripe', icon: '/integrations/icons/stripe-v2-svgrepo-com.svg' },
  { name: 'Zendesk', icon: '/integrations/icons/zendesk.svg' },
];

export default function ProductWorkflowPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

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
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d0f] p-3 shadow-xl">
              <ConsoleAnimation />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="builder"
          eyebrow="05 · Build"
          title="Workflow Builder"
          description="Say it, and it builds. Describe a trigger, AI reasoning step, and human approval gate in plain English — preview, validate, and deploy straight to your n8n instance."
          bullets={[
            'Aivory Copilot generates and validates nodes automatically',
            'Built-in Preview Mode and Execution Logs before activation',
            'Zero vendor lock-in: inspect and edit in n8n anytime',
          ]}
          reverse
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#0b0d0f] p-3 shadow-xl">
              <WorkflowAnimation />
            </div>
          }
        />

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
            <div className="rounded-2xl border border-black/10 bg-white/80 p-8">
              <div className="flex flex-wrap gap-2.5">
                {TEMPLATE_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/15 bg-[#E4E6E8] px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-[#11110f]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 border-t border-black/10 pt-5">
                <Link
                  href="/templates/lead-qualification"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#11110f] no-underline hover:opacity-75"
                >
                  <span>View Lead Qualification Template</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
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
            <div className="grid grid-cols-3 gap-3 rounded-2xl border border-black/10 bg-white/80 p-6 sm:grid-cols-4">
              {INTEGRATIONS.map((app) => (
                <div
                  key={app.name}
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border border-black/10 bg-[#E4E6E8]/70 p-4"
                >
                  <img
                    src={app.icon}
                    alt={app.name}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                  <span className="text-[12px] text-black/75">{app.name}</span>
                </div>
              ))}
            </div>
          }
        />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Explore Cervo AI Agents', href: '/product/agents' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
