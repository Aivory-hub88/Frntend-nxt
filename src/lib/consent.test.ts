// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { canStoreAttribution, captureAttribution, getAttribution } from './attribution';
import { getConsent, setConsent } from './consent';

describe('cookie consent', () => {
  beforeEach(() => {
    for (const part of document.cookie.split(';')) {
      document.cookie = `${part.split('=')[0].trim()}=; Max-Age=0; Path=/`;
    }
  });

  it('writes no attribution until accepted, then keeps the first arrival', () => {
    window.history.replaceState({}, '', '/?utm_source=ads');
    expect(getConsent()).toBeNull();
    expect(captureAttribution()).toBeNull();
    expect(document.cookie).not.toContain('av_attr');

    window.history.replaceState({}, '', '/pricing');
    setConsent('all');
    expect(canStoreAttribution()).toBe(true);
    captureAttribution();
    expect(getAttribution()?.first.source).toBe('ads');
  });

  it('removes non-essential cookies on rejection and keeps the rest', () => {
    document.cookie = '_ga=1; Path=/';
    document.cookie = '_gcl_au=1; Path=/';
    document.cookie = 'av_attr=1; Path=/';
    document.cookie = 'aivory_access_token=1; Path=/';
    setConsent('essential');
    expect(document.cookie).not.toMatch(/_ga|_gcl|av_attr/);
    expect(document.cookie).toContain('aivory_access_token');
    expect(getConsent()).toBe('essential');
  });
});
