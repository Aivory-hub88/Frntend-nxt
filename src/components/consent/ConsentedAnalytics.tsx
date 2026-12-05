'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { captureAttribution } from '@/lib/attribution';
import { useConsent } from './useConsent';

const GA_ID = 'G-XYJ0EDEYS8';
let configured = false;

/**
 * Loads gtag.js only after the visitor accepts. Rendered before the page tree,
 * so its effect defines `window.gtag` before any page effect tracks an event.
 */
export default function ConsentedAnalytics() {
  const granted = useConsent() === 'all';

  useEffect(() => {
    if (!granted) return;
    captureAttribution();
    if (configured) return;
    configured = true;
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // gtag.js only reads real `arguments` objects, not arrays
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', GA_ID);
  }, [granted]);

  if (!granted) return null;
  return (
    <Script
      id="gtag-src"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
    />
  );
}
