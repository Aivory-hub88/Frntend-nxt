import type { ReactNode } from 'react';

interface CategoryFeatureBlockProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  visual?: ReactNode;
  reverse?: boolean;
  dark?: boolean;
}

export function CategoryFeatureBlock({
  id,
  eyebrow,
  title,
  description,
  bullets,
  visual,
  reverse = false,
  dark = false,
}: CategoryFeatureBlockProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-36 border-t ${
        dark
          ? 'border-white/10 bg-[#050505] text-white'
          : 'border-black/10 bg-[#E4E6E8] text-[#11110f]'
      }`}
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 py-16 md:px-12 md:py-24 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
            <p
              className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                dark ? 'text-white/55' : 'text-black/55'
              }`}
            >
              {eyebrow}
            </p>
            <h2 className="mt-3 text-[32px] font-light leading-[1.18] tracking-[-0.02em] md:text-[42px]">
              {title}
            </h2>
            <p
              className={`mt-4 text-[16px] font-light leading-[1.7] ${
                dark ? 'text-white/75' : 'text-black/70'
              }`}
            >
              {description}
            </p>
            {bullets && bullets.length > 0 && (
              <ul className="mt-6 flex flex-col gap-2.5 list-none p-0">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className={`flex items-start gap-2.5 text-[14.5px] font-light ${
                      dark ? 'text-white/80' : 'text-black/80'
                    }`}
                  >
                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        dark ? 'bg-white/60' : 'bg-black/50'
                      }`}
                    />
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
