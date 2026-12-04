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
      className="sticky top-20 z-30 border-y border-black/10 bg-[#E4E6E8]/90 backdrop-blur-md"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <nav
          aria-label="Product categories"
          className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar"
        >
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium no-underline transition-colors ${
                  active
                    ? 'bg-[#11110f] text-white'
                    : 'bg-black/[0.04] text-[#11110f]/75 hover:bg-black/[0.09] hover:text-[#11110f]'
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
