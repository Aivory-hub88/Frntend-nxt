/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import {
  CONTENTS,
  LOCKED_SECTIONS,
  TERMS,
  compositeScore,
  maturityBand,
  strongest,
  weakest,
  type SampleReport,
} from '@/lib/sampleReports';
import AeGlyph from '@/components/home/landing/AeGlyph';
import ProtectedDocument from './ProtectedDocument';
import s from './samples.module.css';

const CTA_HREF = '/free-diagnostic';

function Foot() {
  return (
    <div className={s.foot}>
      <span>AIVORY&trade; &middot; CONFIDENTIAL</span>
      <span>AIVORY.UK</span>
    </div>
  );
}

function Ring({ score, band }: { score: number; band: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className={s.ring}>
      <svg viewBox="0 0 124 124" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="sample-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5e9a6a" />
            <stop offset="100%" stopColor="#cfe5c9" />
          </linearGradient>
        </defs>
        <circle cx="62" cy="62" r="60" fill="#eef5ec" />
        <circle cx="62" cy="62" r={r} fill="none" stroke="#e4e4de" strokeWidth="9" />
        <circle
          cx="62"
          cy="62"
          r={r}
          fill="none"
          stroke="url(#sample-ring)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={`${((score / 100) * c).toFixed(1)} ${c.toFixed(1)}`}
          transform="rotate(-90 62 62)"
        />
        {[
          [62, 8, 62, 18],
          [62, 106, 62, 116],
          [8, 62, 18, 62],
          [106, 62, 116, 62],
        ].map(([x1, y1, x2, y2]) => (
          <line key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b9bdb6" strokeWidth="1" />
        ))}
      </svg>
      <div className={s.ringNum}>
        <b>{score}</b>
        <span>{band}</span>
      </div>
    </div>
  );
}

