'use client';

import { useState } from 'react';
import ContactModal from '@/components/home/ContactModal';
import LandingCta from '@/components/home/landing/LandingCta';
import { GlassButton, GlassCard } from '@/components/liquid-glass';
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
        <GlassButton
          key={cta.label}
          type="button"
          material="tinted"
          onClick={() => setIsModalOpen(true)}
          className={
            ghost
              ? 'bg-white text-[#111214] ring-1 ring-black/[0.09] shadow-[0_6px_18px_-8px_rgba(15,23,42,0.14)]'
              : 'bg-[#0071e3] text-white'
          }
          data-cta-cursor
        >
          {cta.label}
        </GlassButton>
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
      <section
        className="bg-[#f5f6f7] text-[#0f1f26] py-20 md:py-28"
        style={{
          backgroundImage:
            'radial-gradient(58% 75% at 50% 50%, rgba(58, 99, 255, 0.08) 0%, rgba(245, 246, 247, 0) 72%)',
        }}
      >
        <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
          <GlassCard
            tint={0.8}
            blur={12}
            className={`${s.cta} relative rounded-[28px] p-8 md:p-12 ring-1 ring-white/85`}
            style={{ marginTop: 0 }}
          >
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
          </GlassCard>
        </div>
      </section>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
