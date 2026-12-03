import type { Metadata } from "next";
import { AboutPageTemplate } from "@/components/about/AboutPageTemplate";
import { aboutContentId } from "@/content/about/id";
import { buildLanguageAlternates } from "@/lib/localeAlternates";

export const metadata: Metadata = {
  title: "Tentang Aivory & Irfan Reichmann",
  description:
    "Pelajari tentang Aivory, pendiri Irfan Reichmann, dan pendekatan berbasis operasional di balik transformasi AI perusahaan yang terkelola.",
  alternates: {
    canonical: "/id/about",
    languages: buildLanguageAlternates("about"),
  },
  openGraph: {
    title: "Tentang Aivory & Pendiri Irfan Reichmann",
    description:
      "Adopsi AI yang praktis dimulai dari kejelasan operasional, sistem yang terkelola, dan pemahaman jujur tentang cara kerja organisasi.",
    url: "/id/about",
  },
};

export default function AboutPageIndonesian() {
  return <AboutPageTemplate content={aboutContentId} />;
}
