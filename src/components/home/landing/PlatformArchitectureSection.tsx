/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import AeGlyph from './AeGlyph';
import ProductHub from './ProductHub';
import Tabs from './Tabs';
import LandingCta from './LandingCta';
import { DriveMockup, SheetMockup } from '@/components/product/SuiteMockups';
import CompassMockup from './CompassMockup';

// Checked against the live Aivory Mail MCP server: one mailbox per token, instant revoke,
// and agent sends that wait for the mailbox owner.
const MAIL_POINTS = [
  { title: 'A mailbox for every agent', body: 'Each one has its own address and a person who owns it' },
  { title: 'Bring any agent', body: 'Connect Cervo or your own agent through MCP, the open standard' },
  { title: 'Access you control', body: 'Each token opens one mailbox, and you can revoke it at any time' },
];

// Encryption is opt-in per mailbox and covers the text and files of mail that arrives after it is
// turned on (subjects, addresses and dates stay readable). Tracker blocking matches known patterns;
// agents cannot send from an encrypted mailbox, so do not present the two as one feature.
const MAIL_SECURITY = [
  {
    title: 'Zero-access encryption',
    body: 'Turn it on for a mailbox, and new message text and files are stored so only its owner can open them, not Aivory',
  },
  { title: 'Trackers blocked', body: 'Known tracking pixels stay blocked, even when you choose to show images' },
  { title: 'Phishing and malware checks', body: 'Mail Guard checks who sent each email, and warns you about risky links and files' },
  { title: 'Passkey sign-in', body: 'Sign in with Touch ID, Face ID or a security key instead of a password' },
];

const MAIL_ACCESS = [
  ['Read and search this mailbox', 'Allowed'],
  ['Write drafts', 'Allowed'],
  ['Send email', 'Asks Rachel first'],
];

// Suite is not on sale yet, so this names no price. Agents cannot open Suite files yet either.
const SUITE_POINTS = [
  { title: 'Sheet', body: 'Formulas, charts and pivot tables, with Excel files in and out' },
  { title: 'Paper', body: 'Proposals and procedures on your letterhead, exported to Word or PDF' },
  { title: 'Drive', body: 'Photos, videos and client files in folders, with a preview and sharing' },
  { title: 'Calendar', body: 'Your week with guests, location and meeting link, bookings from cal.aivory.uk beside your own events, and meeting notes started from an event' },
  { title: 'PDF', body: 'Edit or sign a PDF without another app' },
];

// Drive files are encrypted with a key each, which the server holds. Only File Transfer keeps the key
// out of Aivory's reach, so never say Aivory cannot open ordinary Drive files.
const DRIVE_POINTS = [
  { title: 'Every kind of file', body: 'Up to 2 GB each, in folders, with images, videos and PDFs opening in your browser' },
  { title: 'A key for each file', body: 'Files are encrypted one by one, and the Bin keeps what you delete for 30 days' },
  { title: 'Share with your team', body: 'Give a file to the people you name by their email address' },
  { title: 'File Transfer', body: 'Send large files by link. They are encrypted before they leave your browser, so Aivory cannot open them' },
];

// Compass is opened for each company by invitation. Questions in plain language are not built.
const COMPASS_POINTS = [
  { title: 'Your own data', body: 'Connect your sales database, an Aivory Sheet or a CSV file. Compass only reads them' },
  { title: 'One meaning per number', body: 'Revenue and the other measures are defined once, so no report counts twice' },
  { title: 'What needs attention', body: 'A missed target, unpaid orders, or a city where sales dropped' },
  { title: 'You decide who sees what', body: 'Hide figures such as expenses from the people who should not see them' },
];

