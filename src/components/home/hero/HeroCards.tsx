'use client';

import type { CSSProperties, ReactNode } from 'react';
import styles from './HeroOrbit.module.css';

/* ------------------------------------------------------------------ product UI crops */

/*
 * Three cards show the product itself rather than an illustration. They are
 * rebuilt in markup from the dashboard's own components (the CRM Deals board, the
 * diagnostic report's ScoreRing + ROIMetricTile, the workspace Gantt view:
 * same colours, radii, type scale), with sample data, so they stay sharp at every ring size and carry
 * no account data.
 */

/** CRM pipeline close-up: one stage column of the Deals board, the next stage running off the card. */
const CRM_COLS: { stage: string; tone: 'qualified' | 'proposal'; count: number; total: string; deals: [string, string][] }[] = [
  {
    stage: 'Qualified',
    tone: 'qualified',
    count: 3,
    total: '84,000',
    deals: [
      ['Northwind renewal', 'Northwind · $48,000'],
      ['Acme onboarding', 'Acme Corp · $36,000'],
    ],
  },
  {
    stage: 'Proposal',
    tone: 'proposal',
    count: 2,
    total: '61,500',
    deals: [
      ['Halden rollout', 'Halden · $40,000'],
      ['Kite pilot', 'Kite Labs · $21,500'],
    ],
  },
];
const UiCrm = () => (
  <div className={styles.uiCrm} aria-hidden="true">
    {CRM_COLS.map((col) => (
      <section key={col.stage} className={styles.uiCrmCol}>
        <header>
          <i data-tone={col.tone} />
          <b>{col.stage}</b>
          <span>{col.count}</span>
          <em>{col.total}</em>
        </header>
        {col.deals.map(([title, meta]) => (
          <p key={title}>
            <b>{title}</b>
            {meta}
          </p>
        ))}
      </section>
    ))}
  </div>
);

/** Diagnostic report close-up: readiness ring plus two Financial Case cells. */
const RING_R = 24;
const RING_C = 2 * Math.PI * RING_R;
const UiReport = () => (
  <div className={styles.uiReport} aria-hidden="true">
    <div className={styles.uiScore}>
      <svg viewBox="0 0 64 64" width="54" height="54">
        <circle cx="32" cy="32" r={RING_R} className={styles.uiRingTrack} />
        <circle
          cx="32"
          cy="32"
          r={RING_R}
          className={styles.uiRingArc}
          strokeDasharray={`${(RING_C * 0.72).toFixed(1)} ${RING_C.toFixed(1)}`}
          transform="rotate(-90 32 32)"
        />
        <text x="32" y="33.5" className={styles.uiRingNum}>
          72
        </text>
      </svg>
      <span>
        <b>Sample report</b>
        <em>AI readiness</em>
      </span>
    </div>
    <dl className={styles.uiMetrics}>
      <div>
        <dt>Bottlenecks</dt>
        <dd>Ranked</dd>
      </div>
      <div>
        <dt>Workflows</dt>
        <dd>Scoped</dd>
      </div>
    </dl>
  </div>
);

/** Workspace people & agents pills over a floral workspace backdrop. */
const THREAD_PILLS: { name: string; src: string; agent?: boolean }[] = [
  { name: 'Ben', src: '/landing/avatars/ben.webp' },
  { name: 'Rachel', src: '/landing/avatars/rachel.webp' },
  { name: 'Lex', src: '/landing/hero/head-lex.webp', agent: true },
  { name: 'Leah', src: '/landing/avatars/leah.webp' },
  { name: 'Aira', src: '/landing/hero/head-aira.webp', agent: true },
  { name: 'Finn', src: '/landing/hero/head-finn.webp', agent: true },
];
const UiWorkspaceThread = () => (
  <div className={styles.uiThread} aria-hidden="true">
    <div className={styles.uiThreadGrid}>
      {THREAD_PILLS.map((p) => (
        <span key={p.name} className={p.agent ? `${styles.uiThreadPill} ${styles.uiThreadPillAgent}` : styles.uiThreadPill}>
          <span>{p.name}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt="" loading="lazy" decoding="async" />
        </span>
      ))}
    </div>
  </div>
);

