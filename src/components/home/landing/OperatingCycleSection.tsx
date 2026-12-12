import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph, { type GlyphName } from './AeGlyph';
import Tabs from './Tabs';
import { SampleReportCard } from './ImpactStudiesSection';

const STEPS: Array<{
  num: string;
  step: string;
  line: string;
  output: string;
  icon: GlyphName;
  tone: 'teal' | 'peach' | 'indigo' | 'mint';
  linkLabel: string;
  href: string;
  preview: 'understand' | 'transform' | 'execute' | 'operate';
}> = [
  {
    num: '01',
    step: 'Understand',
    line: 'Where do we even start?',
    output: 'The diagnostic finds the leak',
    icon: 'eye',
    tone: 'teal',
    linkLabel: 'View sample report',
    href: '#sample-report',
    preview: 'understand',
  },
  {
    num: '02',
    step: 'Transform',
    line: 'What comes first?',
    output: 'The blueprint puts it first',
    icon: 'plan',
    tone: 'peach',
    linkLabel: 'View sample blueprint',
    href: '#sample-report',
    preview: 'transform',
  },
  {
    num: '03',
    step: 'Execute',
    line: 'Is it safe to let AI act?',
    output: 'The reminder is drafted, then waits for you',
    icon: 'flow',
    tone: 'mint',
    linkLabel: 'See workflow demo',
    href: '#aether-builder',
    preview: 'execute',
  },
  {
    num: '04',
    step: 'Operate',
    line: 'How do we know it happened?',
    output: 'Every step is on record',
    icon: 'review',
    tone: 'indigo',
    linkLabel: 'See workspace demo',
    href: '#workspace-stage',
    preview: 'operate',
  },
];

function StepPreview({ kind }: { kind: 'understand' | 'transform' | 'execute' | 'operate' }) {
  if (kind === 'understand') return null; // step 01 renders the sample report instead
  if (kind === 'transform') {
    return (
      <ol className={s.aePlan}>
        <li className="!py-2 text-[13px]">
          <b data-c="blue">1</b>
          <span>Overdue invoice reminder</span>
          <em>Priority 1</em>
        </li>
        <li className="!py-2 text-[13px]">
          <b data-c="orange">2</b>
          <span>Approval routing</span>
          <em>Priority 2</em>
        </li>
        <li className="!py-2 text-[13px]">
          <b data-c="blue">3</b>
          <span>Weekly report</span>
          <em>Priority 3</em>
        </li>
      </ol>
    );
  }
  if (kind === 'execute') {
    return (
      <div className="grid gap-3">
        <div className={s.hwApproveTop}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={s.hwAv}
            src="/landing/agents/finance_invoice_ops.webp"
            alt=""
            width={40}
            height={40}
          />
          <div>
            <b>Overdue invoice reminder</b>
            <small>Odoo &rarr; Cervo &rarr; your n8n instance</small>
          </div>
          <span className={s.statusDot}><i />Approval gate</span>
        </div>
        <div className={s.hwBtns} style={{ marginTop: 0 }}>
          <span data-p>Approve &amp; send</span>
          <span>Edit draft</span>
        </div>
      </div>
    );
  }
  return (
    <ol className={s.hwAudit} style={{ padding: 0 }}>
      <li className="!py-2 text-[12.5px]">
        <i />
        <span>@Finn drafted overdue reminder</span>
        <small>09:14</small>
      </li>
      <li className="!py-2 text-[12.5px]">
        <i data-ok />
        <span>Approved by Rachel</span>
        <small>09:17</small>
      </li>
      <li className="!py-2 text-[12.5px]">
        <i data-ok />
        <span>Reminder sent and logged</span>
        <small>09:17</small>
      </li>
    </ol>
  );
}

// Section 3 — Operating cycle: 4 frosted-glass bento cards matching Aivory's iOS light bento style.
export default function OperatingCycleSection() {
  return (
    <section id="operating-cycle" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>How it works</span>
          <h2 className={s.h2}>
            Identify the bottlenecks
            <br />
            <span className={s.dim}>before you scale</span>
          </h2>
          <p className={s.lede}>
            We start with your business, not the technology. In sales, operations or finance, every bottleneck goes through the same four steps
          </p>
        </div>

        <Tabs
          label="The four steps"
          items={STEPS.map((item) => ({
            // `#sample-report` links (hero cards, footer, step 02) open step 01.
            id: item.preview === 'understand' ? 'sample-report' : `step-${item.preview}`,
            tab: `${item.num} ${item.step}`,
            panel: item.preview === 'understand' ? (
              <div className="grid gap-5">
                <div className="text-center">
                  <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-[#1c1c1e]">
                    {item.step} <span className="font-normal text-[#6e6e73]">{item.line}</span>
                  </h3>
                  <p className="mt-2 text-[14px] text-[#6e6e73]">
                    {item.output}. Sample report with illustrative data; impact studies are published after client sign-off
                  </p>
                </div>
                <SampleReportCard />
              </div>
            ) : (
            <article className={`${s.hwCard} ${s.stepPanel}`} data-ae={item.tone}>
              <div className={s.hwCopy}>
                <div className="flex items-center justify-between gap-3">
                  <AeGlyph name={item.icon} className={s.aeIcon} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#6e6e73]">
                    Step {item.num}
                  </span>
                </div>
                <h3>
                  {item.step} <span>{item.line}</span>
                </h3>
              </div>

              <div className={s.hwMock}>
                <div className={s.hwMockInner}>
                  <div className={s.hwMockRow}>
                    <small>Example: overdue invoice</small>
                  </div>
                  <p className="text-[14.5px] font-semibold leading-[1.45] text-[#1c1c1e]">
                    {item.output}
                  </p>
                  <StepPreview kind={item.preview} />
                  <a href={item.href} className={s.hwMockLink}>
                    {item.linkLabel} <span aria-hidden="true">&rarr;</span>
                  </a>
                  <div className={s.hwProgress} aria-hidden="true">
                    {STEPS.map((other) => (
                      <i key={other.step} data-on={other.num <= item.num ? '' : undefined} />
                    ))}
                  </div>
                </div>
              </div>
            </article>
            ),
          }))}
        />

        <div className={`${s.row} ${s.aeCta}`}>
          <LandingCta ghost href="#product-film">
            Watch 90s walkthrough
          </LandingCta>
        </div>
      </div>
    </section>
  );
}
