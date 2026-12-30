import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { ProductHubGrid } from '@/components/product/ProductHubGrid';
import { CompassPricing } from '@/components/product/CompassPricing';
import { SuiteTeamPricing } from '@/components/product/SuiteTeamPricing';
import PromoVideoSection from '@/components/home/landing/PromoVideoSection';
import landing from '@/components/home/landing/landing.module.css';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';

export const metadata: Metadata = {
  title: 'Business Platform with Agentic AI | Products',
  description:
    'Explore the Aivory platform: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Suite, Aivory Compass, Tech Lab, and Institute.',
  alternates: {
    canonical: '/product',
  },
  openGraph: {
    type: 'website',
    title: 'Business Platform with Agentic AI | Products | Aivory',
    description:
      'Explore the Aivory platform: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Suite, Aivory Compass, Tech Lab, and Institute.',
    url: '/product',
    images: ['/hero-video-poster.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Platform with Agentic AI | Products | Aivory',
    description:
      'Explore the Aivory platform: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Suite, Aivory Compass, Tech Lab, and Institute.',
    images: ['/hero-video-poster.jpg'],
  },
};

export default function ProductPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="Aivory Platform"
          suiteLabel="Product Categories"
          title="The business platform with agentic AI built in"
          subtitle="Email, documents, CRM, workflows and AI agents. Explore each part of Aivory by category."
        />

        <ProductCategoryNav />

        <ProductHubGrid />

        <SuiteTeamPricing />

        <CompassPricing beforeFilm />

        {/* The landing page links to #product-film. */}
        <div className={landing.landing}>
          <PromoVideoSection />
        </div>

        <ProductClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
