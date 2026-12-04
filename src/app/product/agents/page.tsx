import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import GrainBanner, { PALETTES } from '@/components/home/landing/GrainBanner';
import s from '@/components/home/landing/landing.module.css';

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
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">

        <HeroSection
          eyebrow="03 · Aivory Cervo"
          suiteLabel="Autonomous Agents"
          title="Agents That Work Like Teammates"
          subtitle="Cervo agents answer in chat, execute the workflows you approved, and log every action with human-in-the-loop governance."
        />

        <ProductCategoryNav />

        {/* Composite Cervo Flora Banner */}
        <section
          id="generalist"
          className="scroll-mt-36 bg-[#f5f6f7] text-[#0f1f26] pt-8 pb-14 md:pt-12 md:pb-18"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
            <div
              className={`${s.fb} ${s.fbCervo} !mt-0`}
              role="img"
              aria-label="Aivory Cervo: a team of AI agents, each with its own brain, memory and computer"
            >
              <i className={`${s.fbGlow} ${s.g1}`} />
              <i className={`${s.fbGlow} ${s.g2}`} />
              <i className={`${s.fbGlow} ${s.g3}`} />
              <GrainBanner
                staticOnly
                palette={PALETTES.ember}
                lockup="/landing/brand/cervo-lockup.svg"
                lockupWidth={38.5}
                lockupRatio={664 / 78}
                copy={
                  <>
                    A team of AI agents,
                    <br />
                    each with its own brain,
                    <br />
                    memory and computer
                  </>
                }
              />
              <img
                className={s.fbPeople}
                src="/landing/cervo-team.webp?v=3"
                alt="Cervo AI Agent Team"
                width={1600}
                height={739}
              />
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  01 · Generalist AI Agent
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Deployed inside WhatsApp, Slack, Microsoft Teams, and Email — Cervo triages
                  requests, looks up live records, and updates your CRM 24/7.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  02 · Multilingual by Default
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Every Cervo agent speaks multiple languages natively with zero extra
                  configuration.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  03 · Grounded &amp; Escalatable
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Grounded in your connected documents, CRM, and ERP — escalating edge cases to
                  human owners with full context.
                </p>
              </div>
            </div>
          </div>
        </section>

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
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#0f1f26]/55">
                <span>Active · WhatsApp · Telegram · Email</span>
                <span className="rounded-full bg-[#17c270]/15 px-2.5 py-0.5 font-semibold text-[#0e6b5e]">
                  Resolved
                </span>
              </div>
              <div className="mt-5 rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4">
                <p className="text-[12.5px] font-medium text-[#0f1f26]/60">
                  WhatsApp · Customer Support
                </p>
                <p className="mt-1.5 text-[15px] text-[#0f1f26]">
                  &ldquo;Hi, I need help with my order #4821&rdquo;
                </p>
              </div>
              <div className="mt-3 rounded-2xl border border-[#3a63ff]/20 bg-[#3a63ff]/[0.06] p-4">
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#284ec9]">
                  Aivory Agent
                </p>
                <p className="mt-1.5 text-[15px] text-[#0f1f26]/90">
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AGENT_ROSTER.map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-[24px] border border-black/[0.07] bg-white/85 p-5 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]"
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
                      <div className="text-[15px] font-medium text-[#0f1f26]">{agent.name}</div>
                      <div className="text-[12px] text-[#0f1f26]/55">{agent.role}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-[13.5px] font-light leading-relaxed text-[#0f1f26]/70">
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
            <div className="flex flex-wrap gap-2.5 rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              {ROLES.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-black/[0.08] bg-[#f5f6f7] px-4 py-2 text-[13.5px] font-medium text-[#0f1f26]"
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
            <div className="flex items-center gap-6 rounded-[24px] border border-black/[0.07] bg-white/85 p-8 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0f1f26]">
                <img
                  src="/landing/mcp.svg"
                  alt="MCP"
                  width={36}
                  height={36}
                  className="h-9 w-9"
                />
              </div>
              <div>
                <div className="text-[18px] font-medium text-[#0f1f26]">
                  Standardized Tool Access
                </div>
                <p className="mt-1.5 text-[14.5px] font-light text-[#0f1f26]/70">
                  Every tool call is authenticated, logged, and gated by workspace role policies.
                </p>
              </div>
            </div>
          }
        />

        <ProductClosingCTA
          secondaryCta={{ label: 'Explore Aivory Workspace', href: '/product/workspace' }}
        />
      </main>
      <Footer />
    </div>
  );
}
