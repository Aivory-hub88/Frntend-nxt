import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { HeroSection } from '@/components/product/HeroSection';
import { ProductClosingCTA } from '@/components/product/ProductClosingCTA';
import { JsonLd, createBreadcrumbList, absoluteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Why Aivory — AI Operations Platform for Real Businesses',
  description:
    'Why businesses choose Aivory: start from an operations assessment, build workflows in plain language, keep humans in control, and deploy to n8n with zero lock-in.',
  alternates: { canonical: '/why-aivory' },
  openGraph: {
    title: 'Why Aivory',
    description:
      'Assess your operations, build governed workflows in plain language, and deploy to n8n with zero lock-in.',
    url: '/why-aivory',
  },
};

const N8N_PAGE = 'https://n8n.io/integrations/aivory/';

const REASONS: Array<{ n: string; title: string; body: string; points: string[]; link?: { label: string; href: string } }> = [
  {
    n: '01',
    title: 'It starts with your operations, not a demo',
    body: 'Aivory begins with a business operations assessment. You get a blueprint and a roadmap before any agent goes live, so AI lands where it saves time and money',
    points: ['Free diagnostic to see where you stand', 'Blueprint and roadmap in plain language', 'Deploy only what fits your business'],
  },
  {
    n: '02',
    title: 'One platform instead of a pile of tools',
    body: 'Assessment, workflow builder, agents, workspace and console work as one system, so your processes are not split across five vendors',
    points: ['Aether turns plain language into workflows', 'Cervo agents work inside your stack', 'One console to monitor every run'],
  },
  {
    n: '03',
    title: 'Humans stay in control',
    body: 'Governed agents work with approvals, audit trails and role-based access. Sensitive actions, like contacting a new recipient or approving a refund, can wait for a person to sign off',
    points: ['Approval gates before external actions', 'Full audit trail for every run', 'Role-based access across the team'],
  },
  {
    n: '04',
    title: 'Zero lock-in on n8n',
    body: 'Workflows deploy as standard n8n workflows you can edit and own. Aivory is also a verified node on n8n, so any n8n workflow can send a message to your Aivory agent',
    points: ['Fully editable in n8n after deploy', 'Verified by n8n', 'Works with the tools you already use'],
    link: { label: 'See the n8n integration', href: N8N_PAGE },
  },
  {
    n: '05',
    title: 'Built for businesses, not just enterprises',
    body: 'Plans are made for small and medium businesses, with an Enterprise option when you need more governance. Aivory works in English and Indonesian, with localized pages in more languages',
    points: ['Start with a free diagnostic', 'Enterprise governance when you need it', 'Serving customers worldwide'],
  },
  {
    n: '06',
    title: 'A company you can check',
    body: 'Aivory is UK based, founded in 2024 by Irfan Reichmann, and a member of the NVIDIA Inception Program',
    points: ['NVIDIA Inception Program member', 'Open about who we are and how to reach us', 'Privately held'],
    link: { label: 'About Aivory', href: '/about' },
  },
];

export default function WhyAivoryPage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f5f6f7] text-[#0f1f26]">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <JsonLd
          data={createBreadcrumbList([
            { name: 'Home', item: absoluteUrl('/') },
            { name: 'Why Aivory', item: absoluteUrl('/why-aivory') },
          ])}
        />

        <HeroSection
          eyebrow="Why Aivory"
          title="Make AI make sense for your business"
          subtitle="Assess your operations, build governed workflows in plain language, and keep full control of what runs and who approves it"
        />

        <section
          className="bg-[#f5f6f7] text-[#0f1f26]"
          style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
        >
          <div className="mx-auto max-w-[1480px] px-6 pb-14 pt-6 md:px-12 md:pb-20 lg:px-24">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {REASONS.map((r) => (
                <article
                  key={r.n}
                  className="flex flex-col rounded-[28px] border border-white/80 bg-white/60 p-7 shadow-[0_16px_40px_-24px_rgba(20,30,60,0.18)] backdrop-blur-xl"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0f1f26]/50">{r.n}</p>
                  <h2 className="mt-3 text-[22px] font-normal leading-[1.2] tracking-[-0.02em]">{r.title}</h2>
                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-[#0f1f26]/70">{r.body}</p>
                  <ul className="mt-5 flex list-none flex-col gap-2 p-0">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[14px] font-light text-[#0f1f26]/80">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3a63ff]/70" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {r.link &&
                    (r.link.href.startsWith('http') ? (
                      <a
                        href={r.link.href}
                        target="_blank"
                        rel="noopener"
                        className="mt-6 text-[14px] font-medium underline decoration-[#0f1f26]/30 underline-offset-4 hover:decoration-[#0f1f26]"
                      >
                        {r.link.label}
                      </a>
                    ) : (
                      <Link
                        href={r.link.href}
                        className="mt-6 text-[14px] font-medium underline decoration-[#0f1f26]/30 underline-offset-4 hover:decoration-[#0f1f26]"
                      >
                        {r.link.label}
                      </Link>
                    ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <ProductClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
