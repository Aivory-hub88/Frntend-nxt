/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph from './AeGlyph';

const BOTTLENECKS = [
  { label: 'Invoice-to-PO matching (Gmail + Odoo)', pct: 84, impact: 'High' },
  { label: 'Unlogged discount approvals in chat', pct: 68, impact: 'Medium' },
  { label: 'Manual weekly HubSpot pipeline rollup', pct: 52, impact: 'Medium' },
] as const;

const WORKFLOWS = [
  { num: '1', color: 'blue', title: '7-day overdue invoice reminder', gate: 'Slack gate' },
  { num: '2', color: 'orange', title: 'Inbound vendor bill & PO match', gate: 'Owner sign-off' },
  { num: '3', color: 'green', title: 'Monday pipeline summary', gate: 'Workspace' },
] as const;

/** Semicircular readiness gauge inspired by clean iOS health/score dials. */
function ReadinessGauge({ score, label, pill }: { score: number; label: string; pill: string }) {
  const r = 64;
  const halfCirc = Math.PI * r;
  const filled = (score / 100) * halfCirc;

  return (
    <div className="flex flex-col items-center text-center pt-1 pb-2">
      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6e6e73]">
        {label}
      </div>
      <div className="relative mt-2 w-[176px] h-[106px] flex items-end justify-center">
        <svg viewBox="0 0 160 96" className="w-full h-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="readiness-arc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0a8fa6" />
              <stop offset="100%" stopColor="#17c270" />
            </linearGradient>
          </defs>
          <path
            d="M 16 84 A 64 64 0 0 1 144 84"
            fill="none"
            stroke="rgba(15, 31, 38, 0.1)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 16 84 A 64 64 0 0 1 144 84"
            fill="none"
            stroke="url(#readiness-arc)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${filled.toFixed(1)} ${halfCirc.toFixed(1)}`}
          />
          <text x="16" y="96" textAnchor="middle" className="fill-[#6e6e73] text-[10px] font-medium">
            0
          </text>
          <text x="144" y="96" textAnchor="middle" className="fill-[#6e6e73] text-[10px] font-medium">
            100
          </text>
        </svg>
        <div className="absolute bottom-[10px] flex flex-col items-center leading-none">
          <span className="text-[40px] font-light tracking-[-0.04em] text-[#0f1f26]">{score}</span>
          <span className="mt-1 text-[11.5px] font-semibold text-[#0e6b5e]">Defined</span>
        </div>
      </div>
      <div className="mt-3 pt-2.5 border-t border-[#0f1f26]/10 flex items-center gap-2 text-[12px] font-medium text-[#3d474c]">
        <span className="w-2 h-2 rounded-full bg-[#17c270]" />
        {pill}
      </div>
    </div>
  );
}

/** The sample AI Readiness Report itself; also shown inside the homepage operating cycle. */
export function SampleReportCard({ className = '' }: { className?: string }) {
  return (
        <article className={`${s.hwCard} ${s.hwCardTight}${className}`} data-ae="teal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* The real report cover: same art and marks as the generator and /samples. */}
            <div className={`lg:col-span-5 ${s.reportCover}`}>
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <span>www.aivory.uk</span>
                <span>Make AI make sense&reg;</span>
              </div>
              <div>
                <h3 className={s.reportTitle}>
                  Business Operation
                  <br />
                  Assessment
                  <br />
                  Report
                </h3>
                <div className="my-5 h-px w-3/5 bg-white/90" />
                <div className="text-[17px] font-light uppercase text-[#c8fdda]">Tidewater Freight Ltd</div>
                <div className="mt-1 text-[13px] font-light text-white/75">Sample &middot; illustrative data</div>
              </div>
              <div className="flex items-end justify-between gap-4">
                <img src="/samples/report/cover-wordmark.png" alt="Aivory" className="h-auto w-[132px]" />
                <img src="/samples/report/cover-strip-labs.png" alt="" className="h-auto w-[48px]" />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Readiness Score Gauge UI */}
                <div className={s.hwMockInset}>
                  <ReadinessGauge
                    score={68}
                    label="Operational health score (sample)"
                    pill="3 bottlenecks ranked"
                  />
                </div>

                {/* 2. Ranked Bottlenecks with severity bars */}
                <div className={s.hwMockInset}>
                  <div className="flex items-center gap-2.5 mb-3">
                    <AeGlyph name="branch" className="w-7 h-7" />
                    <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                      Ranked bottlenecks
                    </b>
                  </div>
                  <div className="grid gap-3">
                    {BOTTLENECKS.map((b) => (
                      <div key={b.label} className="grid gap-1">
                        <div className="flex items-center justify-between gap-2 text-[12.5px] font-medium text-[#1c1c1e]">
                          <span className="truncate">{b.label}</span>
                          <span className="shrink-0 text-[11px] font-semibold text-[#6e6e73]">{b.impact}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#0f1f26]/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#0a8fa6] to-[#3a63ff]"
                            style={{ width: `${b.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Recommended First Workflows */}
                <div className={s.hwMockInset}>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <AeGlyph name="plan" className="w-7 h-7" />
                    <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                      First workflows
                    </b>
                  </div>
                  <ol className={s.aePlan}>
                    {WORKFLOWS.map((w) => (
                      <li key={w.num} className="!py-2 text-[12.5px]">
                        <b data-c={w.color}>{w.num}</b>
                        <span>{w.title}</span>
                        <em>{w.gate}</em>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 4. Governance & Rollout Controls */}
                <div className={s.hwMockInset}>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <AeGlyph name="shield" className="w-7 h-7" />
                    <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                      Governance controls
                    </b>
                  </div>
                  <ul className={s.hwAudit} style={{ padding: 0 }}>
                    <li className="!py-2 text-[12.5px]">
                      <i data-ok />
                      <span>Named human owner per workflow</span>
                    </li>
                    <li className="!py-2 text-[12.5px]">
                      <i data-ok />
                      <span>Approval before first external email</span>
                    </li>
                    <li className="!py-2 text-[12.5px]">
                      <i data-ok />
                      <span>Exportable n8n workflow (no lock-in)</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className={s.row}>
                <LandingCta href="/free-diagnostic" signupLocation="impact_studies">Check my business</LandingCta>
                <LandingCta ghost external href="/samples">
                  Walk through a live sample
                </LandingCta>
              </div>
            </div>
          </div>
        </article>
  );
}

// Section 7 — Impact Studies fallback: frosted-glass bento layout featuring the sample report and score gauge.
export default function ImpactStudiesSection() {
  return (
    <section id="sample-report" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>Impact studies &middot; Sample deliverable</span>
          <h2 className={s.h2}>
            See what the diagnostic delivers
            <br />
            <span className={s.dim}>before your first workflow runs.</span>
          </h2>
          <p className={s.lede}>
            Published impact studies require named client sign-off and verified baselines. Until our first public study
            is released, inspect a sample report below.
          </p>
        </div>

        <SampleReportCard className=" mt-11" />
      </div>
    </section>
  );
}
