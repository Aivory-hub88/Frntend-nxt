'use client';

import { GlassButton } from '@/components/liquid-glass';
import { trackEvent } from '@/lib/analytics';

/** Landing CTA backed by bilalgursen/liquid-glass WebGL2 (`GlassButton asChild`). */
export default function LandingCta({
  href,
  ghost = false,
  external = false,
  signupLocation,
  children,
}: {
  href: string;
  ghost?: boolean;
  external?: boolean;
  signupLocation?: string;
  children: string;
}) {
  return (
    <GlassButton
      asChild
      material="tinted"
      className={
        ghost
          ? 'bg-white text-[#111214] ring-1 ring-black/[0.09] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)]'
          : 'bg-[#0071e3] text-white'
      }
    >
      <a
        href={href}
        data-cta-cursor
        onClick={
          signupLocation
            ? () => trackEvent('signup_click', { location: signupLocation })
            : undefined
        }
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    </GlassButton>
  );
}
