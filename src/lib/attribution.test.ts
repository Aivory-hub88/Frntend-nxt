import { describe, expect, it } from 'vitest';
import {
  ATTRIBUTION_COOKIE_NAME,
  ATTRIBUTION_MAX_AGE_SECONDS,
  ATTRIBUTION_MAX_VALUE_LEN,
  buildAttributionCookieString,
  canStoreAttribution,
  computeNextAttribution,
  extractExternalReferrerHost,
  isInternalHost,
  parseAttributionCookieValue,
  readAttributionFromCookieString,
  sanitizeLandingPath,
  sanitizeValue,
} from './attribution';

describe('attribution', () => {
  it('writes first and last on initial UTM visit', () => {
    const { data, changed } = computeNextAttribution(null, {
      search: '?utm_source=google&utm_medium=cpc&utm_campaign=launch&utm_term=ai&utm_content=hero',
      pathname: '/pricing',
      referrer: 'https://www.google.com/search?q=aivory',
      nowSeconds: 1700000000,
    });

    expect(changed).toBe(true);
    expect(data).toEqual({
      v: 1,
      first: {
        source: 'google',
        medium: 'cpc',
        campaign: 'launch',
        term: 'ai',
        content: 'hero',
        referrer_host: 'www.google.com',
        landing_path: '/pricing',
        ts: 1700000000,
      },
      last: {
        source: 'google',
        medium: 'cpc',
        campaign: 'launch',
        term: 'ai',
        content: 'hero',
        referrer_host: 'www.google.com',
        landing_path: '/pricing',
        ts: 1700000000,
      },
    });
  });

  it('never overwrites first and only updates last on new UTM or new external referrer', () => {
    const { data: initial } = computeNextAttribution(null, {
      search: '?utm_source=google&utm_medium=cpc',
      pathname: '/',
      referrer: 'https://www.google.com/',
      nowSeconds: 1000,
    });

    // Subsequent visit with new UTM updates `last`, preserves `first`.
    const { data: afterNewUtm, changed: changedUtm } = computeNextAttribution(initial, {
      search: '?utm_source=linkedin&utm_medium=social&utm_campaign=q4',
      pathname: '/product',
      referrer: '',
      nowSeconds: 2000,
    });

    expect(changedUtm).toBe(true);
    expect(afterNewUtm.first).toEqual(initial.first);
    expect(afterNewUtm.last).toEqual({
      source: 'linkedin',
      medium: 'social',
      campaign: 'q4',
      landing_path: '/product',
      ts: 2000,
    });

    // Subsequent visit with new external referrer (no UTM) also updates `last`.
    const { data: afterRef, changed: changedRef } = computeNextAttribution(afterNewUtm, {
      search: '',
      pathname: '/blog/post',
      referrer: 'https://news.ycombinator.com/item?id=123',
      nowSeconds: 3000,
    });

    expect(changedRef).toBe(true);
    expect(afterRef.first).toEqual(initial.first);
    expect(afterRef.last).toEqual({
      referrer_host: 'news.ycombinator.com',
      landing_path: '/blog/post',
      ts: 3000,
    });
  });

  it('does not overwrite last on direct visit or internal referrer', () => {
    const { data: initial } = computeNextAttribution(null, {
      search: '?utm_source=newsletter&utm_medium=email',
      pathname: '/free-diagnostic',
      nowSeconds: 1000,
    });

    const direct = computeNextAttribution(initial, {
      search: '',
      pathname: '/pricing',
      referrer: '',
      nowSeconds: 2000,
    });
    expect(direct.changed).toBe(false);
    expect(direct.data).toEqual(initial);

    const internalUk = computeNextAttribution(initial, {
      search: '',
      pathname: '/product',
      referrer: 'https://app.aivory.uk/dashboard',
      nowSeconds: 2500,
    });
    expect(internalUk.changed).toBe(false);
    expect(internalUk.data).toEqual(initial);

    const internalId = computeNextAttribution(initial, {
      search: '',
      pathname: '/',
      referrer: 'https://aivory.id/pricing',
      nowSeconds: 2600,
    });
    expect(internalId.changed).toBe(false);
    expect(internalId.data).toEqual(initial);
  });

  it('treats aivory.uk, subdomains, and aivory.id as internal referrers', () => {
    expect(isInternalHost('aivory.uk')).toBe(true);
    expect(isInternalHost('www.aivory.uk')).toBe(true);
    expect(isInternalHost('app.aivory.uk')).toBe(true);
    expect(isInternalHost('aivory.id')).toBe(true);
    expect(isInternalHost('docs.aivory.id')).toBe(true);
    expect(isInternalHost('not-aivory.uk')).toBe(false);
    expect(isInternalHost('google.com')).toBe(false);

    expect(extractExternalReferrerHost('https://aivory.uk/pricing')).toBeUndefined();
    expect(extractExternalReferrerHost('https://sub.aivory.uk/x')).toBeUndefined();
    expect(extractExternalReferrerHost('https://aivory.id/')).toBeUndefined();
    expect(extractExternalReferrerHost('https://www.producthunt.com/posts/aivory?ref=top')).toBe(
      'www.producthunt.com',
    );
    expect(extractExternalReferrerHost('not a url')).toBeUndefined();
  });

  it('truncates values to 100 chars and strips email-like values', () => {
    const longVal = 'a'.repeat(150);
    expect(sanitizeValue(longVal)?.length).toBe(ATTRIBUTION_MAX_VALUE_LEN);
    expect(sanitizeValue('  hello  ')).toBe('hello');
    expect(sanitizeValue('')).toBeUndefined();
    expect(sanitizeValue('user@example.com')).toBeUndefined();
    expect(sanitizeValue('prefix user.name+tag@company.co.uk suffix')).toBeUndefined();

    const { data } = computeNextAttribution(null, {
      search: `?utm_source=alice@example.com&utm_campaign=${'x'.repeat(140)}`,
      pathname: '/pricing?foo=bar#hash',
      nowSeconds: 5000,
    });

    expect(data.first.source).toBeUndefined();
    expect(data.first.campaign?.length).toBe(ATTRIBUTION_MAX_VALUE_LEN);
    expect(data.first.landing_path).toBe('/pricing');
    expect(sanitizeLandingPath('/blog/post?utm_source=abc#top')).toBe('/blog/post');
  });

  it('handles corrupt or malformed cookie values safely without throwing', () => {
    expect(parseAttributionCookieValue(null)).toBeNull();
    expect(parseAttributionCookieValue('')).toBeNull();
    expect(parseAttributionCookieValue('%E0%A4%A')).toBeNull(); // invalid URI encoding
    expect(parseAttributionCookieValue(encodeURIComponent('{broken json'))).toBeNull();
    expect(parseAttributionCookieValue(encodeURIComponent(JSON.stringify({ v: 2, first: {}, last: {} })))).toBeNull();
    expect(parseAttributionCookieValue(encodeURIComponent(JSON.stringify({ v: 1, first: { ts: 0 }, last: { ts: 1 } })))).toBeNull();

    expect(readAttributionFromCookieString('foo=bar; av_attr=%E0%A4%A; baz=1')).toBeNull();
    expect(readAttributionFromCookieString('foo=bar')).toBeNull();
  });

  it('sets Domain=.aivory.uk only on aivory.uk and subdomains, never on localhost', () => {
    const { data } = computeNextAttribution(null, {
      search: '?utm_source=test&utm_medium=cpc',
      pathname: '/',
      nowSeconds: 1700000000,
    });

    const prodRoot = buildAttributionCookieString(data, { hostname: 'aivory.uk', protocol: 'https:' });
    expect(prodRoot).toContain(`${ATTRIBUTION_COOKIE_NAME}=`);
    expect(prodRoot).toContain(`Max-Age=${ATTRIBUTION_MAX_AGE_SECONDS}`);
    expect(prodRoot).toContain('Path=/');
    expect(prodRoot).toContain('SameSite=Lax');
    expect(prodRoot).toContain('Secure');
    expect(prodRoot).toContain('Domain=.aivory.uk');

    const prodSub = buildAttributionCookieString(data, { hostname: 'app.aivory.uk', protocol: 'https:' });
    expect(prodSub).toContain('Domain=.aivory.uk');
    expect(prodSub).toContain('Secure');

    const localHttp = buildAttributionCookieString(data, { hostname: 'localhost', protocol: 'http:' });
    expect(localHttp).not.toContain('Domain=');
    expect(localHttp).not.toContain('Secure');
    expect(localHttp).toContain('Path=/');
    expect(localHttp).toContain('SameSite=Lax');

    const localHttps = buildAttributionCookieString(data, { hostname: '127.0.0.1', protocol: 'https:' });
    expect(localHttps).not.toContain('Domain=');
    expect(localHttps).toContain('Secure');
  });

  it('round-trips cookie serialization and exposes consent gate', () => {
    // No av_consent cookie means no consent
    expect(canStoreAttribution()).toBe(false);
    const { data } = computeNextAttribution(null, {
      search: '?utm_source=test&utm_medium=cpc',
      pathname: '/free-diagnostic',
      nowSeconds: 1700001234,
    });
    const cookieStr = buildAttributionCookieString(data, { hostname: 'localhost', protocol: 'http:' });
    const parsed = readAttributionFromCookieString(cookieStr.split(';')[0]);
    expect(parsed).toEqual(data);
  });
});
