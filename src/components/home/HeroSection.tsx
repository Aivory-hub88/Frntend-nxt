'use client';

import Link from 'next/link';
import styles from './hero/HeroOrbit.module.css';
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
    title: ['One platform to run your business', 'with privacy and control'],
    primary: 'Book a demo',
    secondary: 'Check my business',
    note: 'Connects to 100+ apps',
  },
  id: {
    title: ['One platform to run your business', 'with privacy and control'],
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

/**
 * The hero is one light field with the headline, the console-style prompt and
 * buttons centred in it.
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
            <h1 className={styles.h}>
              <span className="sr-only">Aivory: </span>
              <span className={styles.hLine}>{copy.title[0]}</span>{' '}
              <span className={styles.hLine}>{copy.title[1]}</span>
            </h1>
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
        </div>
      </div>
    </div>
  );
}
