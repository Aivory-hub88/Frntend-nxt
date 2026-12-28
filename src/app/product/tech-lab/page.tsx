import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { ProductTechLabGrid } from '@/components/product/ProductTechLabGrid';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';

export const metadata: Metadata = {
  title: 'Aivory Tech Lab — Custom AI Engineering & Advisory',
  description:
    'Engineering Studio, AI Strategy Consultation, Custom AI Development, Corporate Training, and Enterprise Advisory built alongside your team.',
  alternates: { canonical: '/product/tech-lab' },
};

export default function ProductTechLabPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          wordmark={{ src: '/wordmarks/tech-lab.svg', alt: 'Aivory Tech Lab', width: 257, height: 18 }}
          title="Built With You. Not Just For You."
          subtitle="For work that requires more than a platform — strategy, custom AI engineering, corporate training, and enterprise advisory in close collaboration with your team."
        />

        <ProductCategoryNav />

        <ProductTechLabGrid />

        <ProductClosingCTA
          title="Work directly with Aivory Tech Lab."
          subtitle="Tell us what you are building and our engineering and advisory team will map out the fastest path to production."
          primaryCta={{ label: 'Talk to us', href: '#contact' }}
          secondaryCta={{ label: 'Back to all products', href: '/product' }}
        />
      </main>
      <Footer />
    </div>
  );
}
