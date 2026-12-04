/**
 * Thin GA4 wrapper.
 *
 * gtag is loaded site-wide in app/layout.tsx, but it is not guaranteed to be
 * present: it is blocked by most ad blockers and absent during SSR. Every call
 * here is a no-op in that case — analytics must never be able to break a page.
 */

export type EventItem = Record<string, string | number | boolean | undefined>;
export type EventParams = Record<string, string | number | boolean | EventItem[] | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: EventParams) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', name, params);
  } catch {
    // Never let a broken analytics call surface to the user.
  }
}

const PURCHASE_DEDUP_KEY = 'aivory:ga4:purchases';
const firedPurchaseIds = new Set<string>();

function hasFiredPurchase(transactionId: string): boolean {
  if (firedPurchaseIds.has(transactionId)) return true;
  if (typeof window === 'undefined') return false;
  try {
    const raw = sessionStorage.getItem(PURCHASE_DEDUP_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw);
    return Array.isArray(list) && list.includes(transactionId);
  } catch {
    return false;
  }
}

function markPurchaseFired(transactionId: string): void {
  firedPurchaseIds.add(transactionId);
  if (typeof window === 'undefined') return;
  try {
    const raw = sessionStorage.getItem(PURCHASE_DEDUP_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    const list = Array.isArray(parsed) ? parsed : [];
    if (!list.includes(transactionId)) {
      list.push(transactionId);
      // Cap stored list so sessionStorage never grows unbounded.
      sessionStorage.setItem(PURCHASE_DEDUP_KEY, JSON.stringify(list.slice(-50)));
    }
  } catch {
    // Storage blocked — in-memory Set still deduplicates within the tab.
  }
}

/**
 * Emit GA4 `purchase` at most once per `transactionId` across checkout polling,
 * 3DS completion, Snap callback, and /checkout/success confirmation.
 */
export function trackPurchaseOnce(
  transactionId: string | undefined | null,
  params: Omit<EventParams, 'transaction_id'> = {},
): boolean {
  const id = typeof transactionId === 'string' ? transactionId.trim() : '';
  if (!id) return false;
  if (hasFiredPurchase(id)) return false;
  markPurchaseFired(id);
  trackEvent('purchase', { ...params, transaction_id: id });
  return true;
}

/** Test-only helper to reset in-memory purchase deduplication state. */
export function _resetPurchaseDedupForTests(): void {
  firedPurchaseIds.clear();
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.removeItem(PURCHASE_DEDUP_KEY);
    } catch {
      /* ignore */
    }
  }
}
