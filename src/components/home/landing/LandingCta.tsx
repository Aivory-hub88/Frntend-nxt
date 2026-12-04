'use client';

import { trackEvent } from '@/lib/analytics';
import s from './landing.module.css';

/** The landing's link button: fill slide-up plus a rolling label (motion in landing.module.css).
 *  The ↗ badge comes from <CtaCursor /> mounted once on the page. `children` must be
 *  text, because the label is rendered twice for the roll. */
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
    <a
      className={`${s.btn} ${ghost ? s.ghost : ''}`}
      href={href}
      data-cta-cursor
      onClick={
        signupLocation
          ? () => trackEvent('signup_click', { location: signupLocation })
          : undefined
      }
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className={s.btnFill} aria-hidden="true" />
      <span className={s.btnRoll}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  );
}
