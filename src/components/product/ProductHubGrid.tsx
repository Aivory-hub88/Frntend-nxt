import Link from 'next/link';
import { PRODUCT_CATEGORIES } from '@/lib/product-catalog';

export function ProductHubGrid() {
  return (
    <section
      className="bg-[#E4E6E8] text-[#11110f] pb-24 pt-12 md:pb-32 md:pt-16"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white/75 p-7 transition-all duration-200 hover:border-black/25 hover:bg-white"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/55">
                  {category.eyebrow}
                </p>
                <h2 className="mt-3 text-[26px] font-light tracking-[-0.02em] text-[#11110f]">
                  {category.title}
                </h2>
                <p className="mt-3 text-[15px] font-light leading-[1.6] text-black/70">
                  {category.summary}
                </p>

                <ul className="mt-6 flex flex-col gap-2 border-t border-black/10 pt-5 list-none p-0">
                  {category.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 text-[14px] text-[#11110f]/80 no-underline hover:text-[#11110f] transition-colors"
                      >
                        <span className="h-1 w-1 rounded-full bg-black/35" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  href={category.href}
                  className="inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-2 text-[13px] font-medium text-[#11110f] no-underline transition-colors group-hover:bg-[#11110f] group-hover:text-white group-hover:border-[#11110f]"
                >
                  <span>Explore {category.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
