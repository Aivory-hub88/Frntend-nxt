import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { ProductInstitute } from '@/components/product/ProductInstitute';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';

const title = 'Aivory Institute — Corporate AI Training';
const description =
  'Role-based AI training for company teams: marketing, sales, HR, finance, operations, and security. Three levels, hands-on work, and a certificate of completion.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/product/institute' },
  openGraph: { type: 'website', title, description, url: '/product/institute', images: ['/hero-video-poster.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/hero-video-poster.jpg'] },
};

export default function ProductInstitutePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          wordmark={{ src: '/wordmarks/institute.svg', alt: 'Aivory Institute', width: 249, height: 18 }}
          title="Make AI Make Sense"
          subtitle="Hands-on AI training built around what each team actually does. One class, one team, one use case"
        />

        <ProductCategoryNav />

        <ProductInstitute />

        <ProductClosingCTA
          title="Start with one task your team does every week"
          subtitle="Tell us who is joining and what they work on. We will prepare the assessment and the proposal"
          primaryCta={{ label: 'Request a proposal', href: '#contact' }}
          secondaryCta={{ label: 'Book a demo', href: 'https://book.aivory.uk/book/aivory-call' }}
        />
      </main>
      <Footer />
    </div>
  );
}
