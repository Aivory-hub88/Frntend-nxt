import type { Metadata } from "next";
import { CompanyPageTemplate } from "@/components/company/CompanyPageTemplate";
import { companyContentId } from "@/content/company/id";
import { buildLanguageAlternates } from "@/lib/localeAlternates";

export const metadata: Metadata = {
  title: "Perusahaan",
  description:
    "Aivory membantu tim yang ambisius memahami operasional kompleks, mengambil keputusan lebih jernih, dan membangun sistem AI yang tahan lama.",
  alternates: {
    canonical: "/id/company",
    languages: buildLanguageAlternates("company"),
  },
  openGraph: {
    type: "website",
    title: "Perusahaan — Aivory",
    description:
      "Aivory membantu tim yang ambisius memahami operasional kompleks, mengambil keputusan lebih jernih, dan membangun sistem AI yang tahan lama.",
    url: "/id/company",
    images: ["/hero-video-poster.jpg"],
  },
};

export default function CompanyPageIndonesian() {
  return <CompanyPageTemplate content={companyContentId} />;
}
