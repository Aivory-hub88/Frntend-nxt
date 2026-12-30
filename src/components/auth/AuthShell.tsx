import type { ReactNode } from "react";

/*
 * The password pages are drawn like the purchase receipt email: a white sheet on
 * a warm grey ground, registration marks in the corners, heavy and hairline
 * rules, numbered mono labels, an orange square for a full stop and a ruler
 * above the footer. The email itself lives in the n8n receipt workflow.
 */
const INK = "#0d0d0d";
const SIGNAL = "#ff4a1c";
const MONO = "font-[ui-monospace,SFMono-Regular,Menlo,Consolas,monospace] uppercase tracking-[0.12em]";
const WORDMARK_MASK = "url(/aivory-wordmark.svg) left center / contain no-repeat";
const STEPS = ["Email", "Link", "Password"];
const RULER = `repeating-linear-gradient(90deg, ${INK} 0 1px, transparent 1px 96px), repeating-linear-gradient(90deg, ${INK} 0 1px, transparent 1px 12px)`;

export const AUTH_LABEL = `mb-2 block text-[11px] text-[#77756e] ${MONO}`;
export const AUTH_INPUT =
  "h-14 w-full rounded-none border-0 bg-[#efefee] px-4 text-[17px] text-[#0d0d0d] placeholder:text-[#77756e] focus:outline-2 focus:outline-offset-0 focus:outline-[#0d0d0d]";
export const AUTH_BUTTON =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-none bg-[#0d0d0d] px-7 text-[16px] font-bold text-white transition-colors after:content-['→'] hover:bg-[#2b2b2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d0d0d] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto";
export const AUTH_ERROR = "bg-[#fff0ec] px-4 py-3 text-[14px] text-[#9a2405]";
export const AUTH_LINK =
  "block text-left text-[14px] font-medium text-[#77756e] underline underline-offset-4 transition-colors hover:text-[#0d0d0d]";

export function AuthShell({
  title,
  intro,
  step,
  children,
}: {
  /** One or two words; the orange square is its full stop. */
  title: string;
  intro?: ReactNode;
  /** Which of the three steps this is, from 1. */
  step: 1 | 2 | 3;
  children: ReactNode;
}) {
  return (
    <div
      className="min-h-[100dvh] bg-[#efefee] px-3 py-3 text-[#0d0d0d] sm:px-6 sm:py-10"
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      <main className="relative mx-auto w-full max-w-[668px] bg-white px-6 pb-14 pt-12 sm:px-[34px]">
        {["left-5 top-3", "right-5 top-3", "bottom-3 left-5", "bottom-3 right-5"].map((corner) => (
          <span key={corner} aria-hidden="true" className={`absolute text-[18px] leading-none ${corner}`}>
            +
          </span>
        ))}

        <header className="flex items-end justify-between gap-4 border-b-[5px] border-[#0d0d0d] pb-4">
          <a href="/" aria-label="Aivory home" className="inline-flex">
            <span
              role="img"
              aria-label="Aivory"
              className="aspect-[205/30] h-[20px] bg-[#0d0d0d]"
              style={{ WebkitMask: WORDMARK_MASK, mask: WORDMARK_MASK }}
            />
          </a>
          <div className={`text-right text-[12px] ${MONO}`}>
            Password
            <span className="block text-[#77756e]">Account</span>
          </div>
        </header>

        <ol aria-label="Reset steps" className="grid list-none grid-cols-3 gap-2 border-b border-[#0d0d0d] p-0 py-4">
          {STEPS.map((label, index) => {
            const current = index + 1 === step;
            return (
              <li key={label} aria-current={current ? "step" : undefined}>
                <span className={`block text-[11px] text-[#77756e] ${MONO}`}>{`0${index + 1}`}</span>
                <span className={`mt-1 flex items-center gap-1.5 text-[16px] ${current ? "font-bold" : "text-[#77756e]"}`}>
                  {current && <span aria-hidden="true" className="h-[9px] w-[9px] shrink-0" style={{ background: SIGNAL }} />}
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        <h1 className="mt-10 text-[64px] font-bold leading-[0.95] tracking-[-0.045em] sm:text-[104px]">
          {title}
          <span aria-hidden="true" className="ml-[0.04em] inline-block h-[0.17em] w-[0.17em]" style={{ background: SIGNAL }} />
        </h1>
        {intro && <p className="mt-6 max-w-[40ch] text-[19px] leading-[1.45]">{intro}</p>}

        <div className="mt-9 border-t border-[#0d0d0d] pt-7">{children}</div>

        <div aria-hidden="true" className="mt-10 h-[14px] bg-bottom bg-no-repeat" style={{ backgroundImage: RULER, backgroundSize: "100% 14px, 100% 7px" }} />
        <div className="mt-6 grid grid-cols-2 gap-4 text-[14px] leading-[1.55] text-[#77756e]">
          <div>
            <p className={`mb-2 text-[11px] text-[#0d0d0d] ${MONO}`}>Issued by</p>
            Aivory AI
            <a href="/" className="block underline">
              aivory.uk
            </a>
          </div>
          <div>
            <p className={`mb-2 text-[11px] text-[#0d0d0d] ${MONO}`}>Questions</p>
            Write to{" "}
            <a href="mailto:hello@aivory.uk" className="text-[#0d0d0d] underline">
              hello@aivory.uk
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
