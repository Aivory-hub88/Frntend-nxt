'use client';

import { useEffect, useState } from 'react';
import c from './operatingCycle.module.css';

/** Sticky jump links for the stacked steps; marks the step currently in view. */
export default function StepNav({ steps }: { steps: { id: string; name: string }[] }) {
  const [active, setActive] = useState(steps[0].id);
  const ids = steps.map((step) => step.id).join(' ');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      const passed = ids.split(' ').filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < line;
      });
      setActive(passed.at(-1) ?? ids.split(' ')[0]);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ids]);

  return (
    <nav aria-label="The four steps" className={c.nav}>
      {steps.map((step) => (
        <a key={step.id} href={`#${step.id}`} aria-current={active === step.id ? 'step' : undefined}>
          {step.name}
        </a>
      ))}
    </nav>
  );
}
