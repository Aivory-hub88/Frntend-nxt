"use client";

import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface HeroSectionProps {
  title: ReactNode;
  subtitle: string;
  eyebrow?: string;
  suiteLabel?: string;
  rightVisual?: ReactNode;
  compactTitle?: boolean;
}

export function HeroSection({
  title,
  subtitle,
  eyebrow = "Aivory Suite",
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
          "radial-gradient(65% 75% at 50% 0%, rgba(58, 99, 255, 0.07) 0%, rgba(245, 246, 247, 0) 70%)",
      }}
    >
      <div className="mx-auto max-w-[1480px] px-6 pb-8 pt-32 md:px-12 md:pb-12 md:pt-40 lg:px-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className={rightVisual ? "min-w-0 max-w-2xl" : "min-w-0 flex-1"}>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/70">
              {suiteLabel ? `${eyebrow} · ${suiteLabel}` : eyebrow}
            </p>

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
