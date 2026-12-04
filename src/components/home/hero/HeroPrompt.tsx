'use client';

import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import styles from './HeroOrbit.module.css';
import { useLanguage } from '@/components/context/LanguageContext';
import { trackEvent } from '@/lib/analytics';

/** The hero's subheadline lives in the prompt and changes: the platform line first, then the
 *  campaign pillars (automate, delegate, transform) and a closing question. They type
 *  themselves into the empty field. No full stops, no "now" or "today". */
const EXAMPLES = {
  en: [
    'Send a reminder to clients whose invoice is 7 days overdue',
    'Map where finance approvals stall across Gmail and Odoo',
    'Summarize HubSpot deal changes and ask Sales for sign-off in Slack',
    'Draft replies in our shared mailbox with approval before first contact',
  ],
  id: [
    'Send a reminder to clients whose invoice is 7 days overdue',
    'Map where finance approvals stall across Gmail and Odoo',
    'Summarize HubSpot deal changes and ask Sales for sign-off in Slack',
    'Draft replies in our shared mailbox with approval before first contact',
  ],
};

const ICONS = '/integrations/icons';
const APPS: [string, string][] = [
  ['Slack', `${ICONS}/slack.svg`],
  ['Gmail', `${ICONS}/gmail.svg`],
  ['Notion', `${ICONS}/notion.svg`],
  ['HubSpot', '/landing/hero/app-hubspot.svg'],
  ['Google Calendar', `${ICONS}/google-calendar.svg`],
  ['Google Drive', `${ICONS}/google-drive.svg`],
  ['Microsoft Teams', `${ICONS}/microsoft-teams.svg`],
  ['Outlook', `${ICONS}/outlook.svg`],
  ['Jira', `${ICONS}/jira.svg`],
  ['Salesforce', `${ICONS}/salesforce.svg`],
  ['Shopify', `${ICONS}/shopify.svg`],
  ['Odoo', `${ICONS}/odoo-wordmark.svg`],
  ['WhatsApp', `${ICONS}/whatsapp.svg`],
];

/** Where a prompt typed into the hero is handed over (read after sign-up). */
export const HERO_PROMPT_KEY = 'aivory:hero-prompt';
const TARGET = '/free-diagnostic';

/** Types each example in, holds it, fades it out whole and types the next one
 *  (no letter-by-letter erasing). Stops while the visitor has focus or text in
 *  the field, and under reduced motion. */
function useTypedExample(paused: boolean, examples: string[]) {
  // The first line starts out written, so the field is never empty on arrival.
  const [text, setText] = useState(examples[0]);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let n = examples[0].length;
    let t: ReturnType<typeof setTimeout>;
    const hold = () => {
      // The long opening line stays up longer so it can be read.
      t = setTimeout(fade, examples[i].length > 50 ? 4500 : 2200);
    };
    const fade = () => {
      setLeaving(true);
      t = setTimeout(() => {
        i = (i + 1) % examples.length;
        n = 0;
        setText('');
        setLeaving(false);
        t = setTimeout(type, 200);
      }, 320);
    };
    const type = () => {
      n += 1;
      setText(examples[i].slice(0, n));
      if (n < examples[i].length) t = setTimeout(type, 34 + Math.random() * 30);
      else hold();
    };
    hold();
    return () => {
      clearTimeout(t);
      setLeaving(false);
    };
  }, [paused, examples]);
  return { text, leaving };
}

/**
 * The console composer from the dashboard, on the hero: message on top, send in
 * a toolbar row, and the "connect your apps" strip underneath. Sending
 * keeps the prompt for after sign-up and opens the free analysis.
 */
export default function HeroPrompt() {
  const router = useRouter();
  const { language } = useLanguage();
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const example = useTypedExample(focused || value.length > 0, EXAMPLES[language]);

  const send = (e?: FormEvent) => {
    e?.preventDefault();
    const prompt = value.trim();
    trackEvent('hero_prompt_submit', {
      has_prompt: prompt.length > 0,
      language,
    });
    if (prompt) {
      try {
        sessionStorage.setItem(HERO_PROMPT_KEY, prompt);
      } catch {
        /* storage blocked: the prompt is a nicety, the link still works */
      }
    }
    router.push(TARGET);
  };

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter' && !e.shiftKey) send(e);
  };

  return (
    <form className={styles.prompt} onSubmit={send}>
      <div className={styles.promptCard} data-glass>
        <textarea
          rows={2}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={onKey}
          placeholder={example.text}
          aria-label="Tell Aivory what to take off your plate"
          className={styles.promptInput}
          data-leaving={example.leaving || undefined}
        />
        <div className={styles.promptBar}>
          <button type="submit" className={styles.promptSend} aria-label="Send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 10 4 15 9 20" />
              <path d="M20 4v7a4 4 0 0 1-4 4H4" />
            </svg>
          </button>
        </div>
      </div>
      <div className={styles.promptApps}>
        <span className={styles.promptAppIcons} aria-hidden>
          {APPS.map(([name, src]) => (
            <span key={name} className={styles.promptAppChip} title={name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                width={14}
                height={14}
                loading="lazy"
                decoding="async"
                className={name === 'Odoo' ? styles.promptWordmark : undefined}
              />
            </span>
          ))}
        </span>
        <span className={styles.promptAppsLabel}>
          Connect 100+ apps to
          <img src="/aivory-wordmark.svg" alt="Aivory" className={styles.promptBrand} decoding="async" />
        </span>
      </div>
    </form>
  );
}
