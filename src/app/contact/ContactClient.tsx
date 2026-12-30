'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { COMPASS_PLANS } from '@/lib/compass-plans';
import { formatUsd } from '@/lib/pricing';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const eyebrow = 'font-mono text-[10px] uppercase tracking-[0.18em] text-black/60';
const heading = 'text-[32px] font-light leading-[1.05] tracking-[-0.035em] md:text-[46px]';
const body = 'text-[15px] font-light leading-[1.7] text-black/70 md:text-[16px]';
const label = 'mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-black/60';
const field =
  'w-full rounded-none border-b border-black/25 bg-transparent py-3 text-[16px] font-light text-[#11110f] placeholder-black/35 transition-colors focus:border-black focus:outline-none disabled:opacity-50';
const button =
  'inline-flex min-h-[44px] items-center gap-3 border border-black px-8 py-3 text-[13px] font-light uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#11110f] hover:text-[#efeee8] disabled:cursor-not-allowed disabled:opacity-50';

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'e.g. John Doe', autoComplete: 'name' },
  { name: 'company', label: 'Company', type: 'text', placeholder: 'e.g. Acme Corporation', autoComplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'e.g. john@company.com', autoComplete: 'email' },
] as const;

/**
 * A "Get started" button on a plan arrives as /contact?plan=<id>. Hands back the
 * sentence that names the plan. Kept apart so only this needs the query string
 * and the rest of the page stays prerendered.
 */
function PlanFromLink({ onPlan }: { onPlan: (sentence: string) => void }) {
  const id = useSearchParams().get('plan');
  useEffect(() => {
    const plan = COMPASS_PLANS.find((p) => p.id === id);
    if (plan) onPlan(`I'm interested in Aivory Compass ${plan.name} (${formatUsd(plan.price)}/month).`);
  }, [id, onPlan]);
  return null;
}

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<SubmitState>('idle');

  // Put it in the message, where the sender can see and change it, unless they have typed already.
  const startMessage = useCallback((sentence: string) => {
    setFormData((prev) => (prev.message ? prev : { ...prev, message: sentence }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'contact', ...formData }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error('submit_failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#050505] font-manrope">
      <Navbar />
      <Suspense fallback={null}>
        <PlanFromLink onPlan={startMessage} />
      </Suspense>

      <main
        className="flex-1 text-[#11110f]"
        style={{
          fontFamily: "var(--font-manrope), 'Manrope', sans-serif",
          fontWeight: 300,
          background: 'linear-gradient(to bottom, #050505 0, #050505 64px, #E4E6E8 64px, #E4E6E8 100%)',
        }}
      >
        <section className="mx-auto max-w-[1480px] px-6 pb-16 pt-40 md:px-12 md:pb-24 md:pt-52 lg:px-24">
          <p className={eyebrow}>Contact</p>
          <h1 className="mt-5 max-w-[1180px] text-[44px] font-light leading-[1.15] tracking-[-0.02em] md:text-[64px] lg:text-[80px]">
            Get in Touch
          </h1>
        </section>

        <section className="mx-auto max-w-[1480px] px-6 pb-24 md:px-12 md:pb-36 lg:px-24">
          <div className="grid gap-16 border-t border-black/25 pt-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className={eyebrow}>Book a demo</p>
              <h2 className={`${heading} mt-6 max-w-xl`}>Prefer to talk it through?</h2>
              <p className={`${body} mt-6 max-w-md`}>
                Grab a slot on our calendar and skip the back-and-forth.
              </p>
              <a
                href="https://book.aivory.uk/book/aivory-call"
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} mt-8`}
              >
                Book a Call
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>

            <div className="border-t border-black/25 pt-8 lg:col-span-7 lg:border-t-0 lg:pt-0">
              <p className={eyebrow}>Write to us</p>
              {status !== 'success' ? (
                <>
                  <p className={`${body} mt-6 max-w-xl`}>
                    Have questions about Aivory? Want to discuss a custom plan or partnership? We&apos;d love to
                    hear from you.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-10 space-y-9">
                    {FIELDS.map((f) => (
                      <div key={f.name}>
                        <label htmlFor={`contact-${f.name}`} className={label}>
                          {f.label} *
                        </label>
                        <input
                          type={f.type}
                          id={`contact-${f.name}`}
                          name={f.name}
                          value={formData[f.name]}
                          onChange={handleChange}
                          placeholder={f.placeholder}
                          autoComplete={f.autoComplete}
                          required
                          className={field}
                        />
                      </div>
                    ))}

                    <div>
                      <label htmlFor="contact-message" className={label}>
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="How can we help you?"
                        required
                        className={`${field} resize-none leading-[1.7]`}
                      />
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="text-[14px] font-light text-[#8c2f20]">
                        Something went wrong — please try again.
                      </p>
                    )}

                    <button type="submit" disabled={status === 'submitting'} className={button}>
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </>
              ) : (
                <div role="status">
                  <h2 className={`${heading} mt-6 max-w-xl`}>Thank you for your interest.</h2>
                  <p className={`${body} mt-6`}>We&apos;ll be in touch soon to discuss your needs.</p>
                  <button type="button" onClick={() => setStatus('idle')} className={`${button} mt-8`}>
                    Return
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-20 grid gap-10 border-t border-black/25 pt-12 md:grid-cols-3">
            <div>
              <p className={eyebrow}>Global Coverage</p>
              <h2 className="mt-4 text-[20px] font-light tracking-[-0.02em] text-[#11110f]">
                Serving teams worldwide
              </h2>
              <p className={`${body} mt-3`}>
                Aivory works with leadership and operations teams across the United Kingdom, Europe, the United States,
                the Middle East (UAE), Singapore, Indonesia, Japan, and Australia &amp; New Zealand.
              </p>
            </div>
            <div>
              <p className={eyebrow}>What we help with</p>
              <h2 className="mt-4 text-[20px] font-light tracking-[-0.02em] text-[#11110f]">
                From diagnostic to governed AI
              </h2>
              <p className={`${body} mt-3`}>
                Ask us about AI readiness diagnostics, Transformation Blueprints, Cervo AI agents, workflow automation
                with approval gates, Bastion infrastructure defence, or Aivory Mail for your domain.
              </p>
            </div>
            <div>
              <p className={eyebrow}>Direct channels</p>
              <h2 className="mt-4 text-[20px] font-light tracking-[-0.02em] text-[#11110f]">
                Fastest ways to reach Aivory
              </h2>
              <p className={`${body} mt-3`}>
                Email <span className="font-normal text-[#11110f]">hello@aivory.uk</span> for partnerships and enterprise
                architecture reviews, or start with a free diagnostic before booking a call with our team.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
