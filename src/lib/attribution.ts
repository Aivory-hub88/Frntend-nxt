/**
 * First-party acquisition attribution (`av_attr` cookie).
 *
 * Captures UTM parameters, external referrer hostname, and landing pathname
 * on arrival. `first` is written once and never overwritten; `last` is updated
 * only when a visit carries a new UTM parameter or a new external referrer
 * (direct visits never overwrite `last`).
 */

import { getConsent } from './consent';

export const ATTRIBUTION_COOKIE_NAME = 'av_attr';
export const ATTRIBUTION_MAX_AGE_SECONDS = 90 * 24 * 60 * 60; // 90 days
export const ATTRIBUTION_MAX_VALUE_LEN = 100;

export interface AttributionTouch {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  referrer_host?: string;
  landing_path?: string;
  ts: number;
}

export interface AttributionData {
  v: 1;
  first: AttributionTouch;
  last: AttributionTouch;
}

const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/;

const INTERNAL_ROOT_DOMAINS = ['aivory.uk', 'aivory.id'] as const;

/**
 * Single consent gate called before writing the `av_attr` cookie.
 */
export function canStoreAttribution(): boolean {
  return getConsent() === 'all';
}

/** First page view seen before consent, held in memory only */
let pendingArrival: CaptureInput | null = null;

/** Trim, drop email-like values, and truncate to 100 chars. */
export function sanitizeValue(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (EMAIL_RE.test(trimmed)) return undefined;
  return trimmed.slice(0, ATTRIBUTION_MAX_VALUE_LEN);
}

/** True when hostname is aivory.uk, aivory.id, or any subdomain thereof. */
export function isInternalHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/\.$/, '');
  if (!host) return true;
  return INTERNAL_ROOT_DOMAINS.some(
    (root) => host === root || host.endsWith(`.${root}`),
  );
}

/** Extract external referrer hostname only; returns undefined if empty, invalid, or internal. */
export function extractExternalReferrerHost(referrer: string | undefined | null): string | undefined {
  if (!referrer || typeof referrer !== 'string') return undefined;
  try {
    const parsed = new URL(referrer);
    const host = parsed.hostname.toLowerCase().replace(/\.$/, '');
    if (!host || isInternalHost(host)) return undefined;
    return sanitizeValue(host);
  } catch {
    return undefined;
  }
}

/** Strip query string and hash from a path and sanitize. */
export function sanitizeLandingPath(pathname: string | undefined | null): string | undefined {
  if (!pathname || typeof pathname !== 'string') return undefined;
  const withoutQuery = pathname.split('?')[0]?.split('#')[0] ?? '';
  return sanitizeValue(withoutQuery || '/');
}

function sanitizeTouch(raw: unknown): AttributionTouch | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const ts = typeof obj.ts === 'number' && Number.isFinite(obj.ts) && obj.ts > 0
    ? Math.floor(obj.ts)
    : 0;
  if (!ts) return null;

  const touch: AttributionTouch = { ts };
  const source = sanitizeValue(obj.source);
  const medium = sanitizeValue(obj.medium);
  const campaign = sanitizeValue(obj.campaign);
  const term = sanitizeValue(obj.term);
  const content = sanitizeValue(obj.content);
  const referrerHost = sanitizeValue(obj.referrer_host);
  const landingPath = sanitizeLandingPath(
    typeof obj.landing_path === 'string' ? obj.landing_path : undefined,
  );

  if (source) touch.source = source;
  if (medium) touch.medium = medium;
  if (campaign) touch.campaign = campaign;
  if (term) touch.term = term;
  if (content) touch.content = content;
  if (referrerHost) touch.referrer_host = referrerHost;
  if (landingPath) touch.landing_path = landingPath;
  return touch;
}

/** Parse and validate an encoded `av_attr` cookie value. Never throws. */
export function parseAttributionCookieValue(encoded: string | undefined | null): AttributionData | null {
  if (!encoded || typeof encoded !== 'string') return null;
  try {
    const decoded = decodeURIComponent(encoded);
    const parsed = JSON.parse(decoded) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) return null;
    const first = sanitizeTouch(parsed.first);
    const last = sanitizeTouch(parsed.last);
    if (!first || !last) return null;
    return { v: 1, first, last };
  } catch {
    return null;
  }
}

