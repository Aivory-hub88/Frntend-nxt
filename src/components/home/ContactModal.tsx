'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';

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

const LABEL = 'mb-1.5 block text-[13px] font-medium text-[#0f1f26]/75';
const FIELD =
  'w-full rounded-[14px] border border-white/70 bg-white/40 px-4 py-3 text-[15px] text-[#0f1f26] placeholder-[#0f1f26]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] outline-none transition focus:border-[#2563f0]/60 focus:bg-white/80 focus:ring-4 focus:ring-[#2563f0]/15 disabled:opacity-60';
const PRIMARY =
  'inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none bg-[#2563f0] px-6 text-[15px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(37,99,240,0.7)] transition hover:bg-[#1d54d6] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60';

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
      className="fixed inset-0 z-[10000] flex overflow-y-auto bg-[#0f1f26]/10 p-4"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* colour behind the glass, so the blur has something to show on a white page */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 h-[640px] w-[760px] max-w-[100vw] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(42% 40% at 22% 28%, rgba(58,99,255,0.55), transparent 70%), radial-gradient(40% 42% at 80% 36%, rgba(150,110,255,0.45), transparent 70%), radial-gradient(46% 40% at 55% 82%, rgba(255,150,90,0.42), transparent 70%)',
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="signin-modal-card relative m-auto w-full max-w-[540px] rounded-[28px] p-6 text-[#0f1f26] sm:p-8"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.58), rgba(255,255,255,0.26) 48%, rgba(255,255,255,0.4))',
          WebkitBackdropFilter: 'blur(26px) saturate(190%)',
          backdropFilter: 'blur(26px) saturate(190%)',
          boxShadow:
            'inset 0 1px 0.5px rgba(255,255,255,0.95), inset 0 0 0 1px rgba(255,255,255,0.55), 0 40px 80px -28px rgba(15,31,38,0.45)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-black/[0.05] text-[#0f1f26]/60 transition hover:bg-black/10 hover:text-[#0f1f26]"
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

              <button type="submit" disabled={busy} className={`${PRIMARY} mt-1 sm:col-span-2`}>
                {busy ? 'Sending' : 'Send message'}
              </button>
            </form>
          </>
        ) : (
          <div className="py-8 text-center" role="status">
            <h2 id="contact-modal-title" className="text-[28px] font-light tracking-[-0.025em]">
              Message sent
            </h2>
            <p className="mb-6 mt-2 text-[15px] font-light text-[#0f1f26]/70">We will be in touch soon</p>
            <button type="button" onClick={onClose} className={PRIMARY}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
