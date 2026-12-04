'use client';

import { useState } from 'react';
import ContactModal from '@/components/home/ContactModal';
import LandingCta from '@/components/home/landing/LandingCta';
import s from '@/components/home/landing/landing.module.css';

interface ProductClosingCTAProps {
  title?: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function ProductClosingCTA({
  title = 'See where AI fits in your operations.',
  subtitle = 'Start with a diagnostic, or talk to us about a deployment.',
  primaryCta = { label: 'Check my business', href: '/free-diagnostic' },
  secondaryCta = { label: 'Book a demo', href: 'https://book.aivory.uk/book/aivory-call' },
}: ProductClosingCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderBtn = (cta: { label: string; href: string }, ghost: boolean) => {
    if (cta.href === '#contact') {
      return (
        <button
          key={cta.label}
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`${s.btn} ${ghost ? s.ghost : ''} border-none cursor-pointer`}
          data-cta-cursor
        >
          <span className={s.btnFill} aria-hidden="true" />
          <span className={s.btnRoll}>
            <span>{cta.label}</span>
            <span aria-hidden="true">{cta.label}</span>
          </span>
        </button>
      );
    }

    const external = cta.href.startsWith('http');
    return (
      <LandingCta
        key={cta.label}
        href={cta.href}
        ghost={ghost}
        external={external}
        signupLocation={cta.href === '/free-diagnostic' ? 'product_closing_cta' : undefined}
      >
        {cta.label}
      </LandingCta>
    );
  };

  return (
    <>
      <section className="bg-[#f5f6f7] text-[#0f1f26] py-20 md:py-28">
        <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
          <div className={s.cta} style={{ marginTop: 0 }}>
            <div>
              <h2 className={s.h2} style={{ maxWidth: '22ch' }}>
                {title}
              </h2>
              <p className={s.lede} style={{ marginTop: '12px' }}>
                {subtitle}
              </p>
            </div>
            <div className={s.row}>
              {renderBtn(primaryCta, false)}
              {secondaryCta && renderBtn(secondaryCta, true)}
            </div>
          </div>
        </div>
      </section>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
