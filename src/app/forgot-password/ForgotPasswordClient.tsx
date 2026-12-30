"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { requestPasswordReset } from "@/lib/auth";

const WORDMARK_MASK = "url(/aivory-wordmark.svg) center / contain no-repeat";

/**
 * Forgot-password page (Light Mode, matching Suite, Compass & Checkout).
 *
 * The confirmation is shown for any submitted address, because the backend
 * answers identically whether or not the email is registered.
 */
export default function ForgotPasswordClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validateEmail = (value: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 py-12 text-slate-900 font-sans">
      <div className="relative w-full max-w-[420px] bg-white border border-slate-200/80 rounded-2xl shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)] p-8 sm:p-10">
        <button
          type="button"
          onClick={() => router.push("/login")}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 transition-colors p-1"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="text-center mb-8">
          <a href="/" aria-label="Aivory home" className="inline-flex justify-center mb-6">
            <div
              role="img"
              aria-label="Aivory"
              className="aspect-[205/30] h-[22px] bg-[#0f172a]"
              style={{ WebkitMask: WORDMARK_MASK, mask: WORDMARK_MASK }}
            />
          </a>
          <h1 className="text-2xl font-semibold text-slate-900 mb-2 tracking-tight">
            Reset your password
          </h1>
          <p className="text-slate-500 text-sm">
            We&apos;ll email you a link to choose a new one.
          </p>
        </div>

        {sent ? (
          <div className="space-y-6">
            <p className="text-[13.5px] leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-4">
              If <span className="text-slate-900 font-medium">{email}</span>{" "}
              belongs to an Aivory account, a reset link is on its way. The link
              expires in 60 minutes. Check your spam folder if it hasn&apos;t
              arrived in a few minutes.
            </p>
            <a
              href="/login"
              className="block text-center text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              &larr; Back to sign in
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-slate-500 mb-1.5"
              >
                Email address
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                autoComplete="email"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all text-sm"
              />
            </div>

            {error && (
              <p className="text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 text-sm text-center" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-semibold transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending..." : "Send reset link"}
            </button>

            <a
              href="/login"
              className="block text-center text-[13px] text-slate-500 hover:text-slate-900 transition-colors"
            >
              &larr; Back to sign in
            </a>
          </form>
        )}
      </div>
    </div>
  );
}
