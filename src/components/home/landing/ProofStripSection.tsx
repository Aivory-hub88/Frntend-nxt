/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import s from './landing.module.css';

// Section 2 — Proof strip: placed directly under the hero on a clean light band
// so client logos and verified badges have crisp contrast and never collide with the hero meadow.
export default function ProofStripSection() {
  return (
    <section id="proof-strip" className={`${s.band} ${s.light}`} style={{ paddingBlock: 'clamp(36px, 4.5vw, 56px)' }}>
      <div className={s.wrap}>
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex w-full flex-col items-center gap-1">
            <span className={s.eyebrow}>Trusted by teams at</span>
            <img
              src="/images/badges/client-logos.svg?v=2"
              alt="Client teams using Aivory"
              width={3030}
              height={293}
              loading="lazy"
              decoding="async"
              className="-mt-2 h-auto w-full max-w-[1120px] opacity-85"
            />
          </div>

          <ul
            className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 border-t border-[#e4e9eb] pt-6 w-full max-w-[1120px] list-none m-0 p-0"
            aria-label="Verified programs and listings"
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
            <li className="flex items-center gap-2.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#5f6f77]">Featured on</span>
              <a
                href="https://www.producthunt.com/products/aivory-ai?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-aivory-ai"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aivory on Product Hunt"
                className="inline-flex items-center hover:opacity-80 transition-opacity"
              >
                <img
                  src="/images/badges/producthunt-light.svg"
                  alt="Aivory on Product Hunt"
                  width={250}
                  height={54}
                  loading="lazy"
                  decoding="async"
                  className="h-[38px] w-auto"
                />
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#5f6f77]">Approved on</span>
              <a
                href="https://www.saashub.com/aivory?utm_source=badge&utm_campaign=badge&utm_content=aivory&badge_variant=color&badge_kind=approved"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Aivory on SaaSHub"
                className="inline-flex items-center hover:opacity-80 transition-opacity"
              >
                <img
                  src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"
                  alt="Approved on SaaSHub"
                  width={150}
                  height={50}
                  loading="lazy"
                  decoding="async"
                  className="h-[38px] w-auto"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
