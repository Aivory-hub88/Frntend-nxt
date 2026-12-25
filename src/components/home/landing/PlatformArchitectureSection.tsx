/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import WorkflowBuilderDemo from './WorkflowBuilderDemo';
import GrainBanner, { PALETTES } from './GrainBanner';
import AeGlyph, { type GlyphName } from './AeGlyph';
import Tabs from './Tabs';
import LandingCta from './LandingCta';

const PRODUCTS: Array<{
  title: string;
  subtitle: string;
  icon: GlyphName;
  tone: 'teal' | 'peach' | 'indigo';
  pain: string;
  how: string;
  output: string;
}> = [
    {
      title: 'Aether',
      subtitle: 'AI analysis and blueprint',
      icon: 'spark',
      tone: 'teal',
      pain: 'Teams know AI should help, but cannot say which process to automate first.',
      how: 'Maps your operations, ranks bottlenecks by impact, and drafts the workflows to fix them.',
      output: 'Business Operations Analysis, blueprint and roadmap',
    },
    {
      title: 'Cervo',
      subtitle: 'AI agent teams',
      icon: 'cervo',
      tone: 'peach',
      pain: 'Chatbots only answer and automations only run. Teams still bridge the two by hand.',
      how: 'Agents you can talk to that also run the workflows you have approved, across your apps.',
      output: 'An agent that takes requests in chat, runs the workflow, reports back, and logs every approval',
    },
    {
      title: 'Workspace',
      subtitle: 'Shared workspace',
      icon: 'mention',
      tone: 'indigo',
      pain: 'Work is split across chat tools, apps and AI whose actions nobody can see.',
      how: 'One thread where people and agents work together, with every action recorded.',
      output: 'An audit trail a manager can review',
    },
  ];

const SYSTEM_ICONS = [
  { name: 'Slack', src: '/integrations/icons/slack.svg' },
  { name: 'Gmail', src: '/integrations/icons/gmail.svg' },
  { name: 'HubSpot', src: '/landing/hero/app-hubspot.svg' },
  { name: 'Odoo', src: '/integrations/icons/odoo-wordmark.svg' },
  { name: 'Salesforce', src: '/integrations/icons/salesforce.svg' },
  { name: 'Outlook', src: '/integrations/icons/outlook.svg' },
  { name: 'Jira', src: '/integrations/icons/jira.svg' },
  { name: 'Notion', src: '/integrations/icons/notion.svg' },
] as const;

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

type Member = { name: string; avatar?: string; agent?: string };
const MEMBERS: Member[] = [
  { name: 'Ben', avatar: 'ben' },
  { name: 'Rachel', avatar: 'rachel' },
  { name: 'Lex', agent: 'leads_qualifier' },
  { name: 'Leah', avatar: 'leah' },
  { name: 'Aira', agent: 'chief_of_staff' },
  { name: 'Finn', agent: 'finance_invoice_ops' },
];
const avatar = (slug: string) => `/landing/avatars/${slug}.webp`;

