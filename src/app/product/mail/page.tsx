import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import LandingCta from '@/components/home/landing/LandingCta';

export const metadata: Metadata = {
  title: 'Aivory Mail — Private Team Email Without the Per-Seat Tax | Aivory',
  description:
    '15 smart, private business mailboxes on your own domain for $15 a year — with guided domain setup, optional $5/month shared AI assistant, open BYOA (MCP), and zero-access encryption.',
  alternates: { canonical: '/product/mail' },
};

export default function ProductMailPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="05 · Aivory Mail"
          suiteLabel="Private Team Email"
          compactTitle
          title={
            <>
              Smart Business Email.
              <br />
              Without the Per-Seat Tax.
            </>
          }
          subtitle="15 smart, private mailboxes on your own custom domain for $15 a year — with optional $5/month shared team AI, open BYOA (MCP), and zero-access encryption."
          rightVisual={
            <img
              src="/integrations/icons/aivory-mail.svg"
              alt="Aivory Mail"
              width={180}
              height={180}
              className="h-32 w-32 object-contain md:h-40 md:w-40 lg:h-44 lg:w-44"
            />
          }
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="pricing"
          eyebrow="Simple Business Pricing"
          title="15 Business Mailboxes for $15 a Year"
          description="Every business starts with 15 private mailboxes on your own domain, billed once a year ($1.00 per account per year) — saving up to 98% compared to typical per-seat email suites."
          bullets={[
            'Base bundle: 15 custom-domain mailboxes for $15/year',
            'Simple annual seat blocks: +1 ($0.50/yr), +5 ($2.00/yr), or +10 ($5.00/yr)',
            'Optional $5/month Aivory Mail Assistant shared across your entire team',
          ]}
          visual={
            <div className="flex flex-col gap-6 rounded-[24px] border border-black/[0.07] bg-white/85 p-8 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.07] pb-5">
                <img
                  src="/images/Aivory Mail/Aivory mail logo black.svg"
                  alt="Aivory Mail"
                  className="h-12 md:h-14 w-auto object-contain"
                />
                <span className="rounded-full bg-[#17c270]/15 px-3 py-1 text-[12px] font-medium text-[#0e6b5e]">
                  Save 98% vs per-seat suites
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-5">
                  <p className="text-[12px] text-[#0f1f26]/55">Included Base Bundle</p>
                  <p className="mt-1 text-[30px] font-light tracking-[-0.03em] text-[#0f1f26]">
                    $15<span className="text-[14px] text-[#0f1f26]/60"> / year</span>
                  </p>
                  <p className="mt-1 text-[13px] text-[#0f1f26]/70">
                    15 custom-domain accounts ($1.00/seat/yr)
                  </p>
                </div>
                <div className="rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-5">
                  <p className="text-[12px] text-[#0f1f26]/55">Team-Wide AI Assistant</p>
                  <p className="mt-1 text-[30px] font-light tracking-[-0.03em] text-[#0f1f26]">
                    $5<span className="text-[14px] text-[#0f1f26]/60"> / month</span>
                  </p>
                  <p className="mt-1 text-[13px] text-[#0f1f26]/70">
                    Shared across all accounts · BYOA included at $0
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <LandingCta href="https://mail.aivory.uk/" external>
                  Visit mail.aivory.uk
                </LandingCta>
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="domain-setup"
          eyebrow="Effortless Domain Setup"
          title="Your Business Domain, Live in Minutes"
          description="Guided, non-technical domain transfer connects Cloudflare, Namecheap, GoDaddy, or local registrars automatically — with zero-downtime incoming mail buffering."
          bullets={[
            'Instant registrar detection in plain English',
            'Approve DNS connection with one guided click — no manual record editing',
            '15 custom-domain team addresses ready immediately',
          ]}
          reverse
          visual={
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0f1f26]/50">
                Guided Domain Setup
              </p>
              <div className="mt-5 flex flex-col gap-3">
                {[
                  { step: '01', title: 'Instant provider detection', sub: 'Enter your business domain — registrar detected automatically' },
                  { step: '02', title: 'Zero technical setup needed', sub: 'Approve with one guided click; incoming mail buffered safely' },
                  { step: '03', title: '15 business addresses ready', sub: 'Create team mailboxes & switch domains in one place' },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4"
                  >
                    <span className="font-mono text-[11px] text-[#3a63ff] mt-0.5">{item.step}</span>
                    <div>
                      <div className="text-[14.5px] font-medium text-[#0f1f26]">{item.title}</div>
                      <div className="mt-0.5 text-[13px] text-[#0f1f26]/65">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="ai-agents"
          eyebrow="Smart Workspace AI & BYOA"
          title="One $5/mo Smart Assistant — Or Bring Your Own Agent"
          description="Activate Aivory Mail Assistant once for $5/month across your entire team ($0.33/user/month for 15 seats), or connect your own MCP server, OpenAI/Anthropic key, or self-hosted model at $0."
          bullets={[
            'Concise thread summaries & natural drafting in Indonesian, English, Japanese, and more',
            'Invoice and action-item extraction across shared team addresses',
            'Open BYOA via MCP Bridge with per-mailbox scoped tokens & human send approval',
          ]}
          visual={
            <div className="rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]">
              <div className="flex items-center justify-between border-b border-black/[0.07] pb-4">
                <span className="text-[13.5px] font-medium text-[#0f1f26]">
                  Model Context Protocol · BYOA ($0)
                </span>
                <span className="rounded-full bg-[#3a63ff]/10 px-3 py-1 text-[11px] font-medium text-[#284ec9]">
                  Open Standard
                </span>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4 font-mono text-[12.5px] leading-relaxed text-[#0f1f26]/85">
{`server: "https://agents.yourcompany.uk/mcp"
permissions: ["support@:read", "support@:draft"]
require_human_send_approval: true`}
              </pre>
              <p className="mt-4 text-[13px] text-[#0f1f26]/65">
                Per-mailbox scoped tokens, instant revoke, and zero external model training on your
                private mail.
              </p>
            </div>
          }
        />

        <CategoryFeatureBlock
          id="privacy"
          eyebrow="Zero-Access Vault & Passkeys"
          title="Modern Encryption That Works Quietly"
          description="Hidden spy pixels, read receipts, and tracking links are blocked before an email ever opens — while every message, attachment, and search index stays encrypted end-to-end."
          bullets={[
            'Zero-access end-to-end encryption — never scanned for ads or outside AI training',
            'Automatic spy-pixel & tracker blocking at the door',
            'Passwordless hardware passkeys (Touch ID, Face ID, security keys) on every account',
          ]}
          reverse
          visual={
            <div className="grid grid-cols-1 gap-3 rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)] sm:grid-cols-2">
              {[
                { label: 'Zero-Access Vault', value: 'End-to-end encrypted' },
                { label: 'Tracker Blocking', value: 'Spy pixels stopped at door' },
                { label: 'Passkey Sign-In', value: 'Touch ID · Face ID · Keys' },
                { label: 'AI Privacy', value: 'Zero external model training' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-black/[0.06] bg-[#f5f6f7] p-4"
                >
                  <div className="text-[12px] text-[#0f1f26]/55">{item.label}</div>
                  <div className="mt-1 text-[14.5px] font-medium text-[#0f1f26]">{item.value}</div>
                </div>
              ))}
            </div>
          }
        />

        <ProductClosingCTA
          title="Launch 15 private mailboxes for $15 a year."
          subtitle="Guided setup in minutes, optional $5/month shared AI assistant, and full freedom to bring your own agent."
          primaryCta={{ label: 'Go to Aivory Mail', href: 'https://mail.aivory.uk/' }}
          secondaryCta={{ label: 'Explore Aivory Tech Lab', href: '/product/tech-lab' }}
        />
      </main>
      <Footer />
    </div>
  );
}
