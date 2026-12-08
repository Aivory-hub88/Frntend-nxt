// @ts-nocheck
/**
 * Homepage section presence and order.
 *
 * Sections are rendered for real, not mocked,
 * so that a section losing its anchor id is caught here. Only the browser APIs
 * jsdom lacks are filled in. Colours and column counts live in CSS modules,
 * which jsdom does not apply, so they are not asserted.
 */
import React from 'react';
import { describe, it, expect, beforeAll, vi } from 'vitest';
import { renderPage } from '@/test/render-page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => '/',
}));

vi.mock('next/image', () => ({
  default: ({ src, alt, className }) =>
    React.createElement('img', { src, alt, className }),
}));

import Home from './page';

beforeAll(() => {
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  vi.stubGlobal('ResizeObserver', Observer);
  vi.stubGlobal('IntersectionObserver', Observer);
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }));
  vi.stubGlobal('fetch', () => new Promise(() => {}));
  HTMLCanvasElement.prototype.getContext = () => null;
});

/** Page order, top to bottom. Keep in step with `page.tsx`. */
const SECTIONS = [
  'nav',
  '.hero',
  '#proof-strip',
  '#operating-cycle',
  '#features',
  '#product-film',
  '#at-any-scale',
  '#privacy-section',
  '#sample-report',
  '#pricing-section',
  '#strategy-cta',
  'footer',
];

describe('Homepage sections', () => {
  it('renders every section, in page order', () => {
    const { container } = renderPage(<Home />);

    const elements = SECTIONS.map((selector) => {
      const element = container.querySelector(selector);
      expect(element, `"${selector}" must be on the page`).not.toBeNull();
      return element as Element;
    });

    for (let i = 1; i < elements.length; i++) {
      expect(
        elements[i - 1].compareDocumentPosition(elements[i]) &
          Node.DOCUMENT_POSITION_FOLLOWING,
        `"${SECTIONS[i]}" must come after "${SECTIONS[i - 1]}"`,
      ).toBeTruthy();
    }
  });
});
