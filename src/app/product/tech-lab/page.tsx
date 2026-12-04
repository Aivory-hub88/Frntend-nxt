import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { TechLabSection } from '@/components/product/TechLabSection';
import { CTAFooter } from '@/components/product/CTAFooter';
import { DarkSectionSpotlight } from '@/components/ui/DarkSectionSpotlight';

export const metadata: Metadata = {
  title: 'Aivory Tech Lab — Custom AI Engineering & Advisory | Aivory',
  description:
    'Engineering Studio, AI Strategy Consultation, Custom AI Development, Corporate Training, and Enterprise Advisory built alongside your team.',
  alternates: { canonical: '/product/tech-lab' },
};

export default function ProductTechLabPage() {
  return (
    <DarkSectionSpotlight className="relative bg-black min-h-screen flex flex-col">
      <main className="flex-1 flex flex-col relative z-10 w-full h-full">
        <Navbar />

        <HeroSection
          eyebrow="06 · Aivory Tech Lab"
          suiteLabel="Services & Advisory"
          title="Built With You. Not Just For You."
          subtitle="For work that requires more than a platform — strategy, custom AI engineering, corporate training, and enterprise advisory in close collaboration with your team."
        />

        <ProductCategoryNav />

        <TechLabSection />

        <CTAFooter
          title="Work directly with Aivory™"
          primaryCta={{ label: 'Talk to Us', href: '#contact' }}
          secondaryCta={{ label: 'Back to All Products', href: '/product' }}
        />

        <Footer />
      </main>
    </DarkSectionSpotlight>
  );
}
