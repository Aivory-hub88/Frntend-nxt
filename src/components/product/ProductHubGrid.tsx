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
  suite: '/app-icons/suite.webp?v=3',
};

// Shown here only: they have no page of their own, so they stay out of the menus.
const MORE = [
  {
    id: 'drive',
    title: 'Aivory Drive',
    eyebrow: 'Files · Part of Suite',
    icon: '/app-icons/drive.svg?v=2',
    summary:
      'Keep every file your team uses in one place, with each file encrypted by its own key, and send large files by a link that Aivory cannot open.',
    items: ['Files up to 2 GB each', 'Preview in your browser', 'Share by email address', 'File Transfer by link'],
    href: '/product/suite#drive',
    cta: 'Explore Aivory Drive',
  },
  {
    id: 'compass',
    title: 'Aivory Compass',
    eyebrow: 'Reports · By invitation',
    icon: '/app-icons/compass.svg?v=2',
    summary:
      'Reports for any business without a data team, made from the databases, sheets and files you already have.',
    items: ['Only reads your data, never changes it', 'Targets and what needs attention', 'One definition for each number', 'You decide who sees what'],
    href: '/contact',
    cta: 'Ask for access',
  },
];

const CARD =
  'group relative flex flex-col justify-between rounded-[26px] p-8 ring-1 ring-white/85 transition-transform duration-300 hover:-translate-y-0.5';

// Products with a drawn name show it as their title; the rest are set in type. The pictures are in
// public/wordmarks, each the Aivory wordmark followed by the product's name. Sizes are in the
// drawing's own units, and every mark is shrunk by the same factor so the letters stay one height.
const WORDMARKS: Record<string, [file: string, width: number, height: number]> = {
  agents: ['cervo', 360.2, 40.4],
  workspace: ['workspace', 483, 45.4],
  mail: ['mail', 345.2, 29.72],
  suite: ['suite', 343.6, 29.72],
  drive: ['drive', 344.4, 29.72],
  compass: ['compass', 441.6, 37.4],
  institute: ['institute', 415.4, 29.72],
  'tech-lab': ['tech-lab', 423.8, 29.72],
};

function Title({ id, title }: { id: string; title: string }) {
  const mark = WORDMARKS[id];
  return (
    <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.014em] text-[#0f1f26]">
      {mark ? (
        <img
          src={`/wordmarks/${mark[0]}.svg`}
          alt={title}
          width={mark[1]}
          height={mark[2]}
          className="my-1.5 h-auto"
          // 483 units is the longest name, Workspace; it fills a narrow card exactly.
          style={{ width: `min(${mark[1] * 0.56}px, ${(mark[1] / 483) * 100}%)` }}
        />
      ) : (
        title
      )}
    </h2>
  );
}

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
              className={CARD}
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

                <Title id={category.id} title={category.title} />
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
          {MORE.map((product) => (
            <GlassCard key={product.id} id={product.id} tint={0.76} blur={12} className={`${CARD} last:lg:col-span-3`}>
              <div>
                <div className="flex items-center gap-3.5">
                  <img src={product.icon} alt="" width={44} height={44} className="h-11 w-11 shrink-0 object-contain" />
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/60">{product.eyebrow}</p>
                </div>
                <Title id={product.id} title={product.title} />
                <p className="mt-3 text-[15px] font-light leading-[1.65] text-[#0f1f26]/70">{product.summary}</p>
                <ul className="mt-6 flex flex-col gap-2 border-t border-black/[0.07] pt-5 list-none p-0">
                  {product.items.map((item) => (
                    <li key={item} className="inline-flex items-center gap-2.5 text-[14px] text-[#0f1f26]/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#3a63ff]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-2">
                <LandingCta href={product.href}>{product.cta}</LandingCta>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
