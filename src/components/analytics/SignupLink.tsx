'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { trackEvent } from '@/lib/analytics';

interface SignupLinkProps extends ComponentProps<typeof Link> {
  location: string;
}

/**
 * Client link wrapper for signup CTAs rendered inside Server Components.
 * Fires `signup_click` with `{ location }` without ever blocking navigation.
 */
export function SignupLink({ location, onClick, ...props }: SignupLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    trackEvent('signup_click', { location });
    onClick?.(e);
  };

  return <Link {...props} onClick={handleClick} />;
}