/** Clean mini workflow-node chain on translucent glass (replaces loud floral/glitch image). */
const UiWorkflow = () => (
  <div className={styles.uiMiniStack} aria-hidden="true">
    <div className={styles.uiMiniRow}>
      <span className={styles.uiDotBlue} />
      <b>Inbound trigger</b>
      <em>Live</em>
    </div>
    <div className={styles.uiMiniConnector} />
    <div className={styles.uiMiniRow}>
      <span className={styles.uiDotEmerald} />
      <b>Deploy to n8n</b>
      <em>Ready</em>
    </div>
  </div>
);

/** Clean approval-gate micro UI on translucent glass (replaces loud floral/glitch image). */
const UiApproval = () => (
  <div className={styles.uiMiniStack} aria-hidden="true">
    <div className={styles.uiMiniRow}>
      <span className={styles.uiDotAmber} />
      <b>Send invoice #412</b>
      <em>Owner</em>
    </div>
    <div className={styles.uiMiniActions}>
      <span className={styles.uiChipApprove}>Approve</span>
      <span className={styles.uiChipMuted}>Audit log</span>
    </div>
  </div>
);

/** Aivory Mail: app mark over a pure SVG geometric lattice (no stray hex text in the DOM). */
const UiMail = () => (
  <div className={styles.mail} aria-hidden="true">
    <svg viewBox="0 0 196 196" width="196" height="196" className="absolute inset-0 opacity-25">
      <defs>
        <pattern id="mail-grid" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#ffffff" />
          <rect x="6" y="1.5" width="5" height="1" rx="0.5" fill="#ffffff" opacity="0.55" />
        </pattern>
      </defs>
      <rect width="196" height="196" fill="url(#mail-grid)" />
    </svg>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/integrations/icons/aivory-mail.svg?v=2" alt="" width={92} height={92} loading="lazy" decoding="async" />
  </div>
);

/* ------------------------------------------------------------------ card bodies */

/** Bump (and rename the files) whenever the renders change: Cloudflare caches
 *  /landing/* for a year, so a new image needs a new URL. */
const RENDER_VERSION = 'v15';

/** The whole card art, baked to one WebP: a gradient sampled from the brand references, one clear-glass
    object in extreme close-up refracting it, and the film grain (scripts/hero-renders/glass). */
const Render = ({ name }: { name: string }) => (
  <img
    className={styles.render}
    src={`/landing/hero/render-${name}-${RENDER_VERSION}.webp`}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    draggable={false}
  />
)

const IMG = '/landing/hero';
const ICONS = '/integrations/icons';

/** Two tidy rows of four, each mark in the same 30px box. */
const APP_ICONS: string[] = [
  `${IMG}/app-gmail.svg`,
  `${ICONS}/slack.svg`,
  `${ICONS}/notion.svg`,
  `${IMG}/app-hubspot.svg`,
  `${ICONS}/google-calendar.svg`,
  `${ICONS}/shopify.svg`,
  `${ICONS}/jira.svg`,
  `${ICONS}/odoo.svg`,
];

type Head = { name: string; w: number; x: number; y: number; r: number; far?: boolean };
const HEADS: Head[] = [
  { name: 'ofira', w: 44, x: 6, y: 74, r: 9, far: true },
  { name: 'finn', w: 54, x: 128, y: 12, r: 10 },
  { name: 'teo', w: 66, x: 20, y: 14, r: -8 },
  { name: 'geno', w: 48, x: 138, y: 72, r: -7, far: true },
  { name: 'lex', w: 46, x: 84, y: 2, r: 5 },
  { name: 'aira', w: 80, x: 60, y: 40, r: 3 },
];

export type CardDef = {
  id: string;
  href: string;
  title: string;
  support: string;
  /** Extra class names from the module (surface + palette). */
  classes: string[];
  body: (o: { decorative: boolean }) => ReactNode;
};

