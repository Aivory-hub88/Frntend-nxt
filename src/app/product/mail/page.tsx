import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import LandingCta from '@/components/home/landing/LandingCta';
import { GlassCard } from '@/components/liquid-glass';

export const metadata: Metadata = {
  title: 'Aivory Mail — Private Business Email ($15/yr)',
  description:
    '15 private business mailboxes on your domain for $15/year — guided domain setup, optional $5/mo team AI, open BYOA (MCP), and zero-access encryption.',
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
            'Simple annual seat blocks: +1 ($1/yr), +5 ($5/yr), or +10 ($10/yr)',
            'Optional $5/month Aivory Mail Assistant shared across your entire team',
          ]}
          visual={
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.07] px-7 py-5">
                <img
                  src="/images/Aivory Mail/Aivory mail logo black.svg"
                  alt="Aivory Mail"
                  className="h-11 md:h-12 w-auto object-contain"
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/55">
                  Up to 98% less than per-seat suites
                </span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-black/[0.07] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/50">
                    Included Base Bundle
                  </p>
                  <p className="mt-2 text-[36px] font-semibold leading-none tracking-[-0.035em] text-[#0f1f26]">
                    $15
                    <span className="ml-1 text-[14px] font-normal text-[#0f1f26]/55">/ year</span>
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#0f1f26]/65">
                    15 custom-domain accounts ($1.00/seat/yr)
                  </p>
                </div>
                <div className="p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/50">
                    Team-Wide AI Assistant
                  </p>
                  <p className="mt-2 text-[36px] font-semibold leading-none tracking-[-0.035em] text-[#0f1f26]">
                    $5
                    <span className="ml-1 text-[14px] font-normal text-[#0f1f26]/55">/ month</span>
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#0f1f26]/65">
                    Shared across all accounts · BYOA included at $0
                  </p>
                </div>
              </div>

              <div className="border-t border-black/[0.07] px-7 py-5">
                <LandingCta href="https://mail.aivory.uk/" external>
                  Visit mail.aivory.uk
                </LandingCta>
              </div>
            </GlassCard>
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
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-7 py-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/55">
                  Guided Domain Setup
                </span>
                <span className="font-mono text-[11px] text-[#0f1f26]/45">Zero downtime</span>
              </div>

              <ol className="m-0 list-none divide-y divide-black/[0.06] p-0">
                {[
                  {
                    step: '01',
                    title: 'Instant provider detection',
                    sub: 'Enter your business domain — registrar detected automatically',
                  },
                  {
                    step: '02',
                    title: 'Zero technical setup needed',
                    sub: 'Approve with one guided click; incoming mail buffered safely',
                  },
                  {
                    step: '03',
                    title: '15 business addresses ready',
                    sub: 'Create team mailboxes & switch domains in one place',
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-5 px-7 py-5">
                    <span className="mt-0.5 font-mono text-[12px] font-semibold text-[#0071e3]">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-[#0f1f26]">{item.title}</div>
                      <div className="mt-1 text-[13.5px] leading-relaxed text-[#0f1f26]/65">
                        {item.sub}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </GlassCard>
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
            <div className="overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#0d1117] text-white shadow-[0_28px_60px_-28px_rgba(15,23,42,0.45)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
                <span className="font-mono text-[12px] text-white/80">
                  mcp-bridge.yaml
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                  BYOA · Open Standard · $0
                </span>
              </div>
              <pre className="m-0 overflow-x-auto px-6 py-5 font-mono text-[13px] leading-[1.75] text-white/85">
                <span className="text-[#7dd3fc]">server</span>
                <span className="text-white/45">: </span>
                <span className="text-[#a5f3fc]">&quot;https://agents.yourcompany.uk/mcp&quot;</span>
                {'\n'}
                <span className="text-[#7dd3fc]">permissions</span>
                <span className="text-white/45">: [</span>
                <span className="text-[#a5f3fc]">&quot;support@:read&quot;</span>
                <span className="text-white/45">, </span>
                <span className="text-[#a5f3fc]">&quot;support@:draft&quot;</span>
                <span className="text-white/45">]</span>
                {'\n'}
                <span className="text-[#7dd3fc]">require_human_send_approval</span>
                <span className="text-white/45">: </span>
                <span className="text-[#93c5fd]">true</span>
              </pre>
              <div className="border-t border-white/[0.07] bg-white/[0.02] px-6 py-3.5 text-[12.5px] text-white/55">
                Per-mailbox scoped tokens, instant revoke, and zero external model training on your
                private mail.
              </div>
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
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="grid grid-cols-1 divide-y divide-black/[0.07] sm:grid-cols-2 sm:divide-y-0">
                {[
                  {
                    label: 'Zero-Access Vault',
                    value: 'End-to-end encrypted',
                    border: 'sm:border-b sm:border-r sm:border-black/[0.07]',
                  },
                  {
                    label: 'Tracker Blocking',
                    value: 'Spy pixels stopped at door',
                    border: 'sm:border-b sm:border-black/[0.07]',
                  },
                  {
                    label: 'Passkey Sign-In',
                    value: 'Touch ID · Face ID · Keys',
                    border: 'sm:border-r sm:border-black/[0.07]',
                  },
                  {
                    label: 'AI Privacy',
                    value: 'Zero external model training',
                    border: '',
                  },
                ].map((item) => (
                  <div key={item.label} className={`p-7 ${item.border}`}>
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/50">
                      {item.label}
                    </div>
                    <div className="mt-2 text-[16px] font-medium tracking-[-0.015em] text-[#0f1f26]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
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
