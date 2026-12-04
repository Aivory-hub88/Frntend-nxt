import type { ReactNode } from 'react';

interface CategoryFeatureBlockProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  visual?: ReactNode;
  reverse?: boolean;
}

export function CategoryFeatureBlock({
  id,
  eyebrow,
  title,
  description,
  bullets,
  visual,
  reverse = false,
}: CategoryFeatureBlockProps) {
  return (
    <section
      id={id}
      className="scroll-mt-36 bg-[#f5f6f7] text-[#0f1f26]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 py-14 md:px-12 md:py-20 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
            <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/65">
              {eyebrow}
            </p>
            <h2 className="mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.025em] text-[#0f1f26] md:text-[40px]">
              {title}
            </h2>
            <p className="mt-4 text-[16px] font-light leading-[1.7] text-[#0f1f26]/70">
              {description}
            </p>
            {bullets && bullets.length > 0 && (
              <ul className="mt-6 flex flex-col gap-2.5 list-none p-0">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2.5 text-[14.5px] font-light text-[#0f1f26]/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3a63ff]/70" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {visual && (
            <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
              {visual}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
