import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SampleViewer from '@/components/samples/SampleViewer';
import { SAMPLE_REPORTS, getSampleReport } from '@/lib/sampleReports';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SAMPLE_REPORTS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const report = getSampleReport(slug);
  if (!report) return {};
  const title = `Sample Business Operation Assessment Report: ${report.company} (${report.sector})`;
  const description = `A sample Business Operation Assessment Report for a ${report.sector.toLowerCase()} company. Illustrative data.`;
  return {
    title,
    description,
    alternates: { canonical: `/samples/${report.slug}` },
    openGraph: { type: 'article', title: `${title} | Aivory`, description, url: `/samples/${report.slug}`, images: ['/hero-video-poster.jpg'] },
  };
}

export default async function SampleReportPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const report = getSampleReport(slug);
  if (!report) notFound();
  return <SampleViewer report={report} />;
}
