import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import LandingCta from '@/components/home/landing/LandingCta';
import AeGlyph from '@/components/home/landing/AeGlyph';
import { GlassCard } from '@/components/liquid-glass';

export const metadata: Metadata = {
  title: 'Aivory Mail | Private Business Email ($35/yr Early Access)',
  description:
    'Private business mailboxes on your domain starting at $15/yr for 5 seats or $35/yr for 15 seats (Early Access until Feb 2027, regular $69/yr), optional $5/mo team AI ($8/mo from Feb 2027), open BYOA (MCP), and optional zero-access encryption.',
  alternates: { canonical: '/product/mail' },
};

// Mirrors what the Aivory Mail server and its encryption settings screen do today. Mail is encrypted
// when it is stored, not end to end: it still reaches and leaves the server readable.
const ENCRYPTION_DETAILS = [
  { term: 'Encrypted', detail: 'The text and attachments of new messages, once they are stored' },
  { term: 'Not encrypted', detail: 'Subjects, addresses, dates, and mail you already had' },
  {
    term: 'AI agents',
    detail: 'Agents can\u2019t send from an encrypted mailbox or read its encrypted messages. Give each agent its own mailbox without encryption',
  },
  { term: 'Other mail apps', detail: 'Outlook, Apple Mail, and other IMAP apps stop working for that mailbox' },
  {
    term: 'Recovery',
    detail: 'Aivory can\u2019t reset the password. If you lose both the password and the recovery key, the encrypted mail can\u2019t be recovered',
  },
];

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
          subtitle="Lock in Early Access pricing until Feb 2027: 5 mailboxes for $15/yr (regular $29), 10 for $25/yr (regular $49), or 15 for $35/yr (regular $69), with optional $5/mo shared team AI ($8/mo from Feb 2027) and free BYOA via MCP."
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
          eyebrow="Early Access Until Feb 2027"
          title="15 Business Mailboxes for $35/yr Early Access"
          description="Lock in Early Access annual rates before regular pricing begins in February 2027 ($69/yr for 15 mailboxes). Choose 5, 10, or 15 custom-domain mailboxes and add extra seats anytime from inside webmail."
          bullets={[
            '5 mailboxes: $15/yr Early Access (regular $29/yr) · 10 mailboxes: $25/yr (regular $49/yr) · 15 mailboxes: $35/yr (regular $69/yr)',
            'Add extra annual seat blocks anytime: +1 ($1/yr), +5 ($5/yr), or +10 ($9/yr)',
            'Optional Aivory Mail Assistant: $5/mo Early Access ($8/mo from Feb 2027) shared across your whole team, or BYOA free ($0)',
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
                  className="h-10 md:h-11 w-auto object-contain"
                />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0071e3]">
                  Early Access until Feb 2027
                </span>
              </div>

              <div className="grid grid-cols-1 divide-y divide-black/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { seats: '5 Mailboxes', early: '$15', regular: '$29', note: 'Founders & solo' },
                  { seats: '10 Mailboxes', early: '$25', regular: '$49', note: 'Lean teams' },
                  { seats: '15 Mailboxes', early: '$35', regular: '$69', note: 'Best value' },
                ].map((tier) => (
                  <div key={tier.seats} className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/55">
                      {tier.seats}
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-[32px] font-bold leading-none tracking-[-0.035em] text-[#0f1f26]">
                        {tier.early}
                      </span>
                      <span className="text-[13px] font-medium text-[#0f1f26]/55">/yr</span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-[#0f1f26]/60">
                      Regular{' '}
                      <strong className="font-bold text-[#0f1f26] line-through">
                        {tier.regular}/yr
                      </strong>
                    </p>
                    <p className="mt-1 text-[12px] text-[#0f1f26]/50">{tier.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.07] bg-black/[0.015] px-7 py-4">
                <div className="text-[13px] text-[#0f1f26]/75">
                  <strong className="font-bold text-[#0f1f26]">Team AI Assistant:</strong>{' '}
                  <strong className="font-bold text-[#0f1f26]">$5/mo</strong> Early Access (
                  <strong className="font-bold text-[#0f1f26]">$8/mo</strong> from Feb 2027) · BYOA{' '}
                  <strong className="font-bold text-[#0f1f26]">$0</strong>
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
          description="Guided, non-technical domain transfer connects Cloudflare, Namecheap, GoDaddy, or local registrars automatically, with zero-downtime incoming mail buffering."
          bullets={[
            'Instant registrar detection in plain English',
            'Approve DNS connection with one guided click, no manual record editing',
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
                    sub: 'Enter your business domain and your registrar is detected automatically',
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
          title="One $5/mo Smart Assistant, or Bring Your Own Agent"
          description="Activate Aivory Mail Assistant once for $5/month Early Access ($8/month from Feb 2027) across your entire team, or connect your own MCP server, OpenAI/Anthropic key, or self-hosted model at $0."
          bullets={[
            'Concise thread summaries & natural drafting in Indonesian, English, Japanese, and more',
            'Invoice and action-item extraction across shared team addresses',
            'Open BYOA via MCP Bridge with per-mailbox scoped tokens & human send approval',
          ]}
          visual={
            <GlassCard
              tint={0.78}
              blur={12}
              className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
            >
              <div className="flex items-center justify-between border-b border-black/[0.07] px-6 py-4">
                <div className="flex items-center gap-3">
                  <AeGlyph name="mcp" className="!w-8 !h-8 !rounded-[10px] shrink-0" />
                  <span className="font-mono text-[12.5px] font-medium text-[#0f1f26]">
                    mcp-bridge.yaml
                  </span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0f1f26]/50">
                  BYOA · Open Standard · $0
                </span>
              </div>
              <pre className="m-0 overflow-x-auto px-6 py-5 font-mono text-[13px] leading-[1.8] text-[#0f1f26]/85">
                <span className="font-medium text-[#0071e3]">server</span>
                <span className="text-[#0f1f26]/45">: </span>
                <span className="text-[#0f1f26]">&quot;https://agents.yourcompany.uk/mcp&quot;</span>
                {'\n'}
                <span className="font-medium text-[#0071e3]">permissions</span>
                <span className="text-[#0f1f26]/45">: [</span>
                <span className="text-[#0f1f26]">&quot;support@:read&quot;</span>
                <span className="text-[#0f1f26]/45">, </span>
                <span className="text-[#0f1f26]">&quot;support@:draft&quot;</span>
                <span className="text-[#0f1f26]/45">]</span>
                {'\n'}
                <span className="font-medium text-[#0071e3]">require_human_send_approval</span>
                <span className="text-[#0f1f26]/45">: </span>
                <span className="font-semibold text-[#0071e3]">true</span>
              </pre>
              <div className="border-t border-black/[0.07] bg-black/[0.015] px-6 py-3.5 text-[12.5px] text-[#0f1f26]/60">
                Per-mailbox scoped tokens and instant revoke. Aivory&rsquo;s own AI runs with zero data
                retention, and your own agent follows its provider&rsquo;s terms.
              </div>
            </GlassCard>
          }
        />

        <CategoryFeatureBlock
          id="privacy"
          eyebrow="Zero-Access Encryption & Passkeys"
          title="Encryption You Turn On, Mailbox by Mailbox"
          description="Known tracking pixels are blocked and tracking tags are removed from links in every mailbox. For your most sensitive mail, turn on zero-access encryption, so only the mailbox owner can open the stored message text and files."
          bullets={[
            'Optional zero-access encryption for each mailbox, with a recovery key that only the owner holds',
            'Automatic blocking of known tracking pixels, even when you choose to show images',
            'Passkey sign-in with Touch ID, Face ID, or a security key',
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
                    label: 'Zero-Access Encryption',
                    value: 'Optional for each mailbox',
                    border: 'sm:border-b sm:border-r sm:border-black/[0.07]',
                  },
                  {
                    label: 'Tracker Blocking',
                    value: 'Known pixels blocked',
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

              <div className="border-t border-black/[0.07] bg-black/[0.015] px-7 py-6">
                <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#0f1f26]">
                  When you turn on encryption
                </h3>
                <dl className="m-0 mt-3 divide-y divide-black/[0.07]">
                  {ENCRYPTION_DETAILS.map((item) => (
                    <div key={item.term} className="py-3 sm:flex sm:gap-6">
                      <dt className="shrink-0 text-[14px] font-medium text-[#0f1f26] sm:w-40">
                        {item.term}
                      </dt>
                      <dd className="m-0 mt-0.5 text-[14px] leading-relaxed text-[#0f1f26]/70 sm:mt-0">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </GlassCard>
          }
        />

        <ProductClosingCTA
          title="Lock in 15 private mailboxes for $35/yr Early Access."
          subtitle="Regular $69/yr from Feb 2027. Guided setup in minutes, optional $5/mo shared AI ($8/mo Feb 2027), and free BYOA."
          primaryCta={{ label: 'Go to Aivory Mail', href: 'https://mail.aivory.uk/' }}
          secondaryCta={{ label: 'Explore Aivory Tech Lab', href: '/product/tech-lab' }}
        />
      </main>
      <Footer />
    </div>
  );
}
