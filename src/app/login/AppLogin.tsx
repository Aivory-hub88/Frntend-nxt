"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CreatePasskeyOption } from "@/components/auth/CreatePasskeyOption";
import { hasPasskeyHint, setPasskeyHint } from "@/lib/passkeyHint";
import { loginWithPasskey, passkeysSupported, PasskeyCancelledError, PaymentRequiredError } from "@/lib/auth";

/**
 * Sign-in screen inside the Aivory app (see the Login mockup of the iOS design). The website keeps
 * its card; this is a full-screen layout in the app's own colours so the strip under the status bar
 * (the native #0e1315) and the page are one surface. Fields are flat; only the buttons are glass.
 */
const FIELD =
  "h-12 w-full rounded-full border border-[rgb(214_234_240/0.09)] bg-[#141b1e] px-5 text-[16px] text-[#f3f5f5] placeholder:text-[#9aabb1] outline-none focus:border-[rgb(214_234_240/0.28)]";
const LABEL = "pl-[18px] text-[12px] text-[rgba(235,243,245,0.74)]";
const GLASS =
  "border border-white/30 bg-gradient-to-b from-white/20 to-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_14px_30px_-16px_rgba(0,0,0,0.55)] backdrop-blur-[22px] backdrop-saturate-[1.8]";

interface Props {
  email: string;
  password: string;
  error: string;
  isLoading: boolean;
  createPasskey: boolean;
  onEmail: (v: string) => void;
  onPassword: (v: string) => void;
  onCreatePasskey: (v: boolean) => void;
  onSubmit: (e: FormEvent) => void;
  onError: (message: string) => void;
  onPaymentRequired: (deadlineAt: string) => void;
  onSignedIn: () => void;
}

export default function AppLogin(p: Props) {
  const [supported, setSupported] = useState(false);
  const [hinted, setHinted] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setSupported(passkeysSupported());
    setHinted(hasPasskeyHint());
  }, []);

  const passkey = async () => {
    setBusy(true);
    try {
      await loginWithPasskey();
      setPasskeyHint();
      p.onSignedIn();
    } catch (err) {
      if (err instanceof PasskeyCancelledError) return;
      if (err instanceof PaymentRequiredError) {
        p.onPaymentRequired(err.deadlineAt);
        return;
      }
      p.onError(err instanceof Error ? err.message : "Passkey sign-in failed");
    } finally {
      setBusy(false);
    }
  };

  const off = p.isLoading || busy;

  return (
    <main
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#0e1315] px-[28px] pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(40px,env(safe-area-inset-top))] text-[#f3f5f5]"
      style={{
        backgroundImage:
          "radial-gradient(420px 300px at 100% 0%, rgba(32,62,70,0.26), transparent 70%), radial-gradient(360px 300px at 0% 100%, rgba(196,86,42,0.10), transparent 70%)",
        fontFamily: "var(--font-manrope), 'Manrope', system-ui, sans-serif",
      }}
    >
      <div className="m-auto flex w-full max-w-[420px] flex-col gap-7 py-6">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <img src="/aivory-wordmark.svg" alt="Aivory" width={164} height={24} className="h-6 w-auto" />
          <h1 className="m-0 text-[32px] font-light leading-[1.2] tracking-[-0.02em]">Welcome back</h1>
        </div>

        <form onSubmit={p.onSubmit} className="flex flex-col gap-3.5" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="app-login-email" className={LABEL}>Work email</label>
            <input
              id="app-login-email"
              type="email"
              inputMode="email"
              value={p.email}
              onChange={(e) => p.onEmail(e.target.value)}
              placeholder="name@company.com"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              className={FIELD}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="app-login-password" className={LABEL}>Password</label>
            <input
              id="app-login-password"
              type="password"
              value={p.password}
              onChange={(e) => p.onPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              className={FIELD}
            />
          </div>

          <div className="px-[18px]">
            <CreatePasskeyOption checked={p.createPasskey} onChange={p.onCreatePasskey} disabled={off} />
          </div>

          {p.error && (
            <p className="m-0 px-[18px] text-[13px] leading-snug text-[#eea079]" role="alert">
              {p.error}
            </p>
          )}

          <div className="mt-1 flex flex-col gap-2.5">
            <button
              type="submit"
              disabled={off}
              className="h-12 rounded-full border border-white/50 bg-gradient-to-b from-white/[0.97] to-white/[0.88] text-[15px] font-bold text-[#17323c] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_30px_-14px_rgba(0,0,0,0.5)] transition-transform active:scale-[0.97] disabled:opacity-60"
            >
              {p.isLoading ? "Signing in..." : "Sign in"}
            </button>
            {supported && (
              <button
                type="button"
                onClick={passkey}
                disabled={off}
                className={`h-12 rounded-full text-[15px] font-medium text-[#f3f5f5] transition-transform active:scale-[0.97] disabled:opacity-60 ${GLASS}`}
              >
                {busy ? "Waiting for your passkey..." : "Sign in with a passkey"}
              </button>
            )}
            <a href="/forgot-password" className="flex min-h-11 items-center justify-center text-[13px] font-bold text-[#f3f5f5]">
              Forgot password?
            </a>
            {supported && !hinted && (
              <p className="m-0 -mt-1 text-center text-[12px] leading-relaxed text-[#9aabb1]">
                No passkey yet? Tick &ldquo;Create a passkey on this device&rdquo; above and sign in with your password.
              </p>
            )}
          </div>
        </form>
      </div>

      <div className="flex justify-center gap-4 pt-2 text-[12px] text-[rgba(235,243,245,0.74)]">
        <a href="/terms">Terms</a>
        <a href="/privacy">Privacy</a>
      </div>
    </main>
  );
}
