import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'Aivory Mail — Scoped Inboxes for AI Agents | Aivory',
  description:
    'Give each AI agent its own dedicated inbox with a human owner, recipient allowlists, first-contact approval, rate limits, and an instant kill switch.',
  alternates: { canonical: '/product/mail' },
};

export default function ProductMailPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="05 · Aivory Mail"
          suiteLabel="Scoped Agent Email"
          title="Every Agent, Its Own Governed Inbox"
          subtitle="Connect your existing mailbox with first-contact approval, or assign each agent a dedicated Aivory Mail address with strict allowlists, rate limits, and a kill switch."
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="inbox"
          eyebrow="Dedicated Agent Inbox"
          title="Separate Agent Mail From Personal Inboxes"
          description="Give Finance, Support, or Sales agents their own Aivory Mail address — or connect Gmail and Outlook with scoped permissions — so automated outreach never clutters or risks your personal inbox."
          bullets={[
            'Dedicated @aivory.mail or custom-domain agent addresses',
            'Clear human owner assigned to every agent mailbox',
            'Works alongside Gmail, Outlook, and SendGrid connectors',
          ]}
          visual={
            <div className="flex flex-col items-start justify-center gap-6 rounded-2xl border border-black/10 bg-white/85 p-8 shadow-sm">
              <img
                src="/images/Aivory Mail/Aivory mail logo black.svg"
                alt="Aivory Mail"
                className="h-10 w-auto object-contain"
              />
              <div className="w-full rounded-xl border border-black/10 bg-[#E4E6E8]/70 p-4">
                <div className="flex items-center justify-between text-[12px] font-mono text-black/60">
                  <span>finn.ops@aivory.mail</span>
                  <span className="rounded-full bg-[#11110f] px-2.5 py-0.5 text-[10px] text-white">
                    OWNER: RACHEL
                  </span>
                </div>
                <p className="mt-3 text-[14px] text-black/80">
                  Scoped to Finance &amp; Invoice Ops · Max 25 outbound/hr · Allowlist enforced
                </p>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="permissions"
          eyebrow="Recipient Allowlists & Rate Limits"
          title="Strict Boundaries on Who Agents Can Email"
          description="Define domain or recipient allowlists, cap hourly send volumes, and restrict attachments — ensuring agents only communicate within approved operational boundaries."
          bullets={[
            'Domain & address allowlists per agent mailbox',
            'Configurable hourly and daily rate limits',
            'Untrusted inbound email content treated strictly as data, never executable instructions',
          ]}
          reverse
          visual={
            <div className="rounded-2xl border border-black/10 bg-[#0b0d0f] p-7 text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                Mailbox Policy Controls
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { label: 'Recipient Allowlist', value: 'Verified domains only' },
                  { label: 'Rate Limit', value: '25 emails / hour' },
                  { label: 'Prompt Injection Guard', value: 'Data-only parsing' },
                  { label: 'Human Owner', value: 'Required on all runs' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="text-[12px] text-white/55">{item.label}</div>
                    <div className="mt-1 text-[14.5px] font-medium text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="safety"
          eyebrow="First-Contact Approval"
          title="Approve Before the First External Email Goes Out"
          description="When an agent drafts a message to a new external contact, Aivory Mail routes it to the human owner in Aivory Workspace for one-click approval or inline editing."
          bullets={[
            'Automatic approval gate on first external contact',
            'Full thread preview before any outbound send',
          ]}
          visual={
            <div className="rounded-2xl border border-black/10 bg-white/85 p-7 shadow-sm">
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <span className="text-[14px] font-medium text-[#11110f]">
                  Approval Gate · First External Contact
                </span>
                <span className="rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-medium text-amber-800">
                  Awaiting Rachel
                </span>
              </div>
              <p className="mt-4 text-[14.5px] font-light leading-relaxed text-black/75">
                To: billing@acme-corp.example · Subject: Friendly reminder — Invoice #1042
              </p>
              <div className="mt-5 flex items-center gap-3">
                <span className="rounded-full bg-[#11110f] px-4 py-2 text-[13px] font-medium text-white">
                  Approve &amp; Send
                </span>
                <span className="rounded-full border border-black/20 px-4 py-2 text-[13px] text-[#11110f]">
                  Edit Draft
                </span>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="transparency"
          eyebrow="Audit & Kill Switch"
          title="AI Sender Transparency & Instant Kill Switch"
          description="Every automated message is clearly marked as sent by an AI agent, logged in the workspace audit trail, and can be paused immediately with a single kill switch."
          reverse
          visual={
            <div className="rounded-2xl border border-black/10 bg-white/85 p-7 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src="/integrations/icons/aivory-mail.svg"
                  alt="Aivory Mail Icon"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain"
                />
                <div>
                  <div className="text-[16px] font-medium text-[#11110f]">
                    Sent by Aivory Agent · On behalf of Finance Ops
                  </div>
                  <p className="mt-1 text-[13.5px] text-black/65">
                    Every outbound message carries transparent AI attribution and a one-click pause
                    control for admins.
                  </p>
                </div>
              </div>
            </div>
          }
        />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Explore Aivory Tech Lab', href: '/product/tech-lab' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
