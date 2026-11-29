'use client';

import Link from 'next/link';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GlitchFloraScene } from '@/components/ui/GlitchFloraScene';

const productLinks = [
  { label: 'Deep Analysis', href: '/product' },
  { label: 'AI Blueprint', href: '/product' },
  { label: 'AI Roadmap', href: '/product' },
  { label: 'Workflow Builder', href: '/product' },
  { label: 'AI Agents', href: '/product' },
  { label: 'Template Library', href: '/product' },
  { label: 'Bastion', href: '/bastion' },
];

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Company', href: '/company' },
  { label: 'Blog', href: '/blog' },
  { label: 'Glossary', href: '/glossary' },
  { label: 'Careers', href: '/careers' },
  { label: 'Investor Relations', href: '/investor-relations' },
  { label: 'Contact', href: '/contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];

interface FooterProps {
  landingAmbient?: boolean;
}

export default function Footer({ landingAmbient = false }: FooterProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <footer data-landing-ambient={landingAmbient || undefined} className="relative w-full font-sans">
      <div
        className="relative w-full overflow-hidden pt-24 pb-12 text-white"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #2f4a58 0%, #526f7a 38%, #9e5236 74%, #7d311a 100%)',
        }}
      >
      <GlitchFloraScene
        imageSrc="/landing/flora/footer-dusk-clean.webp?v=20261128"
        asciiOpacity={0.36}
        className="absolute inset-0 z-0 h-full w-full"
      />
      <div
        ref={ref}
        className={`relative z-10 animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 md:gap-8 mb-16 md:mb-32">
            <div className="col-span-1">
              <p className="text-gray-300 text-sm font-normal mb-4">Product</p>
              <ul className="space-y-3 text-sm">
                {productLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-white/90 hover:text-[#c9c9c9] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

              <div className="col-span-1">
                <p className="text-gray-300 text-sm font-normal mb-4">Company</p>
                <ul className="space-y-3 text-sm">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-white/90 hover:text-[#c9c9c9] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1">
                <p className="text-gray-300 text-sm font-normal mb-4">Legal</p>
                <ul className="space-y-3 text-sm">
                  {legalLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-white/90 hover:text-[#c9c9c9] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1">
                <p className="text-gray-300 text-sm font-normal mb-4">Get in touch</p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a href="mailto:hello@aivory.uk" className="text-white/90 hover:text-[#c9c9c9] transition-colors">
                      hello@aivory.uk
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 md:col-span-1 flex items-start mt-8 md:mt-0">
                <div className="flex flex-row items-center gap-4">
                  <img
                    src="/aivory-wordmark.svg"
                    alt="Aivory Logo"
                    className="h-[20px] md:h-[26px] w-auto shrink-0 opacity-90"
                  />
                  <Link
                    href="/nvidia-inception"
                    className="flex shrink-0 items-center transition-opacity hover:opacity-70"
                    aria-label="Aivory AI is a member of the NVIDIA Inception Program (2026 cohort)"
                    title="NVIDIA Inception Program — 2026 cohort"
                  >
                    <img
                      src="/images/nvidia-inception/nvidia-inception-program-badge-rgb-for-screen-negative.svg"
                      alt="NVIDIA Inception Program — Aivory AI is a member (2026 cohort)"
                      className="h-[34px] md:h-[40px] w-auto shrink-0"
                    />
                  </Link>
                </div>
              </div>
            </div>

            <div className="pb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 text-sm text-white/80">
              <span>&copy; 2026 Aivory. All rights reserved.</span>
              <a
                href="https://www.producthunt.com/products/aivory-ai?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-aivory-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center transition-opacity hover:opacity-70"
                aria-label="Aivory AI on Product Hunt"
                title="Aivory AI — Make AI Make Sense® on Product Hunt"
              >
                <img
                  src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1224888&theme=dark&t=1786964875314"
                  alt="Aivory AI — Make AI Make Sense® | Product Hunt"
                  width={250}
                  height={54}
                  loading="lazy"
                  className="h-[34px] md:h-[38px] w-auto shrink-0"
                />
              </a>
              <a
                href="https://www.saashub.com/aivory?utm_source=badge&utm_campaign=badge&utm_content=aivory&badge_variant=color&badge_kind=approved"
                target="_blank"
                rel="noopener"
                className="flex shrink-0 items-center transition-opacity hover:opacity-70"
                aria-label="Aivory on SaaSHub"
                title="Approved on SaaSHub"
              >
                <img
                  src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                  alt="Aivory badge"
                  loading="lazy"
                  className="h-[34px] md:h-[38px] w-auto shrink-0"
                />
              </a>
              <a
                href="https://www.instagram.com/its.aivory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors text-sm"
                aria-label="Follow Aivory AI on Instagram"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@itsAivory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors text-sm"
                aria-label="Watch Aivory AI on YouTube"
              >
                YouTube
              </a>
              <a
                href="https://www.threads.com/@its.aivory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors text-sm"
                aria-label="Follow Aivory AI on Threads"
              >
                Threads
              </a>
              <a
                href="https://x.com/aivoryai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors text-sm"
                aria-label="Follow Aivory AI on X"
              >
                X
              </a>
              <a
                href="https://www.linkedin.com/company/aivoryai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors text-sm"
                aria-label="Connect with Aivory AI on LinkedIn"
              >
                LinkedIn
              </a>
            </div>

            <a
              href="/api/internal/trap"
              style={{ display: 'none', visibility: 'hidden', position: 'absolute', left: '-9999px' }}
              aria-hidden="true"
              rel="nofollow"
            >
              System Configuration
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