function LockedPage({
  id,
  page,
  title,
  shape,
}: {
  id: string;
  page: number;
  title: string;
  shape: 'list' | 'kpis' | 'table' | 'cards';
}) {
  return (
    <section className={s.page} aria-label={`${title} (locked in this example)`} data-page={page} id={`p-${id}`}>
      <div className={s.in}>
        <div className={s.sec}>{title}</div>
        {/* Skeleton only: no real copy for locked pages is ever sent to the browser. */}
        <div className={s.lockedBody} aria-hidden="true">
          <div className={s.sk} style={{ width: '92%' }} />
          <div className={s.sk} style={{ width: '76%' }} />
          {shape === 'kpis' && (
            <>
              <div className={s.skKpis}>
                <div />
                <div />
                <div />
              </div>
              <div className={s.skKpis}>
                <div />
                <div />
                <div />
              </div>
            </>
          )}
          {shape === 'cards' && (
            <>
              <div className={s.skCard} />
              <div className={s.skCard} />
            </>
          )}
          {shape === 'table' &&
            [88, 70, 94, 62, 80, 74].map((w, i) => <div key={i} className={s.sk} style={{ width: `${w}%`, height: '2.2cqw' }} />)}
          {shape === 'list' &&
            [84, 60, 90, 72, 66, 88].map((w, i) => (
              <div key={i}>
                <div className={s.sk} style={{ width: `${w}%`, marginTop: '4cqw' }} />
                <div className={s.sk} style={{ width: `${w - 14}%` }} />
              </div>
            ))}
        </div>
        <Foot />
      </div>
      <div className={s.overlay}>
        <div className={s.overlayCard}>
          <div className={s.lockIcon} aria-hidden="true">
            <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#0f1f26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </div>
          <div className={s.overlayTitle}>{title}</div>
          <p className={s.overlayText}>This page is part of the full report for your business.</p>
          <Link className={s.overlayCta} href={CTA_HREF}>
            Check my business
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function SampleViewer({ report }: { report: SampleReport }) {
  const score = compositeScore(report);
  const band = maturityBand(score);
  const low = weakest(report);
  const high = strongest(report);
  const firstOpp = report.opportunities[0];
  const belowMedian = report.dimensions.filter((d) => d.score < d.median);

  const nextSteps = [
    { title: 'Review your opportunities', body: `Start with ${firstOpp.title}: highest impact, ${firstOpp.timeToValue.replace('w', '-week')} time to value. This is your fastest path to measurable ROI.` },
    { title: 'Generate your Transformation Blueprint', body: 'Turn these findings into a deployment-ready architecture. Your Blueprint maps data sources, agent structure and workflow sequencing.' },
    { title: 'Deploy on Aivory™', body: 'Launch your Generalist Agent. It runs inside your communication hubs to triage requests, execute the workflow steps for this process and update your records automatically.' },
    { title: 'Speak with our advisory team', body: 'Prefer a guided walkthrough? Our advisory team offers a complimentary face-to-face session to debrief this report and align it with your roadmap.' },
  ];

  return (
    <ProtectedDocument>
      <header className={s.bar}>
        <div className={s.barLeft}>
          <Link href="/" aria-label="Aivory home">
            <img className={s.wordmark} src="/aivory-wordmark.svg" alt="Aivory" width={92} height={16} />
          </Link>
          <span className={s.sectorChip}>
            <AeGlyph name={report.glyph} className={s.sectorIconSm} />
            {report.sector}
          </span>
          <span className={s.badge}>Use case example</span>
        </div>
        <Link className={s.barCta} href={CTA_HREF}>
          Check my business
        </Link>
      </header>

      <div className={s.doc}>
        {/* 1. Cover: real assets and positions from the report generator */}
        <section className={`${s.page} ${s.noMark}`} aria-label="Cover" data-page="1">
          <div className={`${s.mm} ${s.coverFront}`}>
            <span className={s.cvWww}>www.aivory.uk</span>
            <img className={s.cvRights} src="/samples/report/cover-strip-rights.png" alt="" />
            <svg className={s.cvArrow} viewBox="0 0 5.8 5.8" fill="none" stroke="#fff" strokeWidth="0.22" aria-hidden="true">
              <circle cx="2.9" cy="2.9" r="2.9" />
              <path d="M1.6 2.9H4.2M2.95 1.95L4.2 2.9L2.95 3.85" />
            </svg>
            <span className={s.cvTag}>Make AI make sense&reg;</span>
            <h1 className={s.cvTitle}>{'BUSINESS OPERATION\nASSESSMENT\nREPORT'}</h1>
            <div className={s.cvRule} />
            <span className={s.cvCompany}>{report.company}</span>
            <span className={s.cvDate}>{report.date}</span>
            <img className={s.cvWordmark} src="/samples/report/cover-wordmark.png" alt="Aivory" />
            <img className={s.cvLabs} src="/samples/report/cover-strip-labs.png" alt="" />
          </div>
        </section>

        {/* 2. Note from Aivory (editorialSpread) */}
        <section className={`${s.page} ${s.noteBg}`} aria-label="A note from Aivory" data-page="2">
          <div className={s.mm}>
            <span className={s.ntEyebrow}>A note from Aivory</span>
            <span className={s.ntHello}>Dear {report.company},</span>
            <div className={s.ntBody}>
              <p>
                Thank you for completing the Business Operations Analysis. What follows is a diagnostic of where{' '}
                {report.company} stands today: not a generic scorecard, but a reading of your own answers, your goals,
                your constraints, and the gap between where you are and where you&rsquo;re aiming to be.
              </p>
              <p>
                The findings point to a clear starting point: {report.firstMove}, alongside the financial case and a
                sequenced plan to act on it. Every number that follows traces back to what you told us.
              </p>
              <div className={s.ntSign}>Warmly, The Aivory Team</div>
              <img className={s.ntSig} src="/samples/report/signature-white.png" alt="Aivory" />
              <div className={s.ntPowered}>
                <span>POWERED BY</span>
                <img src="/samples/report/aether-white.png" alt="Aivory Aether" />
              </div>
            </div>
            <div className={s.ntLine} />
            <span className={s.ntLbl} style={{ left: 'calc(var(--mm) * 18)' }}>Composite operational health score</span>
            <span className={s.ntVal} style={{ left: 'calc(var(--mm) * 18)' }}>{score}</span>
            <span className={s.ntLblR}>Maturity level</span>
            <span className={s.ntValR}>{band.name}</span>
          </div>
        </section>

        {/* 3. Contents */}
        <section className={s.page} aria-label="Contents" data-page="3">
          <div className={s.in}>
            <div className={s.sec}>Contents</div>
            <div className={s.toc}>
              {CONTENTS.map((c) => (
                <div key={c.label} className={s.tocRow} data-sub={c.sub ? 'true' : 'false'}>
                  <span>{c.label}</span>
                  <span>{c.page}</span>
                </div>
              ))}
            </div>
            <Foot />
          </div>
        </section>

        {/* 4. Executive summary */}
        <section className={s.page} aria-label="Executive summary" data-page="4">
          <div className={s.in}>
            <div className={s.sec}>Executive summary</div>
            <p className={s.lead}>
              {report.company} scores <b>{score} out of 100</b> under Aivory&rsquo;s Operational Maturity Analysis
              methodology &mdash; a &ldquo;<b>{band.name}</b>&rdquo; posture, {report.summaryLead}. The fastest first
              move is <b>{report.firstMove}</b>. The single constraint standing in the way is{' '}
              <b>
                {low.name} ({low.score})
              </b>{' '}
              &mdash; examined in the diagnosis that follows.
            </p>
            <div className={s.box}>
              <div className={s.boxLabel}>Terms used in this report</div>
              <div className={s.terms}>
                {TERMS.map(([t, d]) => (
                  <div key={t}>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
            <Foot />
          </div>
        </section>

        {/* 5. Operational health */}
        <section className={s.page} aria-label="Operational health" data-page="5">
          <div className={s.in}>
            <div className={s.sec}>Operational health</div>
            <p className={s.lead}>
              <b>
                {high.name} ({high.score})
              </b>{' '}
              is the strongest foundation to build on, while{' '}
              <b>
                {low.name} ({low.score})
              </b>{' '}
              is the clearest gap and the first constraint to address. Early initiatives should be low-risk and quickly
              measurable to build confidence.
            </p>
            <div className={s.health}>
              <div>
                <Ring score={score} band={band.name} />
                <div className={s.ringCap}>Composite score</div>
                <div className={s.ringSub}>{score} vs industry median 52</div>
              </div>
              <div>
                {report.dimensions.map((d) => (
                  <div key={d.name} className={s.dim}>
                    <div className={s.dimTop}>
                      <span>{d.name}</span>
                      <b>{d.score}</b>
                    </div>
                    <div className={s.track}>
                      <div className={s.fill} style={{ width: `${d.score}%` }} />
                      <span className={s.median} style={{ left: `${d.median}%` }} />
                    </div>
                    <div className={s.dimSub}>
                      {d.score} vs industry median {d.median}
                    </div>
                  </div>
                ))}
                <p className={s.dimNote}>
                  {belowMedian.length === 0
                    ? 'At or above industry median in all 6 dimensions.'
                    : `Below industry median in ${belowMedian.length} of 6 dimensions.`}
                </p>
                <p className={s.dimNote} style={{ marginTop: '1.4cqw' }}>
                  Directional benchmark &mdash; a modeled estimate from published operations-maturity research, not a
                  measured industry statistic.
                </p>
              </div>
            </div>
            <div className={s.driversTitle}>Score drivers</div>
            <div className={s.drivers}>
              {report.dimensions.map((d) => (
                <div key={d.name}>
                  <b>{d.name}</b>
                  <ul style={{ padding: 0, margin: 0 }}>
                    {report.drivers[d.name].map((dr) => (
                      <li key={dr.text} data-p={dr.positive ? 'true' : 'false'}>
                        <i>{dr.positive ? '+' : '-'}</i>
                        <span>{dr.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Foot />
          </div>
        </section>

        {/* 6. Executive operational diagnosis */}
        <section className={s.page} aria-label="Executive operational diagnosis" data-page="6">
          <div className={s.in}>
            <div className={s.sec}>Executive operational diagnosis</div>
            <p className={s.lead}>
              With a composite score of <b>{score}/100</b>, {report.company} sits in the &ldquo;<b>{band.name}</b>&rdquo;
              band ({band.min}&ndash;{band.max}) of the five-level Aivory operational maturity scale (Nascent,
              Initiating, Developing, Defined, Optimising). {report.diagnosis}
            </p>
            <div className={s.steps}>
              {report.diagnosisSteps.map((st, i) => (
                <div key={st.title} className={s.step}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <b>{st.title}</b>
                    <p>{st.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={s.keyline}>Key constraint: {report.keyConstraint}</div>
            <div className={s.insight}>
              <small>Executive insight</small>
              {report.insight}
            </div>
            <Foot />
          </div>
        </section>

        {/* 7. Business context */}
        <section className={s.page} aria-label="Business context" data-page="7">
          <div className={s.in}>
            <div className={s.sec}>Business context</div>
            <div className={s.ctx}>
              {report.context.map(([k, v]) => (
                <div key={k} className={s.ctxRow}>
                  <small>{k}</small>
                  <span>{v}</span>
                </div>
              ))}
            </div>
            <Foot />
          </div>
        </section>

        {/* 8. Transformation opportunities */}
        <section className={s.page} aria-label="Transformation opportunities" data-page="8">
          <div className={s.in}>
            <div className={s.sec}>Transformation opportunities</div>
            <p className={s.lead}>{report.opportunitiesIntro}</p>
            {report.opportunities.map((o) => (
              <article key={o.title} className={s.opp}>
                <div className={s.oppTitle}>{o.title}</div>
                <span className={s.badgeQ}>{o.badge}</span>
                <div className={s.metrics}>
                  <div>
                    <small>Impact</small>
                    <b>{o.impact}/10</b>
                  </div>
                  <div>
                    <small>Effort</small>
                    <b>{o.effort}/10</b>
                  </div>
                  <div>
                    <small>Time to value</small>
                    <b>{o.timeToValue}</b>
                  </div>
                  <div>
                    <small>Est. savings</small>
                    <b>{o.savings}</b>
                  </div>
                </div>
                <div className={s.why}>WHY THIS: {o.why}</div>
                <div className={s.impactRow}>
                  <b>IMPACT</b>
                  <span>{o.readiness}</span>
                </div>
                <div className={s.bar2}>
                  <i style={{ width: `${o.impact * 10}%` }} />
                </div>
              </article>
            ))}
            <Foot />
          </div>
        </section>

        {/* 9-13. Locked */}
        {LOCKED_SECTIONS.map((p) => (
          <LockedPage key={p.id} id={p.id} page={p.page} title={p.title} shape={p.shape} />
        ))}

        {/* 14. Closing note */}
        <section className={s.page} aria-label="Closing note" data-page="14">
          <div className={s.in}>
            <div className={s.next}>
              <div className={s.boxLabel} style={{ marginBottom: '1.6cqw' }}>
                Your next steps
              </div>
              {nextSteps.map((n, i) => (
                <div key={n.title} className={s.nextRow}>
                  <i>{i + 1}</i>
                  <div>
                    <b>{n.title}</b>
                    <p>{n.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={`${s.sec} ${s.secGap}`}>Closing note</div>
            <p className={s.lead}>
              {report.closing} Every figure in this report traces back to the answers your team provided, and every
              recommendation is sized to what is realistically achievable within the next planning cycle.
            </p>
            <p className={s.lead}>
              None of this requires a leap of faith. The next step is simply to turn this diagnostic into a deployment
              plan and begin reclaiming the manual hours this analysis identified.
            </p>
            <div className={s.keyline} style={{ color: '#5e9a6a', marginTop: '3cqw' }}>
              Warmly, The Aivory Team
            </div>
            <img className={s.endSig} src="/samples/report/signature-dark.png" alt="Aivory" />
            <div className={s.endPowered}>
              <span>POWERED BY</span>
              <img src="/samples/report/aether-dark.png" alt="Aivory Aether" />
            </div>
            <Foot />
          </div>
        </section>

        {/* 15. Back cover */}
        <section className={`${s.page} ${s.noMark}`} aria-label="Back cover" data-page="15">
          <div className={`${s.mm} ${s.coverBack}`}>
            <img className={s.cvLockup} src="/samples/report/cover-back-lockup.png" alt="Aivory Tech Lab" />
          </div>
        </section>
      </div>

      <div className={s.float}>
        <span className={s.floatText}>This is a use case example. Get the full report for your business.</span>
        <Link className={s.floatCta} href={CTA_HREF}>
          Check my business
        </Link>
      </div>
    </ProtectedDocument>
  );
}
