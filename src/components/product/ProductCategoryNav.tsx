'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
      className="sticky top-20 z-30 bg-[#f5f6f7]/85 backdrop-blur-md py-3"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <nav
          aria-label="Product categories"
          className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-black/[0.07] bg-white/85 p-1.5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] no-scrollbar"
        >
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] 2xl:px-4 font-medium no-underline transition-all duration-200 ${
                  active
                    ? 'bg-[#0f1f26] text-white shadow-sm'
                    : 'text-[#0f1f26]/70 hover:bg-black/[0.05] hover:text-[#0f1f26]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
