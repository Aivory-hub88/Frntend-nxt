import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'Cervo AI Agents — Autonomous Business Teammates | Aivory',
  description:
    'Deploy governed AI agents across WhatsApp, Slack, Email, and your CRM. Generalist, Ticket Ops, Leads Qualifier, and role-based agents.',
  alternates: { canonical: '/product/agents' },
};

const AGENT_ROSTER = [
  {
    name: 'Lex',
    role: 'Leads Qualifier',
    img: '/landing/agents/leads_qualifier.webp',
    summary: 'Scores inbound leads with BANT in under 5 seconds and books qualified calls.',
  },
  {
    name: 'Aira',
    role: 'Chief of Staff',
    img: '/landing/agents/chief_of_staff.webp',
    summary: 'Summarizes cross-team updates, flags blockers, and coordinates follow-ups.',
  },
  {
    name: 'Finn',
    role: 'Finance & Invoice Ops',
    img: '/landing/agents/finance_invoice_ops.webp',
    summary: 'Matches POs, drafts overdue reminders, and routes approvals to finance owners.',
  },
  {
    name: 'Support',
    role: 'Ticket Ops Agent',
    img: '/landing/agents/customer_service.webp',
    summary: 'Triages inbound WhatsApp, Telegram, and Email tickets with full context.',
  },
];

const ROLES = [
  'Finance',
  'Sales',
  'Operations',
  'Support',
  'People',
  'Procurement',
  'Marketing',
  'Researcher',
  'Analytics',
];

export default function ProductAgentsPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="03 · Aivory Cervo"
          suiteLabel="Autonomous Agents"
          title="Agents That Work Like Teammates"
          subtitle="Cervo agents answer in chat, execute the workflows you approved, and log every action with human-in-the-loop governance."
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="generalist"
          eyebrow="Generalist AI Agent"
          title="One Agent Carrying Every Toolkit"
          description="Deployed directly inside WhatsApp, Slack, Microsoft Teams, and Email — Cervo triages requests, looks up live records, and updates your CRM 24/7."
          bullets={[
            'Multilingual out of the box with zero extra configuration',
            'Grounded in your connected documents, CRM, and ERP',
            'Escalates edge cases to human owners with full context',
          ]}
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white/80 p-4">
              <img
                src="/landing/cervo-team.webp"
                alt="Cervo AI Agent Team"
                className="w-full rounded-xl object-cover"
              />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="ticket-ops"
          eyebrow="Ticket Ops Agent"
          title="Resolve Inbound Support Faster"
          description="Triage inbound tickets across WhatsApp, Telegram, and Email automatically — classify urgency, pull order or account history, and draft responses for quick sign-off."
          bullets={[
            'Unified intake across WhatsApp, Telegram, and Email',
            'Automatic order lookup, status updates, and escalation routing',
          ]}
          reverse
          visual={
            <div className="rounded-2xl border border-black/10 bg-[#0b0d0f] p-7 text-white">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-white/50">
                <span>Active · WhatsApp · Telegram · Email</span>
                <span className="text-[#4ade80]">Resolved</span>
              </div>
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[13px] text-white/60">WhatsApp · Customer Support</p>
                <p className="mt-1.5 text-[15px] text-white">
                  &ldquo;Hi, I need help with my order #4821&rdquo;
                </p>
              </div>
              <div className="mt-3 rounded-xl border border-[#3a63ff]/40 bg-[#3a63ff]/10 p-4">
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#93c5fd]">
                  Aivory Agent
                </p>
                <p className="mt-1.5 text-[15px] text-white/90">
                  Order #4821 found. Status: shipped. ETA: Tomorrow. Tracking link sent.
                </p>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="leads-qualifier"
          eyebrow="Leads Qualifier Agent"
          title="Qualify Inbound Leads in Under 5 Seconds"
          description="Evaluate every inbound inquiry on Budget, Authority, Need, and Timeline — update your CRM, enroll nurture sequences, or book qualified prospects straight onto sales calendars."
          bullets={[
            'Instant BANT scoring across forms, LinkedIn, and email',
            'Automatic CRM tagging and calendar routing for qualified leads',
          ]}
          visual={
            <div className="grid grid-cols-2 gap-4">
              {AGENT_ROSTER.map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-2xl border border-black/10 bg-white/80 p-5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={agent.img}
                      alt={agent.name}
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-[15px] font-medium text-[#11110f]">{agent.name}</div>
                      <div className="text-[12px] text-black/55">{agent.role}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-[13.5px] font-light leading-relaxed text-black/70">
                    {agent.summary}
                  </p>
                </div>
              ))}
            </div>
          }
        />

        <CategoryFeatureBlock
          id="roles"
          eyebrow="Role-Based Agents"
          title="Purpose-Built Across Every Department"
          description="Deploy specialized agent roles with scoped permissions and pre-configured toolkits — from Finance and Procurement to People and Analytics."
          reverse
          visual={
            <div className="flex flex-wrap gap-2.5 rounded-2xl border border-black/10 bg-white/80 p-7">
              {ROLES.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-black/15 bg-[#E4E6E8] px-4 py-2 text-[13.5px] font-medium text-[#11110f]"
                >
                  {role}
                </span>
              ))}
            </div>
          }
        />

        <CategoryFeatureBlock
          id="mcp"
          eyebrow="MCP & Connectors"
          title="Model Context Protocol Built In"
          description="Connect Cervo agents to internal APIs, databases, and third-party SaaS using standardized MCP servers with role-scoped credentials and rate limits."
          visual={
            <div className="flex items-center gap-6 rounded-2xl border border-black/10 bg-[#0b0d0f] p-8 text-white">
              <img
                src="/landing/mcp.svg"
                alt="MCP"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0"
              />
              <div>
                <div className="text-[18px] font-medium">Standardized Tool Access</div>
                <p className="mt-1.5 text-[14.5px] font-light text-white/70">
                  Every tool call is authenticated, logged, and gated by workspace role policies.
                </p>
              </div>
            </div>
          }
        />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Explore Aivory Workspace', href: '/product/workspace' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
