import type { ReactNode } from 'react';
import s from './landing.module.css';
import c from './operatingCycle.module.css';
import LandingCta from './LandingCta';
import AeGlyph, { type GlyphName } from './AeGlyph';
import ApprovalDemo from './ApprovalDemo';

type Row = { title: string; note: string; tag: string };

/** Ranked list; the first row is the overdue-invoice case the section follows. */
function RankedRows({ rows }: { rows: Row[] }) {
  return (
    <ol className={s.aePlan}>
      {rows.map((row, i) => (
        <li key={row.title}>
          <b>{i + 1}</b>
          <span>
            {row.title}
            <small className={c.sub}>{row.note}</small>
          </span>
          <em className={i === 0 ? c.first : undefined}>{row.tag}</em>
        </li>
      ))}
    </ol>
  );
}

function UnderstandDemo() {
  return (
    <>
      <div className={s.hwMockRow}>
        <span>
          <small>Operational health score</small>
          <b className={c.block}>Sample company</b>
        </span>
        <span className={c.score}>
          68<em>/ 100</em>
        </span>
      </div>
      <div className={s.hwMockRow}>
        <small>Where work gets stuck</small>
      </div>
      <RankedRows
        rows={[
          { title: 'Overdue invoices chased by hand', note: 'High impact, Gmail + Odoo', tag: 'Start here' },
          { title: 'Discount approvals lost in chat', note: 'Slack', tag: 'Medium impact' },
          { title: 'Weekly pipeline report built by hand', note: 'HubSpot', tag: 'Medium impact' },
        ]}
      />
    </>
  );
}

function TransformDemo() {
  return (
    <>
      <div className={s.hwMockRow}>
        <small>Your blueprint</small>
      </div>
      <RankedRows
        rows={[
          { title: 'Overdue invoice reminder', note: 'Fixes your biggest bottleneck', tag: 'Now' },
          { title: 'Discount approval routing', note: 'One owner, one place to approve', tag: 'Next' },
          { title: 'Monday pipeline report', note: 'Built from live HubSpot data', tag: 'Later' },
        ]}
      />
      <div className={s.hwMockRow}>
        <span>Workflow owner</span>
        <b>Rachel, Finance</b>
      </div>
    </>
  );
}

const AUDIT = [
  { time: '09:14', what: 'Finn drafted the reminder', note: 'Source: Odoo' },
  { time: '09:17', what: 'Rachel approved it', note: 'Workflow owner', ok: true },
  { time: '09:17', what: 'Reminder sent', note: 'Gmail', ok: true },
  { time: '09:17', what: 'Run logged', note: 'Your n8n instance', ok: true },
];

function OperateDemo() {
  return (
    <>
      <div className={s.hwMockRow}>
        <small>Audit trail, invoice #412</small>
      </div>
      <ol className={s.hwAudit} style={{ padding: 0 }}>
        {AUDIT.map((entry) => (
          <li key={entry.what}>
            <i data-ok={entry.ok || undefined} />
            <span>
              {entry.what}
              <span className={c.sub}>{entry.note}</span>
            </span>
            <small>{entry.time}</small>
          </li>
        ))}
      </ol>
    </>
  );
}

const STEPS: Array<{
  id: string;
  name: string;
  question: string;
  body: string;
  get: string;
  icon: GlyphName;
  tone: 'teal' | 'peach' | 'indigo' | 'mint';
  link: { label: string; href: string };
  demo: ReactNode;
}> = [
  {
    // The hero cards and footer link to `#sample-report`.
    id: 'sample-report',
    name: 'Understand',
    question: 'Where do I even start?',
    body: "Tell Aivory how your business runs today. It ranks what slows you down, so you don't have to guess where AI fits",
    get: 'A clear starting point, with your bottlenecks ranked',
    icon: 'eye',
    tone: 'teal',
    link: { label: 'See sample reports', href: '/samples' },
    demo: <UnderstandDemo />,
  },
  {
    id: 'step-transform',
    name: 'Transform',
    question: 'What should I fix first?',
    body: 'Not everything needs fixing at once. Your blueprint shows what to do now, what comes next and what can wait',
    get: 'A step-by-step plan, with an owner for the work',
    icon: 'plan',
    tone: 'peach',
    link: { label: 'See how the blueprint works', href: '/product/strategy#blueprint' },
    demo: <TransformDemo />,
  },
  {
    id: 'step-execute',
    name: 'Execute',
    question: 'Is it safe to let AI act?',
    body: 'AI prepares the work in the tools you already use. You decide what needs your approval before it goes out',
    get: 'A working no-code workflow that you control',
    icon: 'flow',
    tone: 'mint',
    link: { label: 'See workflow demo', href: '#aether-builder' },
    demo: <ApprovalDemo />,
  },
  {
    id: 'step-operate',
    name: 'Operate',
    question: 'How will I know what AI did?',
    body: 'See what was done, who approved it and when, without asking around',
    get: 'A clear record of every action',
    icon: 'review',
    tone: 'indigo',
    link: { label: 'See workspace demo', href: '#workspace-stage' },
    demo: <OperateDemo />,
  },
];

// Section 3 — Operating cycle: one overdue invoice followed through four stacked steps.
export default function OperatingCycleSection() {
  return (
    <section id="operating-cycle" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>How it works</span>
          <h2 className={s.h2}>
            Not sure where to start with AI?
            <br />
            <span className={s.dim}>Start with how your business works</span>
          </h2>
          <p className={s.lede}>
            Aivory shows you what&apos;s slowing your business down and what to fix first, then helps you build the AI
            workflows that fix it
          </p>
          <div className={s.row} style={{ justifyContent: 'center', marginTop: 24 }}>
            <LandingCta href="/free-diagnostic" signupLocation="how_it_works_top">
              Find my starting point
            </LandingCta>
          </div>
        </div>

        <div className={c.steps}>
          <nav aria-label="The four steps" className={c.nav}>
            {STEPS.map((step) => (
              <a key={step.id} href={`#${step.id}`}>
                {step.name}
              </a>
            ))}
          </nav>
          {STEPS.map((step, i) => (
            <article
              key={step.id}
              id={step.id}
              className={`${s.hwCard} ${s.hwCardTight} ${c.card}`}
              data-ae={step.tone}
            >
              <div className={c.copy}>
                <div className={c.step}>
                  <AeGlyph name={step.icon} className={s.aeIcon} />
                  <span className={s.eyebrow}>
                    Step {i + 1}: {step.name}
                  </span>
                </div>
                <h3 className={s.highlightH3}>{step.question}</h3>
                <p className={s.highlightSub}>{step.body}</p>
                <div className={c.get}>
                  <span>You get</span>
                  <b>{step.get}</b>
                </div>
                <a href={step.link.href} className={`${s.hwMockLink} ${c.link}`}>
                  {step.link.label} <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
              <div className={`${s.hwMockInset} ${c.demo}`}>{step.demo}</div>
            </article>
          ))}
        </div>

        <div className={`${s.row} ${s.aeCta}`}>
          <LandingCta href="/free-diagnostic" signupLocation="how_it_works">
            Find my starting point
          </LandingCta>
          <LandingCta ghost external href="/samples">
            See sample reports
          </LandingCta>
          <LandingCta ghost href="#product-film">
            Watch 90s walkthrough
          </LandingCta>
        </div>
        <p className={c.note}>
          No AI experience needed
          <br />
          Examples show a sample company with illustrative data
        </p>
      </div>
    </section>
  );
}
