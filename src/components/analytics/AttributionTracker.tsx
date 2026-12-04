'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { captureAttribution } from '@/lib/attribution';

/**
 * Mounted once in app/layout.tsx to capture first-party attribution (`av_attr`)
 * on initial load and subsequent client-side navigations.
 */
export default function AttributionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  return null;
}
