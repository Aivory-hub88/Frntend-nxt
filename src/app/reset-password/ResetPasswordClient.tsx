"use client";

import { useCallback, useEffect, useState, FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { checkResetToken, resetPassword } from "@/lib/auth";

const WORDMARK_MASK = "url(/aivory-wordmark.svg) center / contain no-repeat";
const INPUT_CLASS =
  "w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-all text-sm";

function ResetPasswordInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [linkValid, setLinkValid] = useState<boolean | null>(null);
  const [accountEmail, setAccountEmail] = useState<string | undefined>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [done, setDone] = useState(false);

  const check = useCallback(async () => {
    if (!token) {
      setLinkValid(false);
      return;
    }
    const result = await checkResetToken(token);
    setLinkValid(result.valid);
    setAccountEmail(result.email);
  }, [token]);

  useEffect(() => {
    check();
  }, [check]);

  const validate = (): string | null => {
    if (password.length < 8) return "Password must be at least 8 characters long";
    if (!/[A-Z]/.test(password)) return "Password must contain an uppercase letter";
    if (!/[a-z]/.test(password)) return "Password must contain a lowercase letter";
    if (!/[0-9]/.test(password)) return "Password must contain a number";
    if (password !== confirmPassword) return "Passwords do not match";
    return null;
  };

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);
    try {
      await resetPassword(token, password);
      setDone(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not reset the password."
      );
      check();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4 py-12 text-slate-900 font-sans">
      <div className="relative w-full max-w-[420px] bg-white border border-slate-200/80 rounded-2xl shadow-[0_20px_50px_-24px_rgba(15,23,42,0.14)] p-8 sm:p-10">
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
            Choose a new password
          </h1>
          {accountEmail && (
            <p className="text-slate-500 text-sm">For {accountEmail}</p>
          )}
        </div>

        {linkValid === null && (
          <p className="text-center text-sm text-slate-500">Checking your link…</p>
        )}

        {linkValid === false && (
          <div className="space-y-6">
            <p className="text-[13.5px] leading-relaxed text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-4">
              This reset link is invalid, already used, or has expired. Reset
              links are valid for 60 minutes.
            </p>
            <a
              href="/forgot-password"
              className="block w-full py-3 rounded-full bg-[#0f172a] hover:bg-[#1e293b] text-white text-center text-sm font-semibold transition"
            >
              Request a new link
            </a>
          </div>
        )}

        {linkValid === true && done && (
          <div className="space-y-6">
            <p className="text-[13.5px] leading-relaxed text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-4">
              Password updated. You&apos;ve been signed out everywhere. Taking
              you to the sign-in page…
            </p>
          </div>
        )}

        {linkValid === true && !done && (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="reset-password"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-slate-500"
                >
                  New password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="reset-confirm-password"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-slate-500 mb-1.5"
              >
                Confirm new password
              </label>
              <input
                id="reset-confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
                autoComplete="new-password"
                className={INPUT_CLASS}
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
              {isLoading ? "Saving..." : "Set new password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
          <div className="text-slate-400 text-sm">Loading…</div>
        </div>
      }
    >
      <ResetPasswordInner />
    </Suspense>
  );
}
