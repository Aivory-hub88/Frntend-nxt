/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import CompassMockup from '@/components/home/landing/CompassMockup';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { CompassPricing } from '@/components/product/CompassPricing';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';

const TITLE = 'Aivory Compass | Business Reports From Your Own Data';
const DESCRIPTION =
  'Reports for any business without a data team, made from the databases, sheets and files you already have. Compass only reads your data. From $19 a month.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/product/compass' },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: '/product/compass',
    images: ['/hero-video-poster.jpg'],
  },
};

const POINTS = [
  {
    id: 'numbers',
    title: 'One Meaning per Number',
    body: 'Revenue and the other measures are defined once, so no report counts twice.',
  },
  {
    id: 'attention',
    title: 'What Needs Attention',
    body: 'A missed target, unpaid orders, or a city where sales dropped.',
  },
  {
    id: 'ask',
    title: 'Ask Compass',
    body: 'Ask a question and get an answer from your metrics, weekly digest, connected sheets and customers.',
  },
  {
    id: 'access',
    title: 'You Decide Who Sees What',
    body: 'Hide figures such as expenses from the people who should not see them.',
  },
];

export default function ProductCompassPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="07 · Aivory Compass"
          suiteLabel="Reports, Targets, Answers"
          compactTitle
          title="Know How Your Business Is Doing Without a Data Team"
          subtitle="Aivory Compass makes reports from the databases, sheets and files you already have. It is opened for each company by invitation."
          rightVisual={
            <img
              src="/app-icons/compass.svg?v=2"
              alt="Aivory Compass"
              width={180}
              height={180}
              className="h-32 w-32 object-contain md:h-40 md:w-40 lg:h-44 lg:w-44"
            />
          }
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="data"
          eyebrow="Your Own Data"
          title="Connect What You Already Use"
          description="Connect your sales database, an Aivory Sheet, or a CSV or Excel file. Compass only reads them and never changes your data."
          bullets={[
            'A Home page with revenue, progress against the target, and what needs attention',
            'A weekly digest and KPI overview',
          ]}
          visual={<CompassMockup />}
        />

        <section className="bg-[#f5f6f7]" style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}>
          <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-4 px-6 pb-16 md:grid-cols-2 md:px-12 md:pb-24 lg:grid-cols-4 lg:px-24">
            {POINTS.map((point) => (
              <div key={point.id} id={point.id} className="scroll-mt-36 rounded-[24px] bg-white p-7">
                <h2 className="text-[19px] font-semibold tracking-[-0.012em]">{point.title}</h2>
                <p className="mt-3 text-[15px] font-light leading-[1.65] text-[#0f1f26]/70">{point.body}</p>
              </div>
            ))}
          </div>
        </section>

        <CompassPricing />

        <ProductClosingCTA
          title="See your own numbers in Compass"
          subtitle="Tell us where your data is, and we will open Compass for your company."
          primaryCta={{ label: 'Choose a plan', href: '#compass-pricing' }}
          secondaryCta={{ label: 'Open Aivory Compass', href: 'https://compass.aivory.uk/' }}
        />
      </main>
      <Footer />
    </div>
  );
}
