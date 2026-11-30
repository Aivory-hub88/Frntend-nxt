'use client';

/**
 * Plain-text explanation of the free analysis, under the sign-up screen.
 * Every number here mirrors the dashboard's FreeAnalysisChat: three company
 * questions plus twelve about the work, about three minutes, two free runs.
 */

import Link from 'next/link';
import { useLanguage } from '@/components/context/LanguageContext';

const COPY = {
  en: {
    eyebrow: 'Before you sign up',
    title: 'What the AI readiness analysis covers',
    intro:
      'Aivory’s free AI readiness analysis, often called an AI readiness assessment, looks at how your business runs today. Three questions about your company, then twelve about the work itself. It takes about three minutes.',
    phases: [
      ['Company profile', 'Who you are, so the analysis fits your context.'],
      ['Baseline', 'How work is captured, standardised and recorded today.'],
      ['Friction', 'Where time is lost to manual work, rework, handoffs and waiting.'],
      ['Capacity to change', 'Ownership, mandate, readiness and the people to carry it out.'],
    ],
    resultTitle: 'What you get',
    result:
      'A readiness score, your maturity band and the dimensions holding you back. The result stays in your dashboard, so you can come back to it.',
    paidTitle: 'Free and paid',
    paid:
      'A free account includes two analyses and needs no card. The paid Business Operations Analysis goes deeper: what fixing each gap is worth, which one to start with and where AI can carry the load.',
    guide: 'How to run a business operations assessment',
    pricing: 'See pricing',
    start: 'Start the free analysis',
  },
  id: {
    eyebrow: 'Sebelum mendaftar',
    title: 'Apa yang diperiksa analisis kesiapan AI',
    intro:
      'Analisis kesiapan AI gratis dari Aivory, sering juga disebut asesmen kesiapan AI, melihat cara bisnis Anda berjalan saat ini. Tiga pertanyaan tentang perusahaan, lalu dua belas tentang pekerjaannya. Butuh sekitar tiga menit.',
    phases: [
      ['Profil perusahaan', 'Siapa Anda, agar analisis sesuai konteks Anda.'],
      ['Kondisi dasar', 'Bagaimana pekerjaan dicatat, distandarkan, dan disimpan saat ini.'],
      ['Hambatan', 'Di mana waktu hilang karena kerja manual, pengulangan, serah terima, dan menunggu.'],
      ['Kapasitas berubah', 'Kepemilikan, mandat, kesiapan, dan orang yang menjalankannya.'],
    ],
    resultTitle: 'Yang Anda dapat',
    result:
      'Skor kesiapan, tingkat kematangan, dan dimensi yang menahan Anda. Hasilnya tersimpan di dashboard, jadi bisa dibuka lagi.',
    paidTitle: 'Gratis dan berbayar',
    paid:
      'Akun gratis mendapat dua analisis dan tidak perlu kartu. Business Operations Analysis berbayar lebih dalam: berapa nilai memperbaiki setiap celah, mana yang dimulai lebih dulu, dan di mana AI bisa mengambil beban.',
    guide: 'Cara menjalankan asesmen operasional bisnis',
    pricing: 'Lihat harga',
    start: 'Mulai analisis gratis',
  },
} as const;

const linkClass = 'underline underline-offset-4 transition hover:text-white';

export default function ReadinessExplainer() {
  const { language } = useLanguage();
  const t = COPY[language === 'id' ? 'id' : 'en'];

  return (
    <section aria-labelledby="readiness-heading" className="border-t border-white/10 bg-[#07080c] font-sans text-white">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-white/50">{t.eyebrow}</p>
        <h2 id="readiness-heading" className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.02em] sm:text-[34px]">
          {t.title}
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-white/70">{t.intro}</p>

        <dl className="mt-10 border-t border-white/10">
          {t.phases.map(([name, text]) => (
            <div key={name} className="grid gap-1 border-b border-white/10 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
              <dt className="font-medium">{name}</dt>
              <dd className="text-[15px] leading-relaxed text-white/70">{text}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-12 text-xl font-medium">{t.resultTitle}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/70">{t.result}</p>

        <h3 className="mt-10 text-xl font-medium">{t.paidTitle}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/70">{t.paid}</p>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
          <a href="#top" className={linkClass} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            {t.start}
          </a>
          <Link href="/blog/how-to-run-a-business-operations-assessment" className={linkClass}>
            {t.guide}
          </Link>
          <Link href="/pricing" className={linkClass}>
            {t.pricing}
          </Link>
        </div>
      </div>
    </section>
  );
}
