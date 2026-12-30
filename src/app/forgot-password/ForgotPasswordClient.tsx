"use client";

import { useState, FormEvent } from "react";
import { requestPasswordReset } from "@/lib/auth";
import { AUTH_BUTTON, AUTH_ERROR, AUTH_INPUT, AUTH_LABEL, AUTH_LINK, AuthShell } from "@/components/auth/AuthShell";

/**
 * Forgot-password page.
 *
 * The confirmation is shown for any submitted address, because the backend
 * answers identically whether or not the email is registered.
 */
export default function ForgotPasswordClient() {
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
    <AuthShell
      step={sent ? 2 : 1}
      title={sent ? "Sent" : "Reset"}
      intro={sent ? "Check your email." : "Enter the email you sign in with. We'll send you a link to choose a new password."}
    >
      {sent ? (
        <div className="space-y-6">
          <div role="status">
            <div className="relative bg-[#0d0d0d] px-6 py-5 text-white">
              <span aria-hidden="true" className="absolute right-5 top-2 text-[54px] leading-none text-[#ff4a1c]">
                *
              </span>
              <p className="font-[ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] text-[11px] uppercase tracking-[0.12em] text-white/65">
                Sent to
              </p>
              <p className="mt-5 break-all text-[22px] font-bold leading-[1.2] tracking-[-0.02em]">{email}</p>
            </div>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#77756e]">
              If this address belongs to an Aivory account, a reset link is on its way. It expires in 60 minutes. Check
              your spam folder if it hasn&apos;t arrived in a few minutes.
            </p>
          </div>
          <a href="/login" className={AUTH_BUTTON}>
            Back to sign in
          </a>
          <button type="button" onClick={() => setSent(false)} className={`${AUTH_LINK} w-full`}>
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="forgot-email" className={AUTH_LABEL}>
              Email address
            </label>
            <input
              id="forgot-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              autoComplete="email"
              className={AUTH_INPUT}
            />
          </div>

          {error && (
            <p className={AUTH_ERROR} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={isLoading} className={AUTH_BUTTON}>
            {isLoading ? "Sending..." : "Send reset link"}
          </button>

          <a href="/login" className={AUTH_LINK}>
            &larr; Back to sign in
          </a>
        </form>
      )}
    </AuthShell>
  );
}
