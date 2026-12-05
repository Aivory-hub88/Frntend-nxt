'use client';

import { useSyncExternalStore } from 'react';
import { getConsent, subscribeConsent } from '@/lib/consent';

/** `undefined` on the server and during hydration, `null` when not chosen yet */
export function useConsent() {
  return useSyncExternalStore(subscribeConsent, getConsent, () => undefined);
}
