import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph, { type GlyphName } from './AeGlyph';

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
  if (kind === 'understand') {
    return (
      <div className="grid gap-2.5">
        <div className={s.aeSource} style={{ paddingBottom: '10px' }}>
          <span className={s.aeLive} />
          <span>Diagnostic scan &middot; 15 checkpoints</span>
          <span className={s.aeBar}><i /></span>
        </div>
        <ol className={s.aePlan}>
        <li className="!py-2 text-[13px]">
          <b data-c="orange">!</b>
          <span>Overdue invoices chased by hand</span>
          <em>Biggest leak</em>
        </li>
        <li className="!py-2 text-[13px]">
          <b data-c="muted" />
          <span>Approvals waiting in chat</span>
          <em></em>
        </li>
        <li className="!py-2 text-[13px]">
          <b data-c="muted" />
          <span>Reports rebuilt every week</span>
          <em></em>
        </li>
        </ol>
      </div>
    );
  }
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
          <span className={s.eyebrow}>Operating cycle</span>
          <h2 className={s.h2}>
            Not sure where AI fits?
            <br />
            <span className={s.dim}>Start with one leak.</span>
          </h2>
          <p className={s.lede}>
            Follow one overdue invoice through four steps. Each one leaves something your team can inspect and approve.
          </p>
        </div>

        <div className={s.bentoGrid2}>
          {STEPS.map((item) => (
            <article key={item.step} className={s.hwCard} data-ae={item.tone}>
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
                    <small>Overdue invoice</small>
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
          ))}
        </div>

        <div className={`${s.row} ${s.aeCta}`}>
          <LandingCta href="#sample-report">See a sample report</LandingCta>
          <LandingCta ghost href="#product-film">
            Watch 90s walkthrough
          </LandingCta>
        </div>
      </div>
    </section>
  );
}
