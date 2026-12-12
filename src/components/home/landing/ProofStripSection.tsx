/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import s from './landing.module.css';

// Section 2 — Proof strip: placed directly under the hero on a clean light band
// so client logos and the NVIDIA badge have crisp contrast and never collide with the hero meadow.
export default function ProofStripSection() {
  return (
    <section id="proof-strip" className={`${s.band} ${s.light}`} style={{ paddingBlock: 'clamp(36px, 4.5vw, 56px)' }}>
      <div className={s.wrap}>
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex w-full flex-col items-center gap-1">
            <span className={s.eyebrow}>Trusted by teams at</span>
            {/* One row of all the logos, twice over, sliding left to right; the loop restarts unseen. */}
            <div className={`${s.logoMarquee} motion-reduce:hidden`}>
              <div className={s.logoTrack}>
                {['Client teams using Aivory', ''].map((alt) => (
                  <img key={alt} src="/images/badges/client-logos-row.svg" alt={alt} width={2139} height={61} decoding="async" />
                ))}
              </div>
            </div>
            {/* Reduced motion: every logo at once, standing still. */}
            <img
              src="/images/badges/client-logos.svg?v=2"
              alt="Client teams using Aivory"
              width={3030}
              height={293}
              loading="lazy"
              decoding="async"
              className="hidden h-auto w-full max-w-[1120px] opacity-85 motion-reduce:block"
            />
          </div>

          <ul
            className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 border-t border-[#e4e9eb] pt-6 w-full max-w-[1120px] list-none m-0 p-0"
            aria-label="Programs"
          >
            <li className="flex items-center gap-2.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#5f6f77]">Member of</span>
              <Link href="/nvidia-inception" aria-label="NVIDIA Inception Program" className="inline-flex items-center hover:opacity-80 transition-opacity">
                <img
                  src="/images/nvidia-inception/nvidia-inception-program-badge-rgb-for-screen.svg"
                  alt="NVIDIA Inception Program"
                  width={450}
                  height={166}
                  loading="lazy"
                  decoding="async"
                  className="h-[36px] w-auto grayscale opacity-80"
                />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