// Section 4 — Platform architecture: 3 products on 1 governance layer,
// rendered with Aivory's frosted-glass iOS bento cards + AeGlyph icons.
export default function PlatformArchitectureSection() {
  return (
    <section id="features" className={`${s.band} ${s.light} ${s.paleCards}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>The platform</span>
          <h2 className={s.h2}>
            Three products, one rule
            <br />
            <span className={s.dim}>You decide what needs approval</span>
          </h2>
        </div>

        {/* 3 Product Frosted Bento Cards */}
        <div className={s.bentoGrid3}>
          {PRODUCTS.map((p) => (
            <article key={p.title} className={`${s.hwCard} ${s.calm}`} data-ae={p.tone}>
              <div className={s.hwCopy}>
                <AeGlyph name={p.icon} className={s.aeIcon} />
                <h3>
                  {p.title} <span>{p.subtitle}</span>
                </h3>
              </div>
              <p className="text-[15px] leading-[1.55] text-[#1c1c1e]">{p.how}</p>
              <details className={`${s.fold} mt-auto`}>
                <summary>Problem and output</summary>
                <p>{p.pain}</p>
                <p><b>{p.output}</b></p>
              </details>
            </article>
          ))}
        </div>

        {/* Governance Layer + Connected Systems (frosted light bento, matching the rest of the platform) */}
        <article className={`${s.hwCard} ${s.hwCardTight} mt-6`} data-ae="indigo" aria-label="Governance layer and connected systems">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <AeGlyph name="shield" className={s.aeIcon} />
              <div>
                <span className={s.eyebrow}>1 Governance Layer</span>
                <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#1c1c1e] mt-0.5">
                  Every agent action passes policy checks before touching external systems.
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 text-[13px] font-medium text-[#3d474c] border-t lg:border-t-0 lg:border-l border-black/10 pt-4 lg:pt-0 lg:pl-6 shrink-0">
              <span>Approval gates</span>
              <span>Role permissions</span>
              <span>Scoped credentials</span>
              <span>Action audit trail</span>
            </div>
          </div>

          <div className={`${s.hwMock} mt-5`} style={{ padding: '16px 20px', borderRadius: '18px' }}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className={s.eyebrow}>Connected systems &amp; open protocols</span>
              <div className="flex flex-wrap items-center gap-5">
                {SYSTEM_ICONS.map((icon) => (
                  <img
                    key={icon.name}
                    src={icon.src}
                    alt={icon.name}
                    title={icon.name}
                    loading="lazy"
                    className="h-5 w-auto object-contain"
                  />
                ))}
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                  <img src="/integrations/icons/n8n.svg" alt="n8n" className="h-4 w-4 object-contain" loading="lazy" />
                  n8n
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                  <AeGlyph name="mcp" className="w-5 h-5" />
                  MCP
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                  <AeGlyph name="a2a" className="w-5 h-5" />
                  A2A
                </span>
              </div>
            </div>
          </div>
        </article>

        <Tabs
          label="Product highlights"
          items={[
          {
            id: 'aether-builder',
            tab: 'Workflow builder',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="mint">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <AeGlyph name="flow" className={s.aeIcon} />
              <span className={s.eyebrow}>No-code</span>
            </div>
            <h3 className={s.highlightH3}>
              Describe the workflow. Aether builds it and deploys it to n8n.
            </h3>
            <p className={s.highlightSub}>
              Write it in plain language. Review it, test it, and approve it before it goes live.
            </p>
          </div>

          <WorkflowBuilderDemo />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={s.hwMockInset}>
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-sm ring-1 ring-black/5 shrink-0">
                  <img src="/integrations/icons/n8n.svg" alt="n8n" className="h-5 w-5 object-contain" />
                </span>
                <b className="text-[15px] font-semibold text-[#1c1c1e]">
                  Deploy directly to your n8n instance
                </b>
              </div>
              <p className="text-[13.5px] leading-[1.55] text-[#3d474c]">
                Aether ships the finished workflow to your n8n environment by instance URL or through the n8n MCP, and
                can include Cervo as a conversational agent step inside the flow.
              </p>
            </div>
            <div className={s.hwMockInset}>
              <div className="flex items-center gap-3 mb-2">
                <AeGlyph name="done" className="w-8 h-8" />
                <b className="text-[15px] font-semibold text-[#1c1c1e]">
                  Review first, zero lock-in after
                </b>
              </div>
              <p className="text-[13.5px] leading-[1.55] text-[#3d474c]">
                Nothing goes live until your team reviews, tests, and approves it. Once deployed, it runs as a standard
                n8n workflow and stays 100% editable in n8n.
              </p>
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
                <span className={s.eyebrow}>Aivory Mail</span>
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
                <span className="text-[14px] text-[#3d474c]">15 mailboxes for $15 a year in Early Access</span>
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
            id: 'workspace-stage',
            tab: 'Workspace',
            panel: (
              <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="peach">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <AeGlyph name="review" className={s.aeIcon} />
              <span className={s.eyebrow}>Workspace &middot; Shared record</span>
            </div>
            <h3 className={s.highlightH3}>
              One thread where people and agents work side by side.
            </h3>
            <p className={s.highlightSub}>
              Mention teammates or agents in the same room. Approvals, files, and handoffs stay in one auditable record.
            </p>
          </div>

          <div className="mt-6">
            <div className={s.wsh} style={{ marginTop: 0 }} role="img" aria-label="Workspace: where teams and AI agents work side by side">
              <div className={s.wshIn} style={{ overflow: 'hidden' }}>
                <i className={`${s.wshGlow} ${s.wg1}`} />
                <i className={`${s.wshGlow} ${s.wg2}`} />
                <GrainBanner
                  palette={PALETTES.iris}
                  lockup="/landing/brand/workspace-lockup.webp"
                  lockupWidth={42.4}
                  lockupRatio={1018 / 123}
                  copy={<>Where teams and AI<br />agents work side by side</>}
                />
                <img className={s.wshIll} style={{ bottom: '-1.4cqw' }} src="/landing/workspace-illustrated.webp?v=3" alt="" width={1200} height={762} />
                <img className={s.wshReal} style={{ bottom: '-1.4cqw' }} src="/landing/workspace-people.webp?v=3" alt="" width={1200} height={683} />
              </div>
            </div>

            <div className={s.stage} style={{ marginTop: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
              <div className={s.roster} aria-label="Workspace members">
                {MEMBERS.map((m) => (
                  <span key={m.name} className={`${s.person} ${m.agent ? s.agent : ''}`}>
                    {m.name}
                    {m.agent ? (
                      <img className={s.agentPic} src={`/landing/agents/${m.agent}.webp`} alt="" />
                    ) : (
                      <img src={avatar(m.avatar as string)} alt="" />
                    )}
                  </span>
                ))}
              </div>
              <div className={s.chat}>
                <div className={s.msg}>
                  <span className={s.who}>
                    Rachel
                    <img src={avatar('rachel')} alt="" />
                  </span>
                  <p>
                    According to the cutover plan PDF, when do we freeze the old CRM, who owns the cutover, and how long
                    is the rollback window? <span className={s.mention}>@Lex</span>
                  </p>
                </div>
                <div className={s.popup} role="group" aria-label="Agent assignment preview">
                  <small>Assigned in thread &middot; Logged to audit trail</small>
                  <div className={`${s.opt} ${s.optOn}`}>
                    <img className={s.agentPic} src="/landing/agents/leads_qualifier.webp" alt="" />
                    <span>Lex <span className="text-[11.5px] font-medium text-[#5f6f77]">&middot; Agent</span></span>
                    <em>Reading cutover-plan.pdf</em>
                  </div>
                </div>
              </div>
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
