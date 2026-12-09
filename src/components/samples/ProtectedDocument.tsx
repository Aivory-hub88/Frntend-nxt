'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import s from './samples.module.css';

/**
 * Wraps a sample report in light deterrents: no context menu, no copy/select/
 * drag, no save/print shortcuts, blank print output, and the document is
 * covered while the tab is hidden.
 *
 * These are speed bumps, not security. The data is fictional and the locked
 * pages carry no real copy; the real protection is that content which is not
 * in the page cannot be copied out of it.
 */
export default function ProtectedDocument({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const stop = (e: Event) => e.preventDefault();
    const blocked = ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'] as const;
    blocked.forEach((t) => root.addEventListener(t, stop));

    const onKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && ['s', 'p', 'u', 'c', 'x', 'a'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        void navigator.clipboard?.writeText('').catch(() => {});
        setAway(true);
        window.setTimeout(() => setAway(document.visibilityState === 'hidden'), 1500);
      }
    };

    // Only the tab being hidden counts. Window blur is deliberately ignored:
    // it fires whenever someone reads next to another window.
    const onVisibility = () => setAway(document.visibilityState === 'hidden');

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('visibilitychange', onVisibility);
    // Re-sync on focus / bfcache restore: a missed 'visible' event must not leave the document covered.
    window.addEventListener('focus', onVisibility);
    window.addEventListener('pageshow', onVisibility);
    onVisibility();

    return () => {
      blocked.forEach((t) => root.removeEventListener(t, stop));
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onVisibility);
      window.removeEventListener('pageshow', onVisibility);
    };
  }, []);

  return (
    <div ref={ref} className={s.root} data-away={away ? 'true' : 'false'}>
      {children}
      <div className={s.away} role="status">
        Sample hidden while this tab is in the background. Return to this tab to keep reading.
      </div>
    </div>
  );
}
