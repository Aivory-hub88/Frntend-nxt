import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { ProductHubGrid } from '@/components/product/ProductHubGrid';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';

export const metadata: Metadata = {
  title: 'AI Operations Platform — Product Categories | Aivory',
  description:
    'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Tech Lab, and Aivory Institute.',
  alternates: {
    canonical: '/product',
  },
  openGraph: {
    type: 'website',
    title: 'AI Operations Platform — Product Categories | Aivory',
    description:
      'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Tech Lab, and Aivory Institute.',
    url: '/product',
    images: ['/hero-video-poster.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Operations Platform — Product Categories | Aivory',
    description:
      'Explore the Aivory suite by category: Strategy & Diagnostic, Workflow & Console, Cervo AI Agents, Aivory Workspace, Aivory Mail, Aivory Tech Lab, and Aivory Institute.',
    images: ['/hero-video-poster.jpg'],
  },
};

export default function ProductPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="Aivory Suite"
          suiteLabel="Product Categories"
          title="AI Operations & Automation Platform"
          subtitle="From diagnostic to deployment — explore each part of the Aivory platform by category."
        />

        <ProductCategoryNav />

        <ProductHubGrid />

        <ProductClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
