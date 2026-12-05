/**
 * Cookie consent state (`av_consent` first-party cookie).
 *
 * `all` allows analytics, advertising and attribution; `essential` or no value
 * allows none of them.
 */

export type ConsentChoice = 'all' | 'essential';

export const CONSENT_COOKIE_NAME = 'av_consent';
export const OPEN_PREFERENCES_EVENT = 'aivory:cookie-preferences';
const CONSENT_CHANGE_EVENT = 'aivory:consent-change';
const MAX_AGE_SECONDS = 180 * 24 * 60 * 60;
const GA_ID = 'G-XYJ0EDEYS8';
const NON_ESSENTIAL_COOKIE_RE = /^(_ga|_gid|_gat|_gcl|av_attr$)/;

function cookieDomain(): string {
  const host = window.location.hostname;
  return host === 'aivory.uk' || host.endsWith('.aivory.uk') ? '; Domain=.aivory.uk' : '';
}

export function getConsent(): ConsentChoice | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)av_consent=(all|essential)(?:;|$)/);
  return (match?.[1] as ConsentChoice | undefined) ?? null;
}

/** Expire the cookies set by analytics, ads and attribution. */
function clearNonEssentialCookies(): void {
  const domain = cookieDomain();
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (!NON_ESSENTIAL_COOKIE_RE.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/`;
    if (domain) document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
  }
  try {
    localStorage.removeItem('_gcl_ls');
  } catch {
    // Storage blocked: nothing to remove
  }
}

export function setConsent(choice: ConsentChoice): void {
  const wasGranted = getConsent() === 'all';
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE_NAME}=${choice}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}${cookieDomain()}`;
  // Google's documented kill switch, for a script that is already running
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = choice !== 'all';
  if (choice === 'essential') clearNonEssentialCookies();
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  // A loaded tag cannot be unloaded, so withdrawal needs a fresh document
  if (wasGranted && choice === 'essential') window.location.reload();
}

export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
}
