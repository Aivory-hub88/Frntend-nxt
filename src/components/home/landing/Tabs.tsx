'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import s from './landing.module.css';

type Item = { id: string; tab: string; panel: ReactNode };

/**
 * One panel at a time. Every panel stays in the DOM (copy remains crawlable),
 * and a link to `#<panel id>` anywhere on the page opens that panel.
 * `gsap-card-container` keeps the global GSAP grid reveal away from hidden panels.
 */
export default function Tabs({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(items[0].id);
  const root = useRef<HTMLDivElement>(null);
  const ids = items.map((i) => i.id).join(' ');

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
    setActive(items[next].id);
    e.currentTarget.querySelectorAll('button')[next]?.focus();
  };

  return (
    <div ref={root} className={`${s.tabs} gsap-card-container`}>
      <div className={s.tabList} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((i) => (
          <button
            key={i.id}
            type="button"
            role="tab"
            id={`tab-${i.id}`}
            aria-controls={i.id}
            aria-selected={active === i.id}
            tabIndex={active === i.id ? 0 : -1}
            onClick={() => setActive(i.id)}
          >
            {i.tab}
          </button>
        ))}
      </div>
      {items.map((i) => (
        <div key={i.id} id={i.id} role="tabpanel" aria-labelledby={`tab-${i.id}`} hidden={active !== i.id}>
          {i.panel}
        </div>
      ))}
    </div>
  );
}
