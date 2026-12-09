import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import AeGlyph from '@/components/home/landing/AeGlyph';
import { HeroSection } from '@/components/product/HeroSection';
import { SAMPLE_REPORTS, compositeScore, maturityBand } from '@/lib/sampleReports';
import s from '@/components/samples/samples.module.css';

const DESCRIPTION =
  'Open a use case example of the Business Operation Assessment Report for a logistics, finance or mining company. No sign-up.';

export const metadata: Metadata = {
  title: 'Use Case Examples: Business Operation Assessment Reports',
  description: DESCRIPTION,
  alternates: { canonical: '/samples' },
  openGraph: {
    type: 'website',
    title: 'Use Case Examples: Business Operation Assessment Reports | Aivory',
    description: DESCRIPTION,
    url: '/samples',
    images: ['/hero-video-poster.jpg'],
  },
};

export default function SamplesIndexPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection
          eyebrow="Use case examples"
          suiteLabel="Business Operation Assessment Report"
          title="See the report before you run it."
          subtitle="Three use cases from three industries. Open one to see how the diagnostic scores operational health, finds the constraint and picks the first opportunity."
        />
        <section className="w-full max-w-[1080px] mx-auto px-6 pb-24">
          <div className={s.idxGrid}>
            {SAMPLE_REPORTS.map((r) => (
              <Link key={r.slug} href={`/samples/${r.slug}`} className={s.idxCard}>
                <AeGlyph name={r.glyph} className={s.sectorIcon} />
                <span className={s.idxSector}>{r.sector}</span>
                <span className={s.idxScore}>{compositeScore(r)}</span>
                <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6e6e73' }}>{maturityBand(compositeScore(r)).name}</span>
                <b style={{ fontSize: 17, fontWeight: 600 }}>{r.company}</b>
                <span style={{ fontSize: 14, lineHeight: 1.55, color: '#4b565b' }}>{r.tagline}</span>
                <span className={s.idxOpen}>Open sample &rarr;</span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 20, fontSize: 12.5, color: '#6e6e73' }}>
            Use case examples. Company names are placeholders.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
