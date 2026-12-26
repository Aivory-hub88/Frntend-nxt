'use client';

import Link from 'next/link';
import styles from './hero/HeroOrbit.module.css';
import { HERO_CARDS, HeroCard } from './hero/HeroCards';
import HeroPrompt from './hero/HeroPrompt';
import HeroBlob from './hero/HeroBlob';
import { CtaCursor } from '@/components/ui/CtaCursor';
import { useLanguage } from '@/components/context/LanguageContext';
import { trackEvent } from '@/lib/analytics';

export const WALKTHROUGH_URL = 'https://book.aivory.uk/book/aivory-call';

const HERO_NOTE_ICONS = [
  { name: 'Slack', src: '/integrations/icons/slack.svg' },
  { name: 'Gmail', src: '/integrations/icons/gmail.svg' },
  { name: 'HubSpot', src: '/landing/hero/app-hubspot.svg' },
  { name: 'Notion', src: '/integrations/icons/notion.svg' },
  { name: 'Salesforce', src: '/integrations/icons/salesforce.svg' },
] as const;

const COPY = {
  en: {
    eyebrow: 'Make AI make sense',
    title: 'Run your business on one platform with privacy and control',
    subhead:
      'Email, documents, CRM and AI agents in one place. Agents do the work, and you decide what needs your approval',
    primary: 'Book a demo',
    secondary: 'Check my business',
    note: 'Connects to 100+ apps',
  },
  id: {
    eyebrow: 'Make AI make sense',
    title: 'Run your business on one platform with privacy and control',
    subhead:
      'Email, documents, CRM and AI agents in one place. Agents do the work, and you decide what needs your approval',
    primary: 'Book a demo',
    secondary: 'Check my business',
    note: 'Connects to 100+ apps',
  },
};

/** Fill slide-up + rolling label for the hero pills; the motion lives in HeroOrbit.module.css. */
function RollLabel({ children }: { children: string }) {
  return (
    <>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.roll}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </>
  );
}

/** How many times each rail repeats its cards. One repeat is one loop of the
 *  animation, so four keep the row filled on screens up to about 5000px wide. */
const COPIES = [0, 1];

/** Two rails: every card once. Surfaces take turns (gradient, photo, dark UI, white)
 *  so no two of a kind or two near hues sit side by side, also across the seams. */
const ROWS = [['ui-report', 'automate', 'team', 'audit', 'mail', 'ui-timeline']];
const byId = (ids: string[]) => ids.map((id) => HERO_CARDS.find((c) => c.id === id)!);

/**
 * The hero is one light field: the headline, the console-style prompt
 * and buttons on top, and one rail of cards running along the foot. The layout
 * and motion are the same at every width; only the card size changes. The rail
 * is a CSS animation (transform only), so there is no script loop here.
 *
 * `hero` opts the whole block out of ScrollRevealProvider's global `h2, p`
 * GSAP pass.
 */
export default function HeroSection() {
  const { language } = useLanguage();
  const copy = COPY[language];
  return (
    <div className="hero relative w-full pb-16 md:pb-24">
      <div className="relative z-10 w-full animate-slide-up-1">
        <div className={styles.root}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 className={styles.h}>
              <span className="sr-only">Aivory: </span>
              {copy.title}
            </h1>
            <p className={styles.sub}>
              {copy.subhead}
            </p>
            {/* The colour lives only inside the prompt card and the buttons. */}
            <div className={styles.stage}>
              <HeroBlob />
              <HeroPrompt key={language} />
              <CtaCursor />
              <div className={styles.cta}>
                <a
                  href={WALKTHROUGH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-cursor
                  className={`${styles.btn} ${styles.btnGhost}`}
                >
                  <RollLabel>{copy.primary}</RollLabel>
                </a>
                <Link
                  href="/free-diagnostic"
                  onClick={() => trackEvent('signup_click', { location: 'hero' })}
                  data-cta-cursor
                  className={`${styles.btn} ${styles.btnPrimary}`}
                >
                  <RollLabel>{copy.secondary}</RollLabel>
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.rails} style={{ paddingBottom: '64px' }} aria-label="Capabilities across Aivory">
            {ROWS.map((ids, r) => (
              <div key={r} className={styles.row} data-dir={r ? 'back' : 'fwd'}>
                <div className={styles.track}>
                  {COPIES.map((copyIdx) =>
                    byId(ids).map((def) => (
                      // The upper rail's first run is the readable one; the second copy is purely seamless loop geometry.
                      <div key={`${copyIdx}-${def.id}`} className={`${styles.slot} ${copyIdx > 0 ? styles.slotDup : ''}`} aria-hidden={r > 0 || copyIdx > 0 || undefined}>
                        <HeroCard def={def} decorative={r > 0 || copyIdx > 0} />
                      </div>
                    )),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
