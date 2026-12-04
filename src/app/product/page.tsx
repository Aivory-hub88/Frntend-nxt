import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { ProductHubGrid } from '@/components/product/ProductHubGrid';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'AI Operations Platform — Product Categories | Aivory',
  description:
    'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, and Aivory Tech Lab.',
  alternates: {
    canonical: '/product',
  },
  openGraph: {
    type: 'website',
    title: 'AI Operations Platform — Product Categories | Aivory',
    description:
      'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, and Aivory Tech Lab.',
    url: '/product',
    images: ['/hero-video-poster.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Operations Platform — Product Categories | Aivory',
    description:
      'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, and Aivory Tech Lab.',
    images: ['/hero-video-poster.jpg'],
  },
};

export default function ProductPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="Aivory Suite / Architecture to Production"
          suiteLabel="Product Categories"
          title="AI Operations & Automation Platform"
          subtitle="From diagnostic to deployment — explore each part of the Aivory platform by category."
        />

        <ProductCategoryNav />

        <ProductHubGrid />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
