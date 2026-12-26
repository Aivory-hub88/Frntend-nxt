import type { Metadata } from 'next';
import { Manrope, Doto, Literata } from 'next/font/google';
import './globals.css';
import {
  AIVORY_UK_URL,
  DEFAULT_OG_IMAGE,
  JsonLd,
  buildSiteGraph,
} from '@/lib/seo';
import { LanguageProvider } from '@/components/context/LanguageContext';
import { HtmlLangSync } from '@/components/locale/HtmlLangSync';
import AttributionTracker from '@/components/analytics/AttributionTracker';
import ConsentedAnalytics from '@/components/consent/ConsentedAnalytics';
import CookieConsentBar from '@/components/consent/CookieConsentBar';
import CanaryLink from '@/components/security/CanaryLink';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const doto = Doto({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  variable: '--font-doto',
  display: 'swap',
});

// Serif face for the hero diagram lockup (BizOps / Workflows / Data /
// AI Agent / One System), matching the Figma source.
const literata = Literata({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-literata',
  display: 'swap',
});

const SITE_NAME = 'Aivory';
const SITE_TITLE = 'Aivory | Business Platform with Agentic AI Built In';
const SITE_DESCRIPTION =
  'Aivory is the business platform with agentic AI built in. Email, documents, CRM and workflows run in one place, and AI agents do the work with your approval.';

export const metadata: Metadata = {
  metadataBase: new URL(AIVORY_UK_URL),
  icons: {
    icon: [
      { url: '/favicon.ico?v=20261216', sizes: '48x48' },
      { url: '/icon-16.png?v=20261216', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png?v=20261216', sizes: '32x32', type: 'image/png' },
      { url: '/icon-48.png?v=20261216', sizes: '48x48', type: 'image/png' },
      { url: '/icon-512.png?v=20261216', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png?v=20261216',
  },
  title: {
    default: SITE_TITLE,
    template: '%s | Aivory',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  verification: {
    google: '-X46S5bMyCLH8iqPOeCooGlLGvfl2X7soGY9MuaQqt4',
  },
  alternates: {
    canonical: AIVORY_UK_URL,
    // en/id share one URL (client-side toggle, not separate pages), so per
    // Google's own hreflang guidance a self-referencing en/id pair adds no
    // real signal; `x-default` alone is the correct annotation for "one URL
    // serves every language/region". Pages that define their own
    // `alternates` (about/company + locale variants) replace this map with
    // their full hreflang set, avoiding duplicate conflicting x-defaults.
    languages: {
      "x-default": AIVORY_UK_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: AIVORY_UK_URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  themeColor: '#050505',
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${doto.variable} ${literata.variable} antialiased scroll-smooth`}>
      <head>
        <link rel="preload" as="image" href="/aivory-wordmark.svg" fetchPriority="high" />
      </head>
      <body className="bg-background text-white font-manrope antialiased overflow-x-hidden w-full" style={{ fontFamily: 'var(--font-manrope), Manrope, sans-serif' }}>
        <JsonLd data={buildSiteGraph(AIVORY_UK_URL)} />
        <HtmlLangSync />
        <ConsentedAnalytics />
        <AttributionTracker />
        <LanguageProvider initialLanguage="en">
          <CanaryLink />
          {children}
          <CookieConsentBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
