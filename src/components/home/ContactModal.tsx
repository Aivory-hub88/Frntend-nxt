'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { GlassButton, GlassCard } from '@/components/liquid-glass';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'John Doe', autoComplete: 'name' },
  { name: 'company', label: 'Company', type: 'text', placeholder: 'Acme Corporation', autoComplete: 'organization' },
  { name: 'email', label: 'Work email', type: 'email', placeholder: 'john@company.com', autoComplete: 'email' },
] as const;

const LABEL = 'mb-1.5 block text-[13px] font-semibold text-[#0f1f26]/85';
const FIELD =
  'w-full rounded-[14px] border border-white/75 bg-white/45 px-4 py-3 text-[15px] text-[#0f1f26] placeholder-[#0f1f26]/50 backdrop-blur-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-[#0071e3]/60 focus:bg-white/80 focus:ring-4 focus:ring-[#0071e3]/15 disabled:opacity-60';

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({ name: '', company: '', email: '', message: '' });
  const [status, setStatus] = useState<SubmitState>('idle');
  // lets the mail workflow send Institute enquiries to institute@aivory.uk
  const source = usePathname() === '/product/institute' ? 'institute' : undefined;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/contact-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formType: 'contact', source, ...formData }),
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

  if (!isOpen) return null;

  const busy = status === 'submitting';

  // portal: keeps the overlay above the navbar whatever section opened it
  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex overflow-y-auto bg-[#0f1f26]/16 p-4 backdrop-blur-[3px]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <GlassCard
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        tint={0.28}
        blur={10}
        optics={{
          tintColor: '#ffffff',
          refraction: 1.25,
          saturation: 1.75,
          borderColor: '#ffffff',
          borderAlpha: 0.82,
          outlineColor: '#0f172a',
          outlineAlpha: 0.08,
          dark: {
            tintColor: '#ffffff',
            tint: 0.28,
            borderColor: '#ffffff',
            borderAlpha: 0.82,
            outlineColor: '#0f172a',
            outlineAlpha: 0.08,
          },
        }}
        className="signin-modal-card relative m-auto w-full max-w-[540px] rounded-[28px] p-6 !text-[#0f1f26] ring-1 ring-white/85 sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-black/[0.06] text-[#0f1f26]/65 transition hover:bg-black/10 hover:text-[#0f1f26]"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>

        {status !== 'success' ? (
          <>
            <h2 id="contact-modal-title" className="pr-10 text-[28px] font-light leading-[1.15] tracking-[-0.025em] sm:text-[32px]">
              Talk to our team
            </h2>
            <p className="mt-2 text-[15px] font-light text-[#0f1f26]/70">
              Tell us what you need and we will get back to you
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FIELDS.map((f) => (
                <div key={f.name} className={f.name === 'email' ? 'sm:col-span-2' : ''}>
                  <label htmlFor={`contact-modal-${f.name}`} className={LABEL}>
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    id={`contact-modal-${f.name}`}
                    name={f.name}
                    value={formData[f.name]}
                    onChange={handleChange}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    required
                    disabled={busy}
                    className={FIELD}
                  />
                </div>
              ))}

              <div className="sm:col-span-2">
                <label htmlFor="contact-modal-message" className={LABEL}>
                  How can we help?
                </label>
                <textarea
                  id="contact-modal-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="The team, the task, or the system you have in mind"
                  required
                  disabled={busy}
                  className={`${FIELD} resize-none`}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="m-0 rounded-[14px] bg-[#ff5a4f]/10 px-4 py-3 text-[14px] text-[#a8281f] sm:col-span-2">
                  Your message was not sent. Please try again, or{' '}
                  <a href="https://book.aivory.uk/book/aivory-call" target="_blank" rel="noopener noreferrer" className="underline">
                    book a call
                  </a>
                </p>
              )}

              <GlassButton
                type="submit"
                disabled={busy}
                material="tinted"
                className="mt-1 min-h-[48px] w-full bg-[#0071e3] text-[15px] font-semibold text-white sm:col-span-2"
              >
                {busy ? 'Sending' : 'Send message'}
              </GlassButton>
            </form>
          </>
        ) : (
          <div className="py-8 text-center" role="status">
            <h2 id="contact-modal-title" className="text-[28px] font-light tracking-[-0.025em]">
              Message sent
            </h2>
            <p className="mb-6 mt-2 text-[15px] font-light text-[#0f1f26]/70">We will be in touch soon</p>
            <GlassButton
              type="button"
              onClick={onClose}
              material="tinted"
              className="min-h-[48px] w-full bg-[#0071e3] text-[15px] font-semibold text-white"
            >
              Close
            </GlassButton>
          </div>
        )}
      </GlassCard>
    </div>,
    document.body,
  );
}
