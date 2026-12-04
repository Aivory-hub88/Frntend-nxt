import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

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
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="04 · Aivory Workspace"
          suiteLabel="Human + Agent Collaboration"
          title="One Room for People and Agents"
          subtitle="Mention @people or @agents in the same thread. Review approvals, files, and decisions side by side — with every handoff on record."
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="threads"
          eyebrow="Unified Team Threads"
          title="Where Teams and AI Agents Work Side by Side"
          description="Stop splitting context between Slack, email, and isolated AI chat windows. Aivory Workspace brings your team and your Cervo agents into one shared operational room."
          bullets={[
            'Shared threads with full visibility across humans and agents',
            'Files, reports, and workflow outputs attached directly to the conversation',
            'Zero context loss when work hands off from an agent to a manager',
          ]}
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white/85 p-4 shadow-sm">
              <img
                src="/landing/workspace-illustrated.webp"
                alt="Aivory Workspace: where teams and AI agents work side by side"
                className="w-full rounded-xl object-cover"
              />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="mentions"
          eyebrow="@mention Assignment"
          title="Mention Either One, the Work Moves"
          description="Tag a teammate or an AI agent with @mention in the exact same thread. Agents pick up the assignment, inspect attached PDFs or CRM records, and post back for review."
          bullets={[
            'Unified roster of human owners and role-based AI agents',
            'Instant @mention autocomplete with clear Agent badges',
          ]}
          reverse
          visual={
            <div className="rounded-2xl border border-black/10 bg-white/90 p-6 shadow-sm">
              <div className="flex flex-wrap gap-2 pb-5 border-b border-black/10">
                {WORKSPACE_ROSTER.map((m) => (
                  <span
                    key={m.name}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[13px] ${
                      m.isAgent
                        ? 'border-[#3a63ff]/30 bg-[#3a63ff]/10 text-[#1d4ed8]'
                        : 'border-black/10 bg-[#E4E6E8]/70 text-[#11110f]'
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

              <div className="mt-5 rounded-xl border border-black/10 bg-[#f8f9fa] p-4">
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#11110f]">
                  <img
                    src="/landing/avatars/rachel.webp"
                    alt="Rachel"
                    width={22}
                    height={22}
                    className="h-5.5 w-5.5 rounded-full object-cover"
                  />
                  <span>Rachel</span>
                </div>
                <p className="mt-2 text-[14.5px] font-light leading-relaxed text-black/80">
                  According to the cutover plan PDF, when do we freeze the old CRM, who owns the
                  cutover, and how long is the rollback window?{' '}
                  <span className="rounded bg-[#3a63ff]/15 px-1.5 py-0.5 font-medium text-[#1d4ed8]">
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
          visual={
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white/85 p-4 shadow-sm">
              <img
                src="/landing/workspace-people.webp"
                alt="People and AI agents collaborating in Aivory Workspace"
                className="w-full rounded-xl object-cover"
              />
            </div>
          }
        />

        <CategoryFeatureBlock
          id="records"
          eyebrow="Shared Audit Record"
          title="Every Step Is on Record"
          description="Keep every conversation, workflow run, approval timestamp, and handoff in one searchable audit log."
          reverse
          visual={
            <div className="rounded-2xl border border-black/10 bg-[#0b0d0f] p-6 text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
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
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[14px]"
                  >
                    <span className="text-white/90">{entry.actor}</span>
                    <span className="font-mono text-[12px] text-white/50">{entry.time}</span>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Explore Aivory Mail', href: '/product/mail' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