/** Read the `av_attr` cookie from a `document.cookie` string. */
export function readAttributionFromCookieString(cookieString: string): AttributionData | null {
  if (!cookieString) return null;
  try {
    const prefix = `${ATTRIBUTION_COOKIE_NAME}=`;
    const parts = cookieString.split(';');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return parseAttributionCookieValue(trimmed.slice(prefix.length));
      }
    }
    return null;
  } catch {
    return null;
  }
}

/** Read current attribution from `document.cookie` (browser-safe, never throws). */
export function getAttribution(): AttributionData | null {
  if (typeof document === 'undefined') return null;
  try {
    return readAttributionFromCookieString(document.cookie || '');
  } catch {
    return null;
  }
}

/** Build the `Set-Cookie` string for `av_attr`. Sets `Domain=.aivory.uk` only on aivory.uk or its subdomains. */
export function buildAttributionCookieString(
  data: AttributionData,
  opts: { hostname: string; protocol: string },
): string {
  const host = opts.hostname.trim().toLowerCase().replace(/\.$/, '');
  const onProdDomain = host === 'aivory.uk' || host.endsWith('.aivory.uk');
  const isSecure = opts.protocol === 'https:' || onProdDomain;

  const parts = [
    `${ATTRIBUTION_COOKIE_NAME}=${encodeURIComponent(JSON.stringify(data))}`,
    `Max-Age=${ATTRIBUTION_MAX_AGE_SECONDS}`,
    'Path=/',
    'SameSite=Lax',
  ];
  if (isSecure) parts.push('Secure');
  if (onProdDomain) parts.push('Domain=.aivory.uk');
  return parts.join('; ');
}

export interface CaptureInput {
  search: string;
  pathname: string;
  referrer?: string;
  nowSeconds?: number;
}

/**
 * Pure state transition: compute next `AttributionData` given an existing cookie
 * (or null) and the current page visit. Returns `{ data, changed }`.
 */
export function computeNextAttribution(
  existing: AttributionData | null,
  input: CaptureInput,
): { data: AttributionData; changed: boolean } {
  const params = new URLSearchParams(input.search || '');
  const source = sanitizeValue(params.get('utm_source'));
  const medium = sanitizeValue(params.get('utm_medium'));
  const campaign = sanitizeValue(params.get('utm_campaign'));
  const term = sanitizeValue(params.get('utm_term'));
  const content = sanitizeValue(params.get('utm_content'));
  const referrerHost = extractExternalReferrerHost(input.referrer);
  const landingPath = sanitizeLandingPath(input.pathname);
  const ts = input.nowSeconds ?? Math.floor(Date.now() / 1000);

  const hasUtm = Boolean(source || medium || campaign || term || content);
  const hasExternalReferrer = Boolean(referrerHost);
  const hasSignal = hasUtm || hasExternalReferrer;

  const incoming: AttributionTouch = { ts };
  if (source) incoming.source = source;
  if (medium) incoming.medium = medium;
  if (campaign) incoming.campaign = campaign;
  if (term) incoming.term = term;
  if (content) incoming.content = content;
  if (referrerHost) incoming.referrer_host = referrerHost;
  if (landingPath) incoming.landing_path = landingPath;

  if (!existing) {
    return {
      data: { v: 1, first: incoming, last: incoming },
      changed: true,
    };
  }

  if (!hasSignal) {
    return { data: existing, changed: false };
  }

  return {
    data: { v: 1, first: existing.first, last: incoming },
    changed: true,
  };
}

/**
 * Capture attribution for the current browser page view and persist `av_attr`.
 * Safe no-op during SSR, when consent is denied, or if cookies are blocked.
 */
export function captureAttribution(): AttributionData | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  try {
    const current: CaptureInput = {
      search: window.location.search,
      pathname: window.location.pathname,
      referrer: document.referrer,
    };
    if (!canStoreAttribution()) {
      pendingArrival ??= current;
      return null;
    }
    const existing = getAttribution();
    const { data, changed } = computeNextAttribution(existing, pendingArrival ?? current);
    pendingArrival = null;
    if (changed) {
      document.cookie = buildAttributionCookieString(data, {
        hostname: window.location.hostname,
        protocol: window.location.protocol,
      });
    }
    return data;
  } catch {
    return null;
  }
}