// Section 3 — Platform: every Aivory product, then a closer look at Suite, Mail, Drive and Compass.
// The workflow builder and Workspace demos live on their own product pages.
export default function PlatformArchitectureSection() {
  return (
    <section id="features" className={`${s.band} ${s.light} ${s.paleCards}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>The platform</span>
          <h2 className={s.h2}>
            Everything for your daily operations
            <br />
            <span className={s.dim}>and help when you need direction</span>
          </h2>
        </div>

        <ProductHub />

        <Tabs
          label="Product highlights"
          items={[
          {
            id: 'suite-stage',
            tab: 'Aivory Suite',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="mint">
          <div className={s.inboxSplit}>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <img src="/app-icons/suite.webp?v=3" alt="" width={44} height={44} className="w-11 h-11 object-contain shrink-0" />
                <img src="/wordmarks/suite.svg" alt="Aivory Suite" width={206} height={18} className="h-auto max-w-[60%]" />
              </div>
              <h3 className={s.highlightH3}>Spreadsheets, documents, files and a calendar in one place</h3>
              <p className={s.highlightSub}>
                Open the Excel, Word and PDF files you already have, finish the work in your browser, and export them
                again
              </p>
              <dl className={s.mailPoints}>
                {SUITE_POINTS.map((point) => (
                  <div key={point.title}>
                    <dt>{point.title}</dt>
                    <dd>{point.body}</dd>
                  </div>
                ))}
              </dl>
              <div className={s.row}>
                <LandingCta href="/product/suite">Explore Aivory Suite</LandingCta>
              </div>
            </div>
            <div className="min-w-0 self-center">
              <SheetMockup />
            </div>
          </div>
        </article>
            ),
          },
          {
            id: 'cervo-inbox',
            tab: 'Aivory Mail',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
          <div className={s.inboxSplit}>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/integrations/icons/aivory-mail.svg?v=2"
                  alt="Aivory Mail"
                  width={44}
                  height={44}
                  className="w-11 h-11 rounded-[14px] shadow-sm object-contain shrink-0"
                />
                <img src="/wordmarks/mail.svg" alt="Aivory Mail" width={207} height={18} className="h-auto max-w-[60%]" />
              </div>
              <h3 className={s.highlightH3}>Private business email, ready for the agentic era</h3>
              <p className={s.highlightSub}>
                Aivory Mail protects your team&rsquo;s mail and gives each AI agent its own address on your domain.
                Agents can read, draft and reply, and you approve before anything is sent
              </p>
              <dl className={s.mailPoints}>
                {MAIL_POINTS.map((point) => (
                  <div key={point.title}>
                    <dt>{point.title}</dt>
                    <dd>{point.body}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <LandingCta href="/product/mail">Explore Aivory Mail</LandingCta>
                <span className="text-[14px] text-[#3d474c]">15 mailboxes for $35 a year in Early Access</span>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-3.5" aria-label="An agent email waiting for approval in Aivory Mail">
              <div className={`${s.hwMockInset} ${s.hwMockInner}`} style={{ gap: 0 }}>
                <div className={s.hwApproveTop}>
                  <img
                    className={s.hwAv}
                    src="/landing/agents/finance_invoice_ops.webp"
                    alt=""
                    width={40}
                    height={40}
                  />
                  <div>
                    <b>finn@yourcompany.com</b>
                    <small>AI agent, owned by Rachel</small>
                  </div>
                  <span className={s.statusDot}><i />Needs approval</span>
                </div>
                <p className="mt-3 text-[13px] leading-[1.55] text-[#1c1c1e] border-t border-black/10 pt-3" style={{ marginTop: 14 }}>
                  <span className="block text-[11.5px] text-[#5f6f77] mb-1">
                    To: ap@northwind-freight.co.uk &middot; Ref: INV-0412
                  </span>
                  &ldquo;Following up on invoice INV-0412 due 7 days ago. Let us know if you need the signed PO
                  attached again.&rdquo;
                </p>
                <div className={s.hwBtns} style={{ marginTop: '14px' }}>
                  <span data-p>Approve &amp; send</span>
                  <span>Decline</span>
                </div>
              </div>

              <div className={`${s.hwMockInset} ${s.hwMockInner}`}>
                <div className={s.hwMockRow}>
                  <small>What Finn can do</small>
                </div>
                {MAIL_ACCESS.map(([action, access]) => (
                  <div key={action} className={s.hwMockRow}>
                    <span>{action}</span>
                    <b>{access}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`${s.hwMockInset} ${s.mailSecurity}`}>
            <div className="flex items-center gap-3">
              <AeGlyph name="shield" className="w-8 h-8" />
              <h4>Privacy and security, built in</h4>
            </div>
            <dl>
              {MAIL_SECURITY.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
            ),
          },
          {
            id: 'drive-stage',
            tab: 'Aivory Drive',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
                <div className={s.inboxSplit}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <img src="/app-icons/drive.svg?v=2" alt="" width={44} height={44} className="w-11 h-11 object-contain shrink-0" />
                      <img src="/wordmarks/drive.svg" alt="Aivory Drive" width={207} height={18} className="h-auto max-w-[60%]" />
                    </div>
                    <h3 className={s.highlightH3}>Your team’s files, and a safe way to send them</h3>
                    <p className={s.highlightSub}>Keep photos, videos, contracts and client files next to the documents you write. Drive comes with every Suite plan</p>
                    <dl className={s.mailPoints}>
                      {DRIVE_POINTS.map((point) => (
                        <div key={point.title}>
                          <dt>{point.title}</dt>
                          <dd>{point.body}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className={s.row}>
                      <LandingCta href="/product/suite#drive">Explore Aivory Drive</LandingCta>
                    </div>
                  </div>
                  <div className="min-w-0 self-center">
                    <DriveMockup />
                  </div>
                </div>
              </article>
            ),
          },
          {
            id: 'compass-stage',
            tab: 'Aivory Compass',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
                <div className={s.inboxSplit}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <img src="/app-icons/compass.svg?v=2" alt="" width={44} height={44} className="w-11 h-11 object-contain shrink-0" />
                      <img src="/wordmarks/compass.svg" alt="Aivory Compass" width={265} height={22} className="h-auto max-w-[60%]" />
                    </div>
                    <h3 className={s.highlightH3}>See how your business is doing, without a data team</h3>
                    <p className={s.highlightSub}>Compass turns the sales, payments, expenses and targets you already have into reports you can read in a minute</p>
                    <dl className={s.mailPoints}>
                      {COMPASS_POINTS.map((point) => (
                        <div key={point.title}>
                          <dt>{point.title}</dt>
                          <dd>{point.body}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className={s.row}>
                      <LandingCta href="/contact">Ask for access</LandingCta>
                    </div>
                  </div>
                  <div className="min-w-0 self-center">
                    <CompassMockup />
                  </div>
                </div>
              </article>
            ),
          },
          ]}
        />
      </div>
    </section>
  );
}
