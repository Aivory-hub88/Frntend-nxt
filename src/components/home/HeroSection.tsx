'use client';

import Link from 'next/link';
import styles from './hero/HeroOrbit.module.css';
import { HERO_CARDS, HeroCard } from './hero/HeroCards';
import HeroPrompt from './hero/HeroPrompt';
import HeroBlob from './hero/HeroBlob';
import { CtaCursor } from '@/components/ui/CtaCursor';
import { useLanguage } from '@/components/context/LanguageContext';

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
    title: 'AI Operations. At Any Scale.',
    subhead:
      'Understand your operations, redesign workflows, and run governed AI agents across the systems you already use.',
    primary: 'Book a demo',
    secondary: 'Check my business',
    note: 'Connects to 100+ apps',
  },
  id: {
    title: 'AI Operations. At Any Scale.',
    subhead:
      'Understand your operations, redesign workflows, and run governed AI agents across the systems you already use.',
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
const RAIL_A = ['automate', 'ui-crm', 'streamline', 'ui-timeline', 'audit', 'apps'];
const RAIL_B = ['decision', 'mail', 'team', 'encrypted', 'ui-report', 'sovereignty'];
// One rail carries all fifteen cards, at the foot of the hero.
const ROWS = [[...RAIL_A, ...RAIL_B]];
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
            <h1 className={styles.h}>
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
                  className={`${styles.btn} ${styles.btnPrimary}`}
                >
                  <RollLabel>{copy.primary}</RollLabel>
                </a>
                <Link href="/free-diagnostic" data-cta-cursor className={`${styles.btn} ${styles.btnGhost}`}>
                  <RollLabel>{copy.secondary}</RollLabel>
                </Link>
              </div>
              <div className={styles.note}>
                <span className={styles.noteIcons} aria-hidden="true">
                  {HERO_NOTE_ICONS.map((app) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={app.name}
                      src={app.src}
                      alt=""
                      width={18}
                      height={18}
                      loading="eager"
                      decoding="async"
                    />
                  ))}
                </span>
                <span>{copy.note}</span>
              </div>
            </div>
          </div>

          <div className={styles.rails} aria-label="Capabilities across Aivory">
            {ROWS.map((ids, r) => (
              <div key={r} className={styles.row} data-dir={r ? 'back' : 'fwd'}>
                <div className={styles.track}>
                  {COPIES.map((copyIdx) =>
                    byId(ids).map((def) => (
                      // The upper rail's first run is the readable one; the second copy is purely seamless loop geometry.
                      <div key={`${copyIdx}-${def.id}`} className={styles.slot} aria-hidden={r > 0 || copyIdx > 0 || undefined}>
                        <HeroCard def={def} decorative={r > 0 || copyIdx > 0} />
                      </div>
                    )),
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Section 2 — Proof strip directly under the hero: client logos + verified memberships & listings */}
          <div className="mx-auto mt-4 mb-2 flex w-full max-w-[1040px] flex-col items-center gap-3 px-5 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111214]/50">
              Trusted by teams at
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/badges/client-logos.svg"
              alt="Client teams using Aivory"
              width={3030}
              height={293}
              loading="lazy"
              decoding="async"
              className="h-auto w-full max-w-[820px] opacity-80"
            />
          </div>

          <ul className={styles.trust} aria-label="Verified programs and listings">
            <li>
              <span>Member of</span>
              <Link href="/nvidia-inception" aria-label="NVIDIA Inception Program">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.trustBadge}
                  src="/images/nvidia-inception/nvidia-inception-program-badge-rgb-for-screen.svg"
                  alt="NVIDIA Inception Program"
                  width={450}
                  height={166}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            </li>
            <li>
              <span>Featured on</span>
              <a
                href="https://www.producthunt.com/products/aivory-ai?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-aivory-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aivory on Product Hunt"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.trustBadgeClean}
                  src="/images/badges/producthunt-light.svg"
                  alt="Aivory on Product Hunt"
                  width={250}
                  height={54}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
            <li>
              <span>Approved on</span>
              <a
                href="https://www.saashub.com/aivory?utm_source=badge&utm_campaign=badge&utm_content=aivory&badge_variant=color&badge_kind=approved"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aivory on SaaSHub"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.trustBadgeClean}
                  src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                  alt="Approved on SaaSHub"
                  width={150}
                  height={50}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
