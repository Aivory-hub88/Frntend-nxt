"use client";

import { useCallback, useEffect, useState, FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { checkResetToken, resetPassword } from "@/lib/auth";
import { AUTH_BUTTON, AUTH_ERROR, AUTH_INPUT, AUTH_LABEL, AUTH_LINK, AuthShell } from "@/components/auth/AuthShell";

const RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "An uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "A lowercase letter", test: (v) => /[a-z]/.test(v) },
  { label: "A number", test: (v) => /[0-9]/.test(v) },
];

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
    <AuthShell
      step={linkValid === false ? 2 : 3}
      title={done ? "Done" : linkValid === false ? "Expired" : "Renew"}
      intro={
        done
          ? "Your password is updated."
          : linkValid === true
            ? accountEmail
              ? `Choose a new password for ${accountEmail}.`
              : "Choose a new password."
            : undefined
      }
    >
      {linkValid === null && <p className="text-[15px] text-slate-500">Checking your link…</p>}

      {linkValid === false && (
        <div className="space-y-6">
          <p className="text-[15px] leading-[1.65] text-slate-600">
            This reset link is invalid, already used, or has expired. Reset links are valid for 60 minutes.
          </p>
          <a href="/forgot-password" className={AUTH_BUTTON}>
            Request a new link
          </a>
          <a href="/login" className={AUTH_LINK}>
            &larr; Back to sign in
          </a>
        </div>
      )}

      {linkValid === true && done && (
        <p role="status" className="text-[15px] leading-[1.65] text-slate-600">
          You&apos;ve been signed out everywhere. Taking you to the sign-in page…
        </p>
      )}

      {linkValid === true && !done && (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="reset-password" className={AUTH_LABEL}>
                New password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="mb-1.5 text-[13.5px] font-medium text-slate-500 transition-colors hover:text-slate-900"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="reset-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              aria-describedby="reset-password-rules"
              className={AUTH_INPUT}
            />
            <ul id="reset-password-rules" className="mt-3 grid list-none grid-cols-2 gap-x-4 gap-y-1.5 p-0 text-[13px]">
              {RULES.map((rule) => {
                const met = rule.test(password);
                return (
                  <li key={rule.label} className={`flex items-center gap-2 ${met ? "text-slate-900" : "text-slate-400"}`}>
                    <span aria-hidden="true" className="w-3 text-center">
                      {met ? "✓" : "•"}
                    </span>
                    {rule.label}
                    <span className="sr-only">{met ? " (done)" : " (missing)"}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <label htmlFor="reset-confirm-password" className={AUTH_LABEL}>
              Confirm new password
            </label>
            <input
              id="reset-confirm-password"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              className={AUTH_INPUT}
            />
          </div>

          {error && (
            <p className={AUTH_ERROR} role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={isLoading} className={AUTH_BUTTON}>
            {isLoading ? "Saving..." : "Set new password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}

export default function ResetPasswordClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="text-slate-400 text-sm">Loading…</div>
        </div>
      }
    >
      <ResetPasswordInner />
    </Suspense>
  );
}
