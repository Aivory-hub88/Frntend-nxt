import Link from 'next/link';

const TECH_LAB_SERVICES = [
  {
    id: 'engineering',
    num: '01',
    title: 'Engineering Studio',
    description:
      'We design and build AI-native digital products — from architecture to deployment — as a dedicated creative and technical partner.',
    image: '/images/tech-lab/editorial-engineering-studio.jpeg',
    span: 'lg:col-span-2',
  },
  {
    id: 'strategy',
    num: '02',
    title: 'AI Strategy Consultation',
    description:
      'One-on-one with an Aivory expert. Validate direction, identify leverage points, and leave with a plan worth executing.',
    image: '/images/tech-lab/editorial-ai-strategy-consultation.jpeg',
    span: 'lg:col-span-2',
  },
  {
    id: 'custom-dev',
    num: '03',
    title: 'Custom AI Development',
    description:
      'Bespoke agents, workflows, and integrations — designed around your operations, built on enterprise-grade infrastructure.',
    image: '/images/tech-lab/editorial-custom-ai-development.jpeg',
    span: 'lg:col-span-2',
  },
  {
    id: 'training',
    num: '04',
    title: 'Corporate Training',
    description:
      'Structured programs for organisations embedding AI across teams — from executive alignment to hands-on implementation.',
    image: '/images/tech-lab/editorial-corporate-training.jpeg',
    span: 'lg:col-span-3',
    href: '/product/institute',
    cta: 'Explore Aivory Institute',
  },
  {
    id: 'advisory',
    num: '05',
    title: 'Enterprise Advisory',
    description:
      'Long-form partnership for organisations navigating AI transformation at scale — governance, architecture, and continuity.',
    image: '/images/tech-lab/editorial-enterprise-advisory.jpeg',
    span: 'lg:col-span-3',
  },
];

export function ProductTechLabGrid() {
  return (
    <section
      className="bg-[#f5f6f7] text-[#0f1f26] py-12 md:py-16"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <div className="mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <img
              src="/aivory-tech-lab-v2.svg"
              alt="Aivory Tech Lab"
              width={293}
              height={164}
              className="w-40 md:w-52 lg:w-60 h-auto object-contain brightness-0 opacity-90"
            />
            <p className="mt-3 max-w-xl text-[15px] font-light leading-relaxed text-[#0f1f26]/65">
              Strategy, custom architecture, and dedicated delivery alongside your engineering and
              operations leaders.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {TECH_LAB_SERVICES.map((svc) => (
            <article
              key={svc.id}
              id={svc.id}
              className={`relative scroll-mt-36 flex flex-col justify-between rounded-[24px] border border-black/[0.07] bg-white/90 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_52px_-22px_rgba(15,23,42,0.16)] ${svc.span}`}
            >
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/60">
                  {svc.num} · Tech Lab
                </p>
                <h2 className="mt-3 text-[22px] font-medium tracking-[-0.02em] text-[#0f1f26]">
                  {svc.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] font-light leading-relaxed text-[#0f1f26]/70">
                  {svc.description}
                </p>
                {'href' in svc && svc.href && (
                  // the after: layer stretches the link over the whole card
                  <Link
                    href={svc.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#2563f0] no-underline after:absolute after:inset-0 after:z-10 after:rounded-[24px]"
                  >
                    {svc.cta} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#f5f6f7]">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
