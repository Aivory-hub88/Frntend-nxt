import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { _resetPurchaseDedupForTests, trackEvent, trackPurchaseOnce } from './analytics';

describe('analytics', () => {
  const originalGtag = typeof window !== 'undefined' ? window.gtag : undefined;

  beforeEach(() => {
    _resetPurchaseDedupForTests();
  });

  afterEach(() => {
    if (typeof window !== 'undefined') {
      window.gtag = originalGtag;
    }
    _resetPurchaseDedupForTests();
  });

  it('is a safe no-op when gtag is missing', () => {
    window.gtag = undefined;
    expect(() => trackEvent('signup_click', { location: 'hero' })).not.toThrow();
  });

  it('deduplicates purchase events for the same transaction_id', () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    const first = trackPurchaseOnce('ORD-123', { value: 49, currency: 'USD' });
    const second = trackPurchaseOnce('ORD-123', { value: 49, currency: 'USD' });
    const different = trackPurchaseOnce('ORD-456', { value: 99, currency: 'USD' });
    const empty = trackPurchaseOnce('', { value: 10, currency: 'USD' });

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(different).toBe(true);
    expect(empty).toBe(false);

    expect(gtag).toHaveBeenCalledTimes(2);
    expect(gtag).toHaveBeenNthCalledWith(1, 'event', 'purchase', {
      value: 49,
      currency: 'USD',
      transaction_id: 'ORD-123',
    });
    expect(gtag).toHaveBeenNthCalledWith(2, 'event', 'purchase', {
      value: 99,
      currency: 'USD',
      transaction_id: 'ORD-456',
    });
  });
});
