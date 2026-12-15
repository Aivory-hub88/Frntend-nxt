'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { PRODUCT_CATEGORIES } from '@/lib/product-catalog';

export function ProductCategoryNav() {
  const pathname = usePathname();

  const items = [
    { id: 'all', label: 'All Products', href: '/product' },
    ...PRODUCT_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.title,
      href: c.href,
    })),
  ];

  return (
    <div
      className="sticky top-20 z-30 bg-[#f5f6f7]/75 backdrop-blur-xl py-3"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <nav
          aria-label="Product categories"
          className="relative inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-black/[0.055] p-1.5 backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1.5px_2px_rgba(15,23,42,0.07),0_1px_0_rgba(255,255,255,0.9)] no-scrollbar"
        >
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative z-10 shrink-0 rounded-full px-3.5 py-2 text-[13px] 2xl:px-4 font-semibold no-underline transition-colors duration-200 active:scale-[0.97] ${
                  active
                    ? 'text-[#111214]'
                    : 'text-[#52525b] hover:text-[#111214]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="product-category-liquid-pill"
                    aria-hidden="true"
                    transition={{
                      type: 'spring',
                      stiffness: 360,
                      damping: 28,
                      mass: 0.85,
                    }}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-white/95 via-white/85 to-white/75 backdrop-blur-md backdrop-saturate-[200%] shadow-[0_8px_22px_-6px_rgba(15,23,42,0.22),0_0_0_0.5px_rgba(15,23,42,0.08),inset_0_1.5px_0_rgba(255,255,255,1),inset_0_-1.5px_2px_rgba(148,163,184,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
