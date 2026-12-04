import Link from 'next/link';
import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph, { type GlyphName } from './AeGlyph';

const PATHS: Array<{
  path: string;
  subtitle: string;
  icon: GlyphName;
  tone: 'teal' | 'peach' | 'indigo';
  forWho: string;
  start: string;
  get: string;
  ctaLabel: string;
  ctaHref: string;
  external: boolean;
  enterprise: boolean;
}> = [
  {
    path: 'Team',
    subtitle: 'Start with one bottleneck',
    icon: 'spark',
    tone: 'teal',
    forWho: 'Small teams and first-time AI adopters',
    start: 'Run the diagnostic, then the Operational plan',
    get: 'A ranked list of automations and a first working workflow',
    ctaLabel: 'Start free diagnostic',
    ctaHref: '/free-diagnostic',
    external: false,
    enterprise: false,
  },
  {
    path: 'Business',
    subtitle: 'Coordinate multiple departments',
    icon: 'apps',
    tone: 'peach',
    forWho: 'Growing companies with several departments',
    start: 'Business plan, 5 seats, with guided setup',
    get: 'Departmental workflows, shared workspace, approval gates',
    ctaLabel: 'Start free diagnostic',
    ctaHref: '/free-diagnostic',
    external: false,
    enterprise: false,
  },
  {
    path: 'Enterprise',
    subtitle: 'Governance & scale',
    icon: 'shield',
    tone: 'indigo',
    forWho: 'Large organizations with security and compliance needs',
    start: 'Book a demo and talk to sales',
    get: 'Custom deployment, governance controls, dedicated support',
    ctaLabel: 'Book a demo',
    ctaHref: 'https://book.aivory.uk/book/aivory-call',
    external: true,
    enterprise: true,
  },
];

// Section 5 — At Any Scale: 3 frosted-glass bento cards matching the screenshot style.
export default function AtAnyScaleSection() {
  return (
    <section id="at-any-scale" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <span className={s.eyebrow}>At any scale</span>
          <h2 className={s.h2}>
            Separate paths by company size,
            <br />
            <span className={s.dim}>on one governed foundation.</span>
          </h2>
        </div>

        <div className={s.bentoGrid3}>
          {PATHS.map((item) => (
            <article
              key={item.path}
              className={s.hwCard}
              data-ae={item.tone}
            >
              <div className={s.hwCopy}>
                <AeGlyph name={item.icon} className={s.aeIcon} />
                <h3>
                  {item.path} <span>{item.subtitle}</span>
                </h3>
              </div>

              <div className={s.hwMock}>
                <dl className={s.hwMockInner} style={{ margin: 0 }}>
                  <div className={s.hwMockRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '3px' }}>
                    <dt><small>For</small></dt>
                    <dd style={{ margin: 0 }}>{item.forWho}</dd>
                  </div>
                  <div className={s.hwMockRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '3px' }}>
                    <dt><small>How to start</small></dt>
                    <dd style={{ margin: 0 }}>{item.start}</dd>
                  </div>
                  <div className={s.hwMockRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '3px' }}>
                    <dt><small>What you get</small></dt>
                    <dd style={{ margin: 0 }}><b>{item.get}</b></dd>
                  </div>
                </dl>

                <div className="mt-auto pt-6 flex flex-wrap items-center gap-3 min-h-[72px]">
                  <LandingCta
                    href={item.ctaHref}
                    external={item.external}
                    signupLocation={item.ctaHref === '/free-diagnostic' ? 'at_any_scale' : undefined}
                  >
                    {item.ctaLabel}
                  </LandingCta>
                  {item.enterprise && (
                    <Link
                      href="/enterprise"
                      className="text-[13px] font-semibold text-[#2563f0] hover:underline underline-offset-4"
                    >
                      Enterprise overview &rarr;
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
