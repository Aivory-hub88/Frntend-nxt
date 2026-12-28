"use client";

import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface HeroSectionProps {
  title: ReactNode;
  subtitle: string;
  eyebrow?: string;
  /** A drawn product wordmark shown in place of the eyebrow line. */
  wordmark?: { src: string; alt: string; width: number; height: number };
  suiteLabel?: string;
  rightVisual?: ReactNode;
  compactTitle?: boolean;
}

export function HeroSection({
  title,
  subtitle,
  eyebrow = "Aivory Suite",
  wordmark,
  suiteLabel,
  rightVisual,
  compactTitle = false,
}: HeroSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className={`animate-on-scroll ${
        isVisible ? "is-visible" : ""
      } relative bg-[#f5f6f7] text-[#0f1f26]`}
      style={{
        fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
        backgroundImage:
          "radial-gradient(60% 80% at 50% 0%, rgba(58, 99, 255, 0.11) 0%, rgba(56, 189, 248, 0.04) 42%, rgba(245, 246, 247, 0) 75%)",
      }}
    >
      <div className="mx-auto max-w-[1480px] px-6 pb-8 pt-32 md:px-12 md:pb-12 md:pt-40 lg:px-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className={rightVisual ? "min-w-0 max-w-2xl" : "min-w-0 flex-1"}>
            {wordmark ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img {...wordmark} className="h-auto max-w-full" />
            ) : (
              <p className="inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0f1f26]/75">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3]" aria-hidden="true" />
                <span>{eyebrow}</span>
                {suiteLabel && (
                  <>
                    <span className="text-[#0f1f26]/30" aria-hidden="true">/</span>
                    <span className="text-[#0f1f26]/55">{suiteLabel}</span>
                  </>
                )}
              </p>
            )}

            <h1
              className={`mt-4 font-light leading-[1.08] tracking-[-0.035em] text-[#0f1f26] ${
                compactTitle
                  ? "max-w-[760px] text-[36px] md:text-[48px] lg:text-[56px]"
                  : "max-w-[1040px] text-[40px] md:text-[60px] lg:text-[72px]"
              }`}
            >
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-[17px] font-light leading-[1.65] text-[#0f1f26]/65 md:text-[19px]">
              {subtitle}
            </p>
          </div>

          {rightVisual && <div className="shrink-0">{rightVisual}</div>}
        </div>
      </div>
    </section>
  );
}
