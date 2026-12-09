'use client';

import Link from 'next/link';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { GlitchFloraScene } from '@/components/ui/GlitchFloraScene';
import { trackEvent } from '@/lib/analytics';
import { OPEN_PREFERENCES_EVENT } from '@/lib/consent';

const platformLinks = [
  { label: 'Documentation', href: '/product' },
  { label: 'Why Aivory', href: '/why-aivory' },
  { label: 'Security', href: '/enterprise#governance' },
  { label: 'Impact Studies', href: '/#sample-report' },
  { label: 'Enterprise', href: '/enterprise' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Free Diagnostic', href: '/free-diagnostic' },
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
  { label: 'Terms', href: '/terms' },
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
            {/* Brand signature lockup — the sole place "Unified" appears on the page (2 occurrences max) */}
            <div className="mb-14 pb-10 border-b border-white/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <img
                  src="/aivory-wordmark.svg"
                  alt="Aivory"
                  width={205}
                  height={30}
                  className="h-[22px] w-auto opacity-95 mb-3"
                />
                <p className="text-white/90 text-base md:text-lg font-light tracking-tight">
                  Unified Intelligence. Unified Operations.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/nvidia-inception"
                  className="flex shrink-0 items-center transition-opacity hover:opacity-75"
                  aria-label="Aivory AI is a member of the NVIDIA Inception Program"
                  title="NVIDIA Inception Program"
                >
                  <img
                    src="/images/nvidia-inception/nvidia-inception-program-badge-rgb-for-screen-negative.svg"
                    alt="NVIDIA Inception Program"
                    className="h-[34px] md:h-[38px] w-auto shrink-0"
                  />
                </Link>
                <a
                  href="https://www.producthunt.com/products/aivory-ai?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-aivory-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center transition-opacity hover:opacity-75"
                  aria-label="Aivory AI on Product Hunt"
                >
                  <img
                    src="/images/badges/producthunt-dark.svg"
                    alt="Aivory AI on Product Hunt"
                    width={250}
                    height={54}
                    loading="lazy"
                    className="h-[34px] md:h-[36px] w-auto shrink-0"
                  />
                </a>
                <a
                  href="https://www.saashub.com/aivory?utm_source=badge&utm_campaign=badge&utm_content=aivory&badge_variant=color&badge_kind=approved"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex shrink-0 items-center transition-opacity hover:opacity-75"
                  aria-label="Aivory on SaaSHub"
                >
                  <img
                    src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                    alt="Approved on SaaSHub"
                    loading="lazy"
                    className="h-[34px] md:h-[36px] w-auto shrink-0"
                  />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-16 md:mb-24">
              <div className="col-span-1">
                <p className="text-white/60 text-xs uppercase tracking-[0.12em] font-medium mb-4">Platform</p>
                <ul className="space-y-3 text-sm">
                  {platformLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={
                          link.href === '/free-diagnostic'
                            ? () => trackEvent('signup_click', { location: 'footer' })
                            : undefined
                        }
                        className="text-white/90 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      href="https://n8n.io/integrations/aivory/"
                      target="_blank"
                      rel="noopener"
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      n8n Integration
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-1">
                <p className="text-white/60 text-xs uppercase tracking-[0.12em] font-medium mb-4">Company</p>
                <ul className="space-y-3 text-sm">
                  {companyLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-1">
                <p className="text-white/60 text-xs uppercase tracking-[0.12em] font-medium mb-4">Legal</p>
                <ul className="space-y-3 text-sm">
                  {legalLinks.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))}
                      className="text-white/90 hover:text-white transition-colors"
                    >
                      Cookie Preferences
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-1">
                <p className="text-white/60 text-xs uppercase tracking-[0.12em] font-medium mb-4">Get in touch</p>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a href="mailto:hello@aivory.uk" className="text-white/90 hover:text-white transition-colors">
                      hello@aivory.uk
                    </a>
                  </li>
                  <li>
                    <Link href="/contact" className="text-white/90 hover:text-white transition-colors">
                      Contact sales
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-white/80">
              <span>&copy; 2026 Aivory. All rights reserved.</span>
              <div className="flex flex-wrap items-center gap-5">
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
            </div>

            {/* Scraper honeypot — strictly hidden from view, tab order, and assistive tech, and disallowed in robots.txt */}
            <a
              href="/api/internal/trap"
              tabIndex={-1}
              aria-hidden="true"
              rel="nofollow"
              style={{ display: 'none', visibility: 'hidden', position: 'absolute', left: '-9999px' }}
            >
              System Configuration
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
