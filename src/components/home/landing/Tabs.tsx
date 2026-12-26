'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import s from './landing.module.css';

type Item = { id: string; tab: string; panel: ReactNode };

/**
 * One panel at a time. Every panel stays in the DOM (copy remains crawlable),
 * and a link to `#<panel id>` anywhere on the page opens that panel.
 * `gsap-card-container` keeps the global GSAP grid reveal away from hidden panels.
 *
 * Uses a GPU-composited Liquid Glass spring-swell pill (no main-thread DOM
 * snapshot stutter on heavy pages) that swells into clear refractive glass as
 * it travels and settles with an elastic droplet bounce.
 */
export default function Tabs({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(items[0].id);
  const [travelTick, setTravelTick] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const layoutId = useId();
  const ids = items.map((i) => i.id).join(' ');

  const selectTab = (next: string) => {
    if (next === active) return;
    setActive(next);
    setTravelTick((t) => t + 1);
  };

  useEffect(() => {
    const open = (hash: string) => {
      const id = hash.slice(1);
      if (!ids.split(' ').includes(id)) return;
      setActive(id);
      requestAnimationFrame(() => root.current?.scrollIntoView({ block: 'start' }));
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href*="#"]');
      if (link) open(new URL((link as HTMLAnchorElement).href).hash);
    };
    const onHash = () => open(window.location.hash);
    onHash();
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, [ids]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (items.findIndex((i) => i.id === active) + step + items.length) % items.length;
    selectTab(items[next].id);
    e.currentTarget.querySelectorAll('button')[next]?.focus();
  };

  return (
    <div ref={root} className={`${s.tabs} gsap-card-container`}>
      <div className="mb-7 flex justify-center">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="relative inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full bg-black/[0.055] p-1.5 backdrop-blur-xl shadow-[inset_0_1.5px_2px_rgba(15,23,42,0.07),0_1px_0_rgba(255,255,255,0.9)]"
        >
          {items.map((i) => {
            const isSelected = active === i.id;
            return (
              <button
                key={i.id}
                type="button"
                role="tab"
                id={`tab-${i.id}`}
                aria-controls={i.id}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(i.id)}
                className={`relative z-10 inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-2 text-[13px] font-semibold sm:px-4 sm:text-[14px] whitespace-nowrap select-none transition-transform duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] ${
                  isSelected ? 'text-[#111214]' : 'text-[#52525b] hover:text-[#111214]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={`liquid-tab-lens-${layoutId}`}
                    aria-hidden="true"
                    transition={{
                      layout: { type: 'spring', stiffness: 360, damping: 26, mass: 0.85 },
                    }}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full"
                  >
                    <motion.span
                      key={travelTick}
                      initial={travelTick > 0 ? { scaleX: 1.08, scaleY: 1.24, opacity: 0.72 } : false}
                      animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.8 }}
                      className="block h-full w-full rounded-full bg-gradient-to-b from-white/95 via-white/85 to-white/75 backdrop-blur-md backdrop-saturate-[200%] shadow-[0_8px_22px_-6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(148,163,184,0.28)]"
                    />
                  </motion.span>
                )}
                <span className={`relative z-10 transition-transform duration-200 ${isSelected ? 'scale-[1.02]' : ''}`}>
                  {i.tab}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {items.map((i) => (
        <div key={i.id} id={i.id} role="tabpanel" aria-labelledby={`tab-${i.id}`} hidden={active !== i.id}>
          {i.panel}
        </div>
      ))}
    </div>
  );
}
