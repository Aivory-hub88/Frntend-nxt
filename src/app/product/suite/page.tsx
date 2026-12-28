/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductCategoryNav } from '@/components/product/ProductCategoryNav';
import { CategoryFeatureBlock } from '@/components/product/CategoryFeatureBlock';
import { SuitePlans } from '@/components/product/SuitePlans';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import {
  CalendarMockup,
  DriveMockup,
  PaperMockup,
  PdfMockup,
  SheetMockup,
} from '@/components/product/SuiteMockups';

const TITLE = 'Aivory Suite | Sheet, Paper, Drive, Calendar, and PDF';
const DESCRIPTION =
  'Spreadsheets, documents, file storage, a calendar, and a PDF editor in one browser app. Open your Excel and Word files, keep working, and export them again.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/product/suite' },
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: '/product/suite',
    images: ['/hero-video-poster.jpg'],
  },
};

export default function ProductSuitePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="06 · Aivory Suite"
          suiteLabel="Sheet, Paper, Drive, Calendar, PDF"
          compactTitle
          title="Spreadsheets, Documents, and Files in One Place"
          subtitle="Aivory Suite runs in your browser. Open the Excel, Word, and PDF files you already have, finish the work, and export them again."
          rightVisual={
            <img
              src="/app-icons/suite.webp?v=3"
              alt="Aivory Suite"
              width={180}
              height={180}
              className="h-32 w-32 object-contain md:h-40 md:w-40 lg:h-44 lg:w-44"
            />
          }
        />

        <ProductCategoryNav />

        <CategoryFeatureBlock
          id="sheet"
          eyebrow="Aivory Sheet"
          title="Open Your Excel File and Keep Going"
          description="Track invoices, budgets, and stock with the formulas you already know. Import a spreadsheet, or paste a Google Sheets link."
          bullets={[
            'XLOOKUP, SUMIFS, INDEX, and dozens more formulas',
            'Charts, pivot tables, filters, and conditional formatting',
            'Import Excel, ODS, and CSV files, and export to Excel, CSV, or PDF',
          ]}
          visual={<SheetMockup />}
        />

        <CategoryFeatureBlock
          id="paper"
          eyebrow="Aivory Paper"
          title="Proposals and Procedures on Your Own Letterhead"
          description="Write a proposal, a procedure, or meeting notes. Set your letterhead, footer, and page layout once for the document, then export it for your client."
          bullets={[
            'Headings, tables, images, checklists, and a table of contents',
            'Comments, and saved versions you can go back to',
            'Import Word, PDF, and Markdown files, and export to Word or PDF',
          ]}
          reverse
          visual={<PaperMockup />}
        />

        <CategoryFeatureBlock
          id="drive"
          eyebrow="Aivory Drive"
          title="One Place for Every File Your Team Uses"
          description="Keep photos, videos, contracts, and client files next to the documents you write. Sort them into folders, look at them in your browser, and share them by email address."
          bullets={[
            'Any kind of file, up to 2 GB each',
            'Look at images, videos, and PDFs without downloading them',
            'Each file is encrypted with its own key, and the Bin keeps deleted files for 30 days',
            'Send large files by link with File Transfer, encrypted before they leave your browser',
          ]}
          visual={<DriveMockup />}
        />

        <CategoryFeatureBlock
          id="calendar"
          eyebrow="Aivory Calendar"
          title="Your Meetings and Bookings in One Week View"
          description="Plan the week next to the files you need for it. Bookings made through Aivory Calendar show up beside the events you add yourself."
          bullets={[
            'Events with guests, a location, and your choice of meeting app',
            'Bookings from cal.aivory.uk in the same view',
            'Start meeting notes in Paper straight from an event',
          ]}
          reverse
          visual={<CalendarMockup />}
        />

        <CategoryFeatureBlock
          id="pdf"
          eyebrow="PDF Editor"
          title="Edit and Sign a PDF Without Another App"
          description="Open a contract, fix a line, add your signature, and send it back. You can also turn a PDF into a Paper document and keep writing."
          bullets={[
            'Edit text, highlight, draw, add notes, and sign',
            'Merge, split, and rotate pages',
            'Protect a file with a password',
          ]}
          visual={<PdfMockup />}
        />

        <SuitePlans />

        <ProductClosingCTA
          title="Bring your next file to Aivory Suite"
          subtitle="Set up your team today, and start with a spreadsheet, a document, or a template."
          primaryCta={{ label: 'Choose a plan', href: '#plans' }}
          secondaryCta={{ label: 'Open Aivory Suite', href: 'https://suite.aivory.uk/' }}
        />
      </main>
      <Footer />
    </div>
  );
}
