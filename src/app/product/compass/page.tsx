/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { CompassPricing } from '@/components/product/CompassPricing';
import { CompassShowcase } from '@/components/product/CompassShowcase';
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

// What the product connects to and how. Keep to what AVRY-compass does today: files are CSV only,
// and the database has to be reachable from the internet with a read-only account.
const SOURCES = [
  {
    name: 'Your sales database',
    icon: '/app-icons/database.svg',
    what: 'Any business that records its sales in PostgreSQL, MySQL or MariaDB: a point of sale, an ordering or invoicing system, or an online shop such as WooCommerce.',
    reads: 'Orders or transactions, their lines, customers and payments',
  },
  {
    name: 'Aivory Sheet',
    icon: '/app-icons/sheet.svg',
    wordmark: { src: '/wordmarks/sheet.svg', width: 382.41 },
    what: 'You make a key in the sheet that opens that one sheet for reading.',
    reads: 'Contacts, expenses and targets',
  },
  {
    name: 'CSV file',
    icon: '/app-icons/files/spreadsheet.svg',
    what: 'Upload it in Compass. Keeping your numbers in Excel? Save the sheet as CSV.',
    reads: 'Contacts, expenses or targets',
  },
  {
    name: 'Aivory CRM',
    icon: '/app-icons/crm.svg',
    wordmark: { src: '/wordmarks/crm.svg', width: 354.47 },
    what: 'Linked for you by our team when your company is set up.',
    reads: 'Customer contacts',
  },
];

const STEPS = [
  {
    title: 'Connect',
    body: 'Enter the database address and a user that may only read. The line is encrypted and the certificate is checked.',
  },
  {
    title: 'Match',
    body: 'Compass reads the table names and suggests which one holds your orders or transactions, customers and payments. You correct it and choose which statuses do not count.',
  },
  {
    title: 'Read',
    body: 'It takes a copy to report from, encrypted with a key for your company. Nothing is written back to your database.',
  },
  {
    title: 'Report',
    body: 'Home shows the last 7 days against the 7 before, this month against your target, and what needs attention. Refresh to bring in new figures.',
  },
];

// What sets Compass apart. No other product is named, and each line is something the code does.
const DIFFERENCES = [
  {
    id: 'ready',
    title: 'Ready Without Building a Model',
    body: 'Ten business measures are already defined, and Compass suggests which of your tables holds what. There is no formula language to learn first.',
  },
  {
    id: 'attention',
    title: 'It Tells You What Needs Attention',
    body: 'Last month\u2019s missed target, orders still unpaid after 14 days, and the city where sales fell the most are on your Home page. You build no dashboard for it.',
  },
  {
    id: 'customers',
    title: 'One Customer, Counted Once',
    body: 'The same person in two places is joined only on a certain match: the same email, or the same phone number with no conflicting email. Anything less waits for you to decide.',
  },
];

const POINTS = [
  {
    id: 'numbers',
    title: 'One Meaning per Number',
    body: 'Revenue and the other measures are defined once, so no report counts twice.',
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

        <section
          id="data"
          className="scroll-mt-36 bg-[#f5f6f7]"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-12 md:py-20 lg:px-24">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/65">Your own data</p>
            <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.025em] md:text-[40px]">
              What Compass Connects To
            </h2>
            <p className="mt-4 max-w-[62ch] text-[16px] font-light leading-[1.7] text-[#0f1f26]/70">
              Start with any one of these. Compass only reads them and never changes what is in them.
            </p>
            <ul className="mt-10 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
              {SOURCES.map((source) => (
                <li key={source.name} className="flex flex-col rounded-[24px] bg-white p-7">
                  <img src={source.icon} alt="" width={56} height={56} className="h-14 w-14 object-contain" />
                  <h3 className="mt-5 flex min-h-[28px] items-center text-[19px] font-semibold tracking-[-0.012em]">
                    {source.wordmark ? (
                      // Drawn at the letter height the other product names use.
                      <img src={source.wordmark.src} alt={source.name} style={{ width: source.wordmark.width * 0.56 }} />
                    ) : (
                      source.name
                    )}
                  </h3>
                  <p className="mt-3 text-[15px] font-light leading-[1.65] text-[#0f1f26]/70">{source.what}</p>
                  <div className="mt-auto pt-6">
                    <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0f1f26]/50">Compass reads</p>
                    <p className="mt-1.5 text-[15px] font-medium">{source.reads}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="why"
          className="scroll-mt-36 bg-[#f5f6f7]"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-12 md:py-20 lg:px-24">
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/65">Why Compass</p>
            <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.025em] md:text-[40px]">
              Useful on the First Day
            </h2>
            <ul className="mt-10 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-3">
              {DIFFERENCES.map((item) => (
                <li key={item.id} id={item.id} className="scroll-mt-36 rounded-[24px] bg-[#0f1f26] p-8 text-white">
                  <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.015em]">{item.title}</h3>
                  <p className="mt-4 text-[15px] font-light leading-[1.7] text-white/75">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CategoryFeatureBlock
          id="how"
          eyebrow="How It Works"
          title="From Your Database to a Report"
          description="Four steps, and you stay in charge of what each number means."
          bullets={STEPS.map((step, i) => `${i + 1}. ${step.title}. ${step.body}`)}
          visual={<CompassShowcase />}
        />

        <section className="bg-[#f5f6f7]" style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}>
          <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-4 px-6 pb-16 md:grid-cols-3 md:px-12 md:pb-24 lg:px-24">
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
