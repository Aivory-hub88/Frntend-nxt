import type { Metadata } from "next";
import FreeSignupClient from "./FreeSignupClient";
import ReadinessExplainer from "./ReadinessExplainer";

const TITLE = "Free AI Readiness Analysis";
const DESCRIPTION =
  "A free AI readiness analysis (assessment) in about 3 minutes: 15 questions, a score, your maturity band and what holds you back. No card needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/free-diagnostic",
  },
  openGraph: {
    type: "website",
    title: `${TITLE} | Aivory`,
    description: DESCRIPTION,
    url: "/free-diagnostic",
    images: ["/hero-video-poster.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Aivory`,
    description: DESCRIPTION,
    images: ["/hero-video-poster.jpg"],
  },
};

export default function FreeDiagnosticPage() {
  return (
    <>
      <FreeSignupClient />
      <ReadinessExplainer />
    </>
  );
}
