import Link from 'next/link';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/product-catalog';
import AeGlyph, { type GlyphName } from '@/components/home/landing/AeGlyph';
import LandingCta from '@/components/home/landing/LandingCta';
import { GlassCard } from '@/components/liquid-glass';
import { SignupLink } from '@/components/analytics/SignupLink';

const CATEGORY_GLYPHS: Record<ProductCategory['id'], GlyphName> = {
  strategy: 'plan',
  workflow: 'branch',
  agents: 'cervo',
  workspace: 'mention',
  mail: 'mail',
  suite: 'plan',
  'tech-lab': 'spark',
  institute: 'people',
};

// Products with their own app icon use it instead of a glyph.
const APP_ICONS: Partial<Record<ProductCategory['id'], string>> = {
  mail: '/integrations/icons/aivory-mail.svg',
  suite: '/app-icons/suite.webp?v=2',
};

export function ProductHubGrid() {
  return (
    <section
      className="relative overflow-hidden bg-[#f5f6f7] text-[#0f1f26] pb-24 pt-10 md:pb-32 md:pt-14"
      style={{
        fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
        backgroundImage:
          'radial-gradient(48% 36% at 18% 16%, rgba(58, 99, 255, 0.09) 0%, rgba(245, 246, 247, 0) 70%), radial-gradient(44% 34% at 84% 48%, rgba(56, 189, 248, 0.09) 0%, rgba(245, 246, 247, 0) 72%), radial-gradient(50% 34% at 50% 92%, rgba(58, 99, 255, 0.08) 0%, rgba(245, 246, 247, 0) 72%)',
      }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => (
            <GlassCard
              key={category.id}
              tint={0.76}
              blur={12}
              className="group relative flex flex-col justify-between last:lg:col-span-2 rounded-[26px] p-8 ring-1 ring-white/85 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  {APP_ICONS[category.id] ? (
                    <img
                      src={APP_ICONS[category.id]}
                      alt=""
                      width={44}
                      height={44}
                      className="h-11 w-11 shrink-0 object-contain"
                    />
                  ) : (
                    <AeGlyph
                      name={CATEGORY_GLYPHS[category.id]}
                      className="!w-11 !h-11 !rounded-[14px] shrink-0"
                    />
                  )}
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/60">
                    {category.eyebrow}
                  </p>
                </div>

                <h2 className="mt-5 text-[26px] font-light tracking-[-0.025em] text-[#0f1f26]">
                  {category.title}
                </h2>
                <p className="mt-3 text-[15px] font-light leading-[1.65] text-[#0f1f26]/70">
                  {category.summary}
                </p>

                <ul className="mt-6 flex flex-col gap-2 border-t border-black/[0.07] pt-5 list-none p-0">
                  {category.items.map((item) => (
                    <li key={item.href}>
                      {item.href === '/free-diagnostic' ? (
                        <SignupLink
                          href={item.href}
                          location="product_hub"
                          className="inline-flex items-center gap-2.5 text-[14px] text-[#0f1f26]/80 no-underline hover:text-[#0f1f26] transition-colors"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3a63ff]/60" />
                          <span>{item.label}</span>
                        </SignupLink>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-2.5 text-[14px] text-[#0f1f26]/80 no-underline hover:text-[#0f1f26] transition-colors"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#3a63ff]/60" />
                          <span>{item.label}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <LandingCta href={category.href}>
                  {`Explore ${category.title}`}
                </LandingCta>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
