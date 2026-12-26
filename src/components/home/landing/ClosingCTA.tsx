import { FAQ_ENTITIES } from '@/lib/seo';
import s from './landing.module.css';
import LandingCta from './LandingCta';

// Section 9 — Closing CTA + FAQ (keeps FAQ_ENTITIES visible so homepage JSON-LD matches on-page content).
export default function ClosingCTA() {
  return (
    <section id="strategy-cta" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.cta}>
          <div>
            <h2 className={s.h2} style={{ maxWidth: '22ch' }}>
              Bring your daily operations onto one platform
            </h2>
            <p className={s.lede} style={{ marginTop: '12px' }}>
              Not sure what to fix first? Check your business, or talk to us about a deployment.
            </p>
          </div>
          <div className={s.row}>
            <LandingCta href="/free-diagnostic" signupLocation="closing_cta">Check my business</LandingCta>
            <LandingCta ghost external href="https://book.aivory.uk/book/aivory-call">
              Book a demo
            </LandingCta>
          </div>
        </div>

        <h3 className={s.faqHead}>Frequently asked questions</h3>
        <div className={s.faq} style={{ marginTop: 0 }}>
          {FAQ_ENTITIES.map((entry, index) => (
            <details key={entry.question} open={index === 0}>
              <summary>
                <span>{entry.question}</span>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{entry.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
