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
  title: 'Aivory Workspace — One Room for People & AI Agents | Aivory',
  description:
    'A shared operational workspace where people and AI agents collaborate in the same thread. Mention @people or @agents, approve actions, and keep one audit record.',
  alternates: { canonical: '/product/workspace' },
};

const WORKSPACE_ROSTER = [
  { name: 'Ben', img: '/landing/avatars/ben.webp', isAgent: false },
  { name: 'Rachel', img: '/landing/avatars/rachel.webp', isAgent: false },
  { name: 'Lex', img: '/landing/agents/leads_qualifier.webp', isAgent: true },
  { name: 'Leah', img: '/landing/avatars/leah.webp', isAgent: false },
  { name: 'Aira', img: '/landing/agents/chief_of_staff.webp', isAgent: true },
  { name: 'Oliver', img: '/landing/avatars/oliver.webp', isAgent: false },
  { name: 'Finn', img: '/landing/agents/finance_invoice_ops.webp', isAgent: true },
  { name: 'Ryan', img: '/landing/avatars/ryan.webp', isAgent: false },
];

export default function ProductWorkspacePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">

        <HeroSection
          eyebrow="04 · Aivory Workspace"
          suiteLabel="Human + Agent Collaboration"
          title="One Room for People and Agents"
          subtitle="Mention @people or @agents in the same thread. Review approvals, files, and decisions side by side — with every handoff on record."
        />

        <ProductCategoryNav />

        {/* Composite Flora Banner combining Workspace lockup, illustrated agents, and people */}
        <section
          id="threads"
          className="scroll-mt-36 bg-[#f5f6f7] text-[#0f1f26] pt-8 pb-14 md:pt-12 md:pb-18"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
            <div
              className={`${s.wsh} !mt-0`}
              role="img"
              aria-label="Workspace: where teams and AI agents work side by side"
            >
              <div className={s.wshIn}>
                <GrainBanner
                  staticOnly
                  palette={PALETTES.iris}
                  lockup="/landing/brand/workspace-lockup.webp"
                  lockupWidth={42.4}
                  lockupRatio={1018 / 123}
                  copy={
                    <>
                      Where teams and AI
                      <br />
                      agents work side by side
                    </>
                  }
                />
                <img
                  className={s.wshIll}
                  src="/landing/workspace-illustrated.webp?v=3"
                  alt="AI Agents in Aivory Workspace"
                  width={1200}
                  height={762}
                />
                <img
                  className={s.wshReal}
                  src="/landing/workspace-people.webp?v=3"
                  alt="Human team in Aivory Workspace"
                  width={1200}
                  height={683}
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  01 · Shared Threads
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Stop splitting context between Slack, email, and isolated AI chat windows. Keep
                  people and Cervo agents in one room.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  02 · Files &amp; Outputs
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Attach PDFs, reports, and live workflow outputs directly inside the thread with
                  zero context loss on handoff.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/55">
                  03 · Full Accountability
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#0f1f26]/80">
                  Every message, approval, and agent action stays linked to a named human owner.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CategoryFeatureBlock
          id="mentions"
          eyebrow="@mention Assignment"
          title="Mention Either One, the Work Moves"
          description="Tag a teammate or an AI agent with @mention in the exact same thread. Agents pick up the assignment, inspect attached PDFs or CRM records, and post back for review."
          bullets={[
            'Unified roster of human owners and role-based AI agents',
            'Instant @mention autocomplete with clear Agent badges',
          ]}
          visual={
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-6 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex flex-wrap gap-2 pb-5 border-b border-black/[0.07]">
                {WORKSPACE_ROSTER.map((m) => (
                  <span
                    key={m.name}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px] ${
                      m.isAgent
                        ? 'border-[#3a63ff]/25 bg-[#3a63ff]/10 text-[#284ec9]'
                        : 'border-black/[0.08] bg-[#f5f6f7] text-[#0f1f26]'
                    }`}
                  >
                    <img
                      src={m.img}
                      alt={m.name}
                      width={20}
                      height={20}
                      className="h-5 w-5 rounded-full object-cover"
                    />
                    <span>{m.name}</span>
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4">
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#0f1f26]">
                  <img
                    src="/landing/avatars/rachel.webp"
                    alt="Rachel"
                    width={22}
                    height={22}
                    className="h-5.5 w-5.5 rounded-full object-cover"
                  />
                  <span>Rachel</span>
                </div>
                <p className="mt-2 text-[14.5px] font-light leading-relaxed text-[#0f1f26]/80">
                  According to the cutover plan PDF, when do we freeze the old CRM, who owns the
                  cutover, and how long is the rollback window?{' '}
                  <span className="rounded bg-[#3a63ff]/15 px-1.5 py-0.5 font-medium text-[#284ec9]">
                    @Lex
                  </span>
                </p>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="approvals"
          eyebrow="Approval Gates"
          title="Human Sign-Off Before Anything External Fires"
          description="Agents draft emails, invoice reminders, and CRM updates inside the thread — then pause at an approval gate until the designated human owner clicks Approve."
          bullets={[
            'Role-scoped approval authority across teams',
            'Edit drafts inline before sending or reject with feedback',
          ]}
          reverse
          visual={
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between border-b border-black/[0.07] pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0f1f26]/50">
                    Odoo → Cervo → n8n
                  </p>
                  <p className="mt-1 text-[16px] font-medium text-[#0f1f26]">
                    Overdue invoice reminder
                  </p>
                </div>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-medium text-amber-800">
                  Approval gate
                </span>
              </div>
              <p className="mt-4 text-[14.5px] font-light leading-relaxed text-[#0f1f26]/75">
                @Finn drafted a reminder for Invoice #1042 (14 days overdue). Waiting for Rachel to
                approve before sending.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="rounded-full bg-[#0f1f26] px-4 py-2 text-[13px] font-medium text-white">
                  Approve &amp; send
                </span>
                <span className="rounded-full border border-black/15 bg-[#f5f6f7] px-4 py-2 text-[13px] text-[#0f1f26]">
                  Edit draft
                </span>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="records"
          eyebrow="Shared Audit Record"
          title="Every Step Is on Record"
          description="Keep every conversation, workflow run, approval timestamp, and handoff in one searchable audit log."
          visual={
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f1f26]/50">
                Workspace Audit Log
              </p>
              <div className="mt-4 flex flex-col gap-3">
                {[
                  { actor: '@Finn drafted overdue reminder', time: '09:14' },
                  { actor: 'Approved by Rachel', time: '09:17' },
                  { actor: 'Reminder sent and logged', time: '09:17' },
                ].map((entry) => (
                  <div
                    key={entry.actor}
                    className="flex items-center justify-between rounded-2xl border border-black/[0.06] bg-[#f5f6f7] px-4 py-3 text-[14px]"
                  >
                    <span className="text-[#0f1f26]/90">{entry.actor}</span>
                    <span className="font-mono text-[12px] text-[#0f1f26]/50">{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <ProductClosingCTA
          secondaryCta={{ label: 'Explore Aivory Mail', href: '/product/mail' }}
        />
      </main>
      <Footer />
    </div>
  );
}
