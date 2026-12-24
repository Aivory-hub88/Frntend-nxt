import type { ReactNode } from 'react';
import s from './landing.module.css';
import c from './operatingCycle.module.css';
import LandingCta from './LandingCta';
import StepNav from './StepNav';
import ApprovalDemo from './ApprovalDemo';

type Row = { title: string; note: string; tag?: string };

/** Ranked list; the first row is the overdue-invoice case the section follows. */
function RankedRows({ rows }: { rows: Row[] }) {
  return (
    <ol className={c.rows}>
      {rows.map((row, i) => (
        <li key={row.title}>
          <span className={c.rank}>{i + 1}</span>
          <span className={c.rowText}>
            <b>{row.title}</b>
            <small>{row.note}</small>
          </span>
          {row.tag && <em>{row.tag}</em>}
        </li>
      ))}
    </ol>
  );
}

function UnderstandDemo() {
  return (
    <>
      <div className={c.score}>
        <div>
          <small>Operational health score</small>
          <b>Sample company</b>
        </div>
        <span>
          68<small> / 100</small>
        </span>
      </div>
      <div className={c.label}>
        <span>Where work gets stuck</span>
      </div>
      <RankedRows
        rows={[
          { title: 'Overdue invoices chased by hand', note: 'High impact, Gmail + Odoo', tag: 'Start here' },
          { title: 'Discount approvals lost in chat', note: 'Medium impact, Slack' },
          { title: 'Weekly pipeline report built by hand', note: 'Medium impact, HubSpot' },
        ]}
      />
    </>
  );
}

function TransformDemo() {
  return (
    <>
      <div className={c.label}>
        <span>Your blueprint</span>
        <span>What to do when</span>
      </div>
      <RankedRows
        rows={[
          { title: 'Overdue invoice reminder', note: 'Fixes your biggest bottleneck', tag: 'Now' },
          { title: 'Discount approval routing', note: 'One owner, one place to approve', tag: 'Next' },
          { title: 'Monday pipeline report', note: 'Built from live HubSpot data', tag: 'Later' },
        ]}
      />
      <div className={c.owner}>
        <span>Workflow owner</span>
        <b>Rachel, Finance</b>
      </div>
    </>
  );
}

const AUDIT = [
  { time: '09:14', what: 'Finn drafted the reminder', note: 'Source: Odoo' },
  { time: '09:17', what: 'Rachel approved it', note: 'Workflow owner', approval: true },
  { time: '09:17', what: 'Reminder sent', note: 'Gmail' },
  { time: '09:17', what: 'Run logged', note: 'Your n8n instance' },
];

function OperateDemo() {
  return (
    <>
      <div className={c.label}>
        <span>Audit trail</span>
        <span>Invoice #412</span>
      </div>
      <ol className={c.audit}>
        {AUDIT.map((entry) => (
          <li key={entry.what} data-approval={entry.approval || undefined}>
            <time>{entry.time}</time>
            <span>
              <b>{entry.what}</b>
              <small>{entry.note}</small>
            </span>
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
    link: { label: 'See sample reports', href: '/samples' },
    demo: <UnderstandDemo />,
  },
  {
    id: 'step-transform',
    name: 'Transform',
    question: 'What should I fix first?',
    body: 'Not everything needs fixing at once. Your blueprint shows what to do now, what comes next and what can wait',
    get: 'A step-by-step plan, with an owner for the work',
    link: { label: 'See how the blueprint works', href: '/product/strategy#blueprint' },
    demo: <TransformDemo />,
  },
  {
    id: 'step-execute',
    name: 'Execute',
    question: 'Is it safe to let AI act?',
    body: 'AI prepares the work in the tools you already use, then waits. Nothing goes out until you approve it',
    get: 'A working no-code workflow that you control',
    link: { label: 'See workflow demo', href: '#aether-builder' },
    demo: <ApprovalDemo />,
  },
  {
    id: 'step-operate',
    name: 'Operate',
    question: 'How will I know what AI did?',
    body: 'See what was done, who approved it and when, without asking around',
    get: 'A clear record of every action',
    link: { label: 'See workspace demo', href: '#workspace-stage' },
    demo: <OperateDemo />,
  },
];

// Section 3 — Operating cycle: one overdue invoice followed through four stacked steps.
export default function OperatingCycleSection() {
  return (
    // `clip` instead of the band's `hidden`: a hidden overflow would stop the step nav from sticking.
    <section id="operating-cycle" className={`${s.band} ${s.light}`} style={{ overflow: 'clip' }}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>How it works</span>
          <h2 className={s.h2}>
            Not sure where to start with AI?
            <br />
            <span className={s.dim}>Start with how your business works</span>
          </h2>
          <p className={s.lede}>
            You don&apos;t need an AI plan to begin. Aivory finds where work gets stuck, shows you what to fix first,
            then helps you put AI to work there
          </p>
        </div>

        <div className={c.steps}>
          <StepNav steps={STEPS.map(({ id, name }) => ({ id, name }))} />
          {STEPS.map((step, i) => (
            <article key={step.id} id={step.id} className={c.card}>
              <div className={c.copy}>
                <span className={c.step}>
                  Step {i + 1}: {step.name}
                </span>
                <h3>{step.question}</h3>
                <p>{step.body}</p>
                <div className={c.get}>
                  <small>You get</small>
                  <b>{step.get}</b>
                </div>
                <a href={step.link.href}>{step.link.label}</a>
              </div>
              <div className={c.demo}>{step.demo}</div>
            </article>
          ))}
        </div>

        <div className={`${s.row} ${s.aeCta}`}>
          <LandingCta href="/free-diagnostic" signupLocation="how_it_works">
            Find my starting point
          </LandingCta>
          <LandingCta ghost href="#product-film">
            Watch 90s walkthrough
          </LandingCta>
        </div>
        <p className={c.note}>
          Free diagnostic, no AI experience needed
          <br />
          Examples show a sample company with illustrative data
        </p>
      </div>
    </section>
  );
}
