'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AeGlyph from '@/components/home/landing/AeGlyph';
import { useLanguage } from '@/components/context/LanguageContext';
import { OPEN_PREFERENCES_EVENT, setConsent, type ConsentChoice } from '@/lib/consent';
import { useConsent } from './useConsent';

const COPY = {
  en: {
    label: 'Cookie consent',
    body: 'We use essential cookies to run Aivory, and with your OK, analytics and marketing cookies to improve it',
    policy: 'Cookie Policy',
    reject: 'Reject non-essential',
    accept: 'Accept all',
  },
  id: {
    label: 'Persetujuan cookie',
    body: 'Kami memakai cookie esensial untuk menjalankan Aivory, dan atas izin Anda, cookie analitik dan pemasaran untuk menyempurnakannya',
    policy: 'Kebijakan Cookie',
    reject: 'Tolak non-esensial',
    accept: 'Terima semua',
  },
} as const;

export default function CookieConsentBar() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const { language } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, open);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open);
  }, []);

  if (consent === undefined || (consent !== null && !reopened)) return null;
  // The Aivory app (the iOS shell sets window.__AIVORY_APP__) is not the marketing site: nothing here
  // runs analytics or ads, and no choice is stored, so the bar would only get in the way of signing in.
  if (typeof window !== 'undefined' && (window as { __AIVORY_APP__?: unknown }).__AIVORY_APP__) return null;

  // Locale pages such as /id/about keep the shared language at "en"
  const lang = pathname === '/id' || pathname.startsWith('/id/') ? 'id' : language;
  const t = COPY[lang];
  const choose = (choice: ConsentChoice) => {
    setReopened(false);
    setConsent(choice);
  };
  const button =
    'min-h-11 flex-1 whitespace-nowrap rounded-full px-4 text-[13px] font-medium transition duration-200 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#11110f] motion-reduce:transition-none motion-reduce:active:scale-100 sm:px-5';

  return (
    <div
      role="region"
      aria-label={t.label}
      lang={lang}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[1000] flex justify-center px-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto relative flex w-full max-w-[860px] animate-[consent-in_500ms_cubic-bezier(0.22,1,0.36,1)_both] flex-col gap-3.5 rounded-[28px] border border-white/60 bg-gradient-to-br from-white/70 via-white/50 to-white/60 p-4 text-[#11110f] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_0_0_1px_rgba(17,17,15,0.06),0_20px_50px_-12px_rgba(17,17,15,0.28)] backdrop-blur-2xl backdrop-saturate-[1.8] motion-reduce:animate-none lg:flex-row lg:items-center lg:gap-5 lg:rounded-full lg:py-2.5 lg:pl-3 lg:pr-2.5">
        <style>{'@keyframes consent-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'}</style>
        <div className="flex flex-1 items-start gap-3 lg:items-center">
          <AeGlyph name="cookie" className="h-11 w-11" />
          {/* A div: the landing text reveal animation hides <p> elements */}
          <div className="text-[13px] leading-[1.55] text-[#11110f]/85">
            {t.body}{' '}
            <Link href="/cookie-policy" className="whitespace-nowrap font-semibold text-[#11110f] underline decoration-[#11110f]/30 underline-offset-[3px] hover:decoration-[#11110f]">
              {t.policy}
            </Link>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('essential')}
            className={`${button} border border-white/70 bg-white/45 text-[#11110f] shadow-[0_0_0_1px_rgba(17,17,15,0.1)] hover:bg-white/80`}
          >
            {t.reject}
          </button>
          <button
            type="button"
            onClick={() => choose('all')}
            className={`${button} bg-[#11110f]/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_6px_16px_-6px_rgba(17,17,15,0.5)] hover:bg-[#11110f]`}
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
