import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { CtaCursor } from '@/components/ui/CtaCursor';
import PricingClientWrapper from './PricingClientWrapper';
import {
  JsonLd,
  buildPricingPageGraph,
  createBreadcrumbList,
  AIVORY_UK_URL,
  absoluteUrl,
  DEFAULT_OG_IMAGE,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple, transparent pricing for Aivory AI operations: one-time Business Operations Assessments, Transformation Blueprints, and monthly platform plans.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    type: 'website',
    title: 'Pricing | Aivory',
    description: 'Simple, transparent pricing for AI infrastructure and business transformation.',
    url: '/pricing',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing | Aivory',
    description: 'Simple, transparent pricing for AI infrastructure and business transformation.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={buildPricingPageGraph(AIVORY_UK_URL)} />
      <JsonLd
        data={createBreadcrumbList([
          { name: 'Home', item: absoluteUrl('/') },
          { name: 'Pricing', item: absoluteUrl('/pricing') },
        ])}
      />
      <div className="flex min-h-screen flex-col bg-[#f5f7f8] font-manrope">
        <Navbar />
        <CtaCursor />
        <main className="flex-1 pt-16">
          <PricingClientWrapper headingAs="h1" />
        </main>

        <Footer />
      </div>
    </>
  );
}
