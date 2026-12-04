import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph from './AeGlyph';

// Only claims Aivory already makes elsewhere on the site; no third-party
// certification marks.
export default function PrivacyPanel() {
  return (
    <section id="privacy-section" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.secGrid}>
          <div className={s.secCopy}>
            <h2 className={s.h2}>
              Scale with <span className={s.dim}>privacy</span>
            </h2>
            <p>Aivory runs on infrastructure you control. We don&apos;t train on your data and we don&apos;t keep copies.</p>
            <div className={s.row}>
              <LandingCta href="/free-diagnostic" signupLocation="privacy_panel">Start free diagnostic</LandingCta>
              <LandingCta ghost external href="https://book.aivory.uk/book/aivory-call">
                Talk to sales
              </LandingCta>
            </div>
          </div>
          <div className={s.secBadges}>
            <div className={s.ticks}><i /><i /><i /><i /><i /></div>
            <div className={s.marks}>
              <div className={s.mark}>
                <AeGlyph name="gdpr" className={s.markIc} />
                <b>GDPR</b><small>By design</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="lock" className={s.markIc} />
                <b>AES-256</b><small>Encrypted at rest</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="nologs" className={s.markIc} />
                <b>Zero logs</b><small>No transcripts kept</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="private" className={s.markIc} />
                <b>Private</b><small>Your own network</small>
              </div>
            </div>
            <div className={s.ticks}><i /><i /><i /><i /><i /></div>
          </div>
        </div>
        <div className={s.secList}>
          <div><b>No third-party sharing</b><span>Nothing goes to advertisers or analytics vendors.</span></div>
          <div><b>End-to-end private</b><span>Encrypted in transit from first request to response.</span></div>
          <div><b>Enterprise grade</b><span>Role-based permissions and audit trails in every workspace, with SSO on Enterprise.</span></div>
          <div><b>No model training</b><span>Prompts, documents and outputs never train a model.</span></div>
        </div>
      </div>
    </section>
  );
}
