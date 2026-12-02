'use client';

import type { ReactNode } from 'react';
import styles from './HeroOrbit.module.css';

export type CardDef = {
  id: string;
  title: string;
  supporting: string;
  href: string;
  classes: string[];
  body: () => ReactNode;
};

const RENDER_VERSION = 'v15';
const Render = ({ name }: { name: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    className={styles.render}
    src={`/landing/hero/render-${name}-${RENDER_VERSION}.webp`}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    draggable={false}
  />
);

/* ------------------------------------------------------------------ 1. Sample AI Readiness Report */
const RING_R = 16;
const RING_C = 2 * Math.PI * RING_R;
const UiReadiness = () => (
  <div className={styles.hcMock} aria-hidden="true">
    <div className={styles.hcTopRow}>
      <div className={styles.hcRingWrap}>
        <svg viewBox="0 0 40 40" width="34" height="34">
          <circle cx="20" cy="20" r={RING_R} className={styles.uiRingTrack} />
          <circle
            cx="20"
            cy="20"
            r={RING_R}
            className={styles.uiRingArc}
            strokeDasharray={`${(RING_C * 0.72).toFixed(1)} ${RING_C.toFixed(1)}`}
            transform="rotate(-90 20 20)"
          />
          <text x="20" y="22.5" className={styles.hcRingNum}>72</text>
        </svg>
      </div>
      <span className={styles.hcPill}>Sample report</span>
    </div>
    <ul className={styles.hcList}>
      <li><span>Invoice approval</span><em>3d</em></li>
      <li><span>Vendor setup</span><em>2d</em></li>
      <li><span>Board deck</span><em>1d</em></li>
    </ul>
  </div>
);

/* ------------------------------------------------------------------ 2. Describe workflow -> n8n */
const UiN8n = () => (
  <div className={styles.hcMock} aria-hidden="true">
    <div className={styles.hcSplit}>
      <div className={styles.hcPromptBox}>
        &ldquo;Send a reminder to clients whose invoice is 7 days overdue&rdquo;
      </div>
      <div className={styles.hcNodes}>
        <span>Odoo</span>
        <i>&rarr;</i>
        <span>Cervo</span>
        <i>&rarr;</i>
        <span>Mail</span>
      </div>
    </div>
    <div className={styles.hcBtnRow}>
      <span>Review</span>
      <span>Test</span>
      <span data-p>Approve</span>
    </div>
    <div className={styles.hcN8nBadge}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/integrations/icons/n8n.svg" alt="" width={11} height={11} />
      <span>Deployed to n8n</span>
    </div>
  </div>
);

/* ------------------------------------------------------------------ 3. Agents that talk and act */
const UiCervoChat = () => (
  <div className={styles.hcMock} aria-hidden="true">
    <div className={styles.hcTopRow}>
      <span className={styles.hcAgentName}>Finn &middot; Cervo</span>
      <span className={styles.hcPill}>Example</span>
    </div>
    <div className={styles.hcBubbleUser}>
      Prepare this week&apos;s overdue invoice reminders.
    </div>
    <div className={styles.hcBubbleAi}>
      <span>4 reminders ready.</span>
      <span className={styles.hcMiniBtn}>Run workflow</span>
    </div>
    <div className={styles.hcStatusLine}>Drafted, 1 held for approval</div>
  </div>
);

/* ------------------------------------------------------------------ 4. Approval before anything changes */
const UiGovernance = () => (
  <div className={styles.hcOverlayMock} aria-hidden="true">
    <div className={styles.hcApproveBox}>
      <div className={styles.hcApproveTitle}>Invoice over $500. Waiting for approval</div>
      <div className={styles.hcApproveBtns}>
        <span data-p>Approve</span>
        <span>Reject</span>
      </div>
    </div>
    <ul className={styles.hcAuditRows}>
      <li><b>Rachel</b><span>Drafted</span><em>09:14</em></li>
      <li><b>Finn</b><span>Held</span><em>09:14</em></li>
      <li><b>Rachel</b><span>Approved</span><em>09:17</em></li>
    </ul>
  </div>
);

/* ------------------------------------------------------------------ 5. Every agent, its own inbox */
const UiInbox = () => (
  <div className={styles.hcDarkMock} aria-hidden="true">
    <svg viewBox="0 0 196 196" width="196" height="196" className={styles.hcLattice} aria-hidden="true">
      <defs>
        <pattern id="mail-grid-hero" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#ffffff" />
          <rect x="6" y="1.5" width="5" height="1" rx="0.5" fill="#ffffff" opacity="0.45" />
        </pattern>
      </defs>
      <rect width="196" height="196" fill="url(#mail-grid-hero)" />
    </svg>
    <div className={styles.hcDarkTop}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/integrations/icons/aivory-mail.svg" alt="" width={20} height={20} className="rounded-[5px]" />
      <span className={styles.hcDarkTag}>First contact needs approval</span>
    </div>
    <ul className={styles.hcMailRows}>
      <li><span>INV-0412</span><em data-s="draft">Drafted</em></li>
      <li><span>New vendor</span><em data-s="held">Held</em></li>
      <li><span>PO #884</span><em data-s="ok">Approved</em></li>
    </ul>
  </div>
);

/* ------------------------------------------------------------------ 6. People and agents, one thread */
const UiThread = () => (
  <div className={styles.hcMock} aria-hidden="true">
    <div className={styles.hcThreadMsg}>
      <b>Rachel:</b> <span className={styles.hcMention}>@Finn</span> send Q4 close summary
    </div>
    <div className={styles.hcThreadInline}>
      <span>Finn drafted reply</span>
      <span className={styles.hcMiniBtn}>Approve</span>
    </div>
    <div className={styles.hcStatusLine}>Logged in shared thread</div>
  </div>
);

export const HERO_CARDS: CardDef[] = [
  {
    id: 'readiness',
    title: 'Find where operations stall',
    supporting: 'A ranked list of bottlenecks, with a plan to fix them.',
    href: '#sample-report',
    classes: ['ui', 'uiLight'],
    body: () => <UiReadiness />,
  },
  {
    id: 'n8n-builder',
    title: 'Describe a workflow. Deploy it to n8n.',
    supporting: 'Review it, test it, approve it. Edit it in n8n anytime.',
    href: '#aether-builder',
    classes: ['ui', 'uiLight'],
    body: () => <UiN8n />,
  },
  {
    id: 'cervo-agents',
    title: 'Agents that talk and act',
    supporting: 'Cervo agents answer in chat and run the workflows you approved.',
    href: '#features',
    classes: ['ui', 'uiLight'],
    body: () => <UiCervoChat />,
  },
  {
    id: 'governance',
    title: 'Approval before anything changes',
    supporting: 'Every action has an owner and an audit trail.',
    href: '#privacy-section',
    classes: ['shot'],
    body: () => (
      <>
        <Render name="audit" />
        <UiGovernance />
      </>
    ),
  },
  {
    id: 'agent-inbox',
    title: 'Every agent, its own inbox',
    supporting: 'Use your mailbox, or give each agent its own with Aivory Mail.',
    href: '#cervo-inbox',
    classes: ['ui'],
    body: () => <UiInbox />,
  },
  {
    id: 'workspace-thread',
    title: 'People and agents, one thread',
    supporting: 'Assign work to people or agents in one place.',
    href: '#workspace-stage',
    classes: ['ui', 'uiLight'],
    body: () => <UiThread />,
  },
];

export function HeroCard({ def, decorative = false }: { def: CardDef; decorative?: boolean }) {
  const cls = [styles.card, styles.hcCard, ...def.classes.map((c) => styles[c])].join(' ');
  const isLight = def.classes.includes('uiLight');
  const capCls = isLight ? `${styles.cap} ${styles.fold}` : `${styles.cap} ${styles.folder}`;

  return (
    <a
      href={def.href}
      className={cls}
      data-card={def.id}
      aria-label={decorative ? undefined : `${def.title}. ${def.supporting}`}
      tabIndex={decorative ? -1 : 0}
    >
      {def.body()}
      <span className={capCls}>
        <span className={styles.hcTitle}>{def.title}</span>
        <span className={styles.hcSupport}>{def.supporting}</span>
      </span>
      <i className={styles.frame} aria-hidden="true" />
    </a>
  );
}
