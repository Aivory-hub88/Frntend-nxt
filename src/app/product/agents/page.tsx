import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import GrainBanner, { PALETTES } from '@/components/home/landing/GrainBanner';
import AeGlyph from '@/components/home/landing/AeGlyph';
import { GlassCard } from '@/components/liquid-glass';
import s from '@/components/home/landing/landing.module.css';

export const metadata: Metadata = {
  title: 'Cervo AI Agents | Autonomous Business Teammates',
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
                lockup="/landing/brand/cervo-lockup.svg?v=2"
                lockupWidth={41.4}
                lockupRatio={360.2 / 40.4}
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
                  Deployed inside WhatsApp, Slack, Microsoft Teams, and Email, Cervo triages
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
                  Grounded in your connected documents, CRM, and ERP, escalating edge cases to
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
          description="Triage inbound tickets across WhatsApp, Telegram, and Email automatically: classify urgency, pull order or account history, and draft responses for quick sign-off."
          bullets={[
            'Unified intake across WhatsApp, Telegram, and Email',
            'Automatic order lookup, status updates, and escalation routing',
          ]}
          reverse
          visual={
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-6 py-4">
                <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0f1f26]/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3]" aria-hidden="true" />
                  <span>WhatsApp · Telegram · Email</span>
                </div>
                <span className="font-mono text-[11px] text-[#0f1f26]/45">4.2s avg response</span>
              </div>

              <div className="divide-y divide-black/[0.06]">
                <div className="flex items-start gap-3.5 px-6 py-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f1f26]/[0.07] text-[12px] font-semibold text-[#0f1f26]/75">
                    CS
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#0f1f26]">
                        Customer · WhatsApp
                      </span>
                      <span className="font-mono text-[11px] text-[#0f1f26]/40">14:02</span>
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#0f1f26]/85">
                      &ldquo;Hi, I need help with my order #4821&rdquo;
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 bg-[#0071e3]/[0.03] px-6 py-5">
                  <img
                    src="/landing/agents/customer_service.webp"
                    alt="Cervo Support Agent"
                    width={32}
                    height={32}
                    className="h-8 w-8 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-semibold text-[#0f1f26]">
                        Cervo Ticket Ops
                      </span>
                      <span className="font-mono text-[11px] text-[#0071e3]">Auto-resolved · 14:02</span>
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#0f1f26]/85">
                      Order #4821 found. Status: shipped. ETA: Tomorrow. Tracking link sent.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#0f1f26]/50">
                      <span>lookup: order_4821</span>
                      <span aria-hidden="true">·</span>
                      <span>carrier: synced</span>
                      <span aria-hidden="true">·</span>
                      <span>audit_log: recorded</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          }
        />

        <CategoryFeatureBlock
          id="leads-qualifier"
          eyebrow="Leads Qualifier Agent"
          title="Qualify Inbound Leads in Under 5 Seconds"
          description="Evaluate every inbound inquiry on Budget, Authority, Need, and Timeline, then update your CRM, enroll nurture sequences, or book qualified prospects straight onto sales calendars."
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
          description="Deploy specialized agent roles with scoped permissions and pre-configured toolkits across Finance, Procurement, People, and Analytics."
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
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-6 py-4">
                <div className="flex items-center gap-3">
                  <AeGlyph name="mcp" className="!w-9 !h-9 !rounded-[11px] shrink-0" />
                  <span className="text-[15px] font-medium tracking-[-0.015em] text-[#0f1f26]">
                    Standardized Tool Access
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/50">
                  MCP · Scoped
                </span>
              </div>

              <div className="divide-y divide-black/[0.06]">
                {[
                  { tool: 'crm.contacts.read', scope: 'Sales · Read-only', gate: 'Authenticated' },
                  { tool: 'erp.invoices.draft', scope: 'Finance · Scoped', gate: 'Human approval' },
                  { tool: 'calendar.slots.book', scope: 'Ops · Rate-limited', gate: 'Audit logged' },
                ].map((row) => (
                  <div
                    key={row.tool}
                    className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-[13px]"
                  >
                    <code className="font-mono text-[12.5px] font-medium text-[#0071e3]">
                      {row.tool}
                    </code>
                    <div className="flex items-center gap-4 text-[12px] text-[#0f1f26]/55">
                      <span>{row.scope}</span>
                      <span className="font-mono text-[11px] font-medium text-[#0f1f26]/80">
                        {row.gate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-black/[0.07] bg-black/[0.015] px-6 py-3.5 text-[12.5px] text-[#0f1f26]/60">
                Every tool call is authenticated, logged, and gated by workspace role policies.
              </div>
            </GlassCard>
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