const cap = (text: string) => <span className={styles.cap}>{text}</span>;
/** Dark UI cards: live caption on a folder-shaped liquid-glass pane, the shape baked into the gradient cards. */
const uiCap = (text: string) => <span className={`${styles.cap} ${styles.fold}`}>{text}</span>;
/** Caption for the baked cards. The folder-shaped liquid-glass pane behind it is part of the WebP
    (sized to this caption at 196px), so the moving rails need no live blur. */
const glassCap = (text: string) => <span className={`${styles.cap} ${styles.folder}`}>{text}</span>;


export const HERO_CARDS: CardDef[] = [
  {
    id: 'ui-report',
    href: '#sample-report',
    title: 'Find where operations stall',
    support: 'A ranked list of bottlenecks, with a plan to fix them.',
    classes: ['ui', 'uiLight'],
    body: () => (
      <>
        <UiReport />
        {uiCap('Find where operations stall')}
      </>
    ),
  },
  {
    id: 'automate',
    href: '#aether-builder',
    title: 'Describe a workflow. Deploy it to n8n.',
    support: 'Review it, test it, approve it. Edit it in n8n anytime.',
    classes: ['ui', 'uiLight'],
    body: () => (
      <>
        <UiWorkflow />
        {uiCap('Describe a workflow. Deploy it to n8n.')}
      </>
    ),
  },
  {
    id: 'team',
    href: '#features',
    title: 'Agents that talk and act',
    support: 'Cervo agents answer in chat and run the workflows you approved.',
    classes: ['glass'],
    body: () => (
      <>
        <div className={styles.heads} aria-hidden="true">
          {HEADS.map((h, i) => (
            <i
              key={h.name}
              className={h.far ? styles.far : undefined}
              style={
                {
                  width: h.w,
                  left: h.x,
                  top: h.y,
                  '--r': `${h.r}deg`,
                  animationDuration: `${(5.5 + i * 0.8).toFixed(1)}s`,
                  animationDelay: `-${(i * 1.1).toFixed(1)}s`,
                } as CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${IMG}/head-${h.name}.webp`} alt="" loading="lazy" decoding="async" />
            </i>
          ))}
        </div>
        {cap('Agents that talk and act')}
      </>
    ),
  },
  {
    id: 'audit',
    href: '#privacy-section',
    title: 'Approval before anything changes',
    support: 'Every action has an owner and an audit trail.',
    classes: ['ui', 'uiLight'],
    body: () => (
      <>
        <UiApproval />
        {uiCap('Approval before anything changes')}
      </>
    ),
  },
  {
    id: 'mail',
    href: '#cervo-inbox',
    title: 'Every agent, its own inbox',
    support: 'Use your mailbox, or give each agent its own with Aivory Mail.',
    classes: ['ui'],
    body: () => (
      <>
        <UiMail />
        {uiCap('Every agent, its own inbox')}
      </>
    ),
  },
  {
    id: 'ui-timeline',
    href: '#workspace-stage',
    title: 'People and agents, one thread',
    support: 'Assign work to people or agents in one place.',
    classes: ['ui', 'uiLight'],
    body: () => (
      <>
        <UiWorkspaceThread />
        {uiCap('People and agents, one thread')}
      </>
    ),
  },
];

/** One card: the surface classes plus its body. */
export function HeroCard({ def, decorative = false }: { def: CardDef; decorative?: boolean }) {
  const cls = [styles.card, ...def.classes.map((c) => styles[c])].join(' ');
  return (
    <a
      href={def.href}
      className={cls}
      data-card={def.id}
      aria-label={`${def.title}. ${def.support}`}
      tabIndex={decorative ? -1 : undefined}
    >
      {def.body({ decorative })}
      <span className={styles.hcSupport} aria-hidden="true">
        {def.support}
      </span>
      <i className={styles.frame} aria-hidden="true" />
    </a>
  );
}
