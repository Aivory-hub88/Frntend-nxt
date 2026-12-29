import type { Metadata } from 'next';
import { Doto, Literata } from 'next/font/google';
import localFont from 'next/font/local';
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

// Aivory Sans (OFL, see fonts/aivory-sans/OFL.txt). No preload: with 20 files the
// browser should fetch only the weights a page actually uses.
const aivorySans = localFont({
  src: [
    { path: './fonts/aivory-sans/AivorySans-Thin.woff2', weight: '100', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-UltraLight.woff2', weight: '200', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-UltraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-Italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Semibold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-SemiboldItalic.woff2', weight: '600', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-BoldItalic.woff2', weight: '700', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-ExtraBoldItalic.woff2', weight: '800', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-Black.woff2', weight: '900', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-BlackItalic.woff2', weight: '900', style: 'italic' },
    { path: './fonts/aivory-sans/AivorySans-ExtraBlack.woff2', weight: '950', style: 'normal' },
    { path: './fonts/aivory-sans/AivorySans-ExtraBlackItalic.woff2', weight: '950', style: 'italic' },
  ],
  variable: '--font-aivory',
  display: 'swap',
  preload: false,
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
    <html lang="en" className={`${aivorySans.variable} ${doto.variable} ${literata.variable} antialiased scroll-smooth`}>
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
