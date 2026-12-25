/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import { GlassCard } from '@/components/liquid-glass';

// Illustrations of the Suite apps. Only show things the apps can do today.

function AppWindow({
  icon,
  app,
  file,
  label,
  children,
}: {
  icon: string;
  app: string;
  file: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <GlassCard
      tint={0.78}
      blur={12}
      className="relative overflow-hidden rounded-[26px] ring-1 ring-white/85"
    >
      <div role="img" aria-label={label}>
        <div className="flex items-center gap-3 border-b border-black/[0.07] px-5 py-3.5 md:px-6">
          <img src={icon} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
          <span className="text-[14.5px] font-semibold text-[#0f1f26]">{app}</span>
          <span className="min-w-0 truncate text-[13.5px] text-[#0f1f26]/60">{file}</span>
        </div>
        {children}
      </div>
    </GlassCard>
  );
}

const SHEET_ROWS = [
  { client: 'Harbour Studio', hours: 12, rate: 85 },
  { client: 'Alder & Co', hours: 8, rate: 120 },
  { client: 'Fern Clinic', hours: 20, rate: 65 },
  { client: 'Mosaic Foods', hours: 6, rate: 150 },
];
const SHEET_TOTAL = SHEET_ROWS.reduce((sum, r) => sum + r.hours * r.rate, 0);
const SHEET_MAX = Math.max(...SHEET_ROWS.map((r) => r.hours * r.rate));
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export function SheetMockup() {
  const cell = 'border-b border-r border-black/[0.07] px-3 py-2.5';
  const head = `${cell} bg-black/[0.025] text-center text-[12px] font-medium text-[#0f1f26]/55`;
  return (
    <AppWindow
      icon="/app-icons/sheet.svg"
      app="Sheet"
      file="January invoices.xlsx"
      label="Aivory Sheet with an invoice table, a SUM formula and a bar chart"
    >
      <div className="flex items-center gap-3 border-b border-black/[0.07] bg-white/60 px-5 py-2.5 font-mono text-[13px] text-[#0f1f26] md:px-6">
        <span className="text-[#0f1f26]/55">D6</span>
        <span>=SUM(D2:D5)</span>
      </div>
      <table className="w-full border-collapse bg-white/80 text-[13px] text-[#0f1f26] md:text-[13.5px]">
        <thead>
          <tr>
            <th className={`${head} w-9`} />
            {['A', 'B', 'C', 'D'].map((c) => (
              <th key={c} className={head}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="tabular-nums">
          <tr className="font-semibold">
            <td className={head}>1</td>
            <td className={cell}>Client</td>
            <td className={`${cell} text-right`}>Hours</td>
            <td className={`${cell} text-right`}>Rate</td>
            <td className={`${cell} text-right`}>Total</td>
          </tr>
          {SHEET_ROWS.map((r, i) => (
            <tr key={r.client}>
              <td className={head}>{i + 2}</td>
              <td className={cell}>{r.client}</td>
              <td className={`${cell} text-right`}>{r.hours}</td>
              <td className={`${cell} text-right`}>{usd(r.rate)}</td>
              <td className={`${cell} text-right`}>{usd(r.hours * r.rate)}</td>
            </tr>
          ))}
          <tr className="font-semibold">
            <td className={head}>6</td>
            <td className={cell}>Total</td>
            <td className={cell} />
            <td className={cell} />
            <td className={`${cell} text-right outline outline-2 -outline-offset-2 outline-[#16a34a]`}>
              {usd(SHEET_TOTAL)}
            </td>
          </tr>
        </tbody>
      </table>
      <div className="flex h-36 items-end gap-4 bg-white/80 px-6 pb-4 pt-6 md:gap-8 md:px-10">
        {SHEET_ROWS.map((r) => (
          <div key={r.client} className="flex h-full flex-1 flex-col justify-end gap-2">
            <div
              className="mx-auto w-full max-w-[56px] rounded-t-[4px] bg-[#16a34a]"
              style={{ height: `${((r.hours * r.rate) / SHEET_MAX) * 76}%` }}
            />
            <span className="truncate text-center text-[12px] text-[#0f1f26]/65">
              {r.client.split(' ')[0]}
            </span>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

export function PaperMockup() {
  return (
    <AppWindow
      icon="/app-icons/paper.svg"
      app="Paper"
      file="Client onboarding SOP.docx"
      label="Aivory Paper with a procedure on company letterhead and a checklist"
    >
      <div className="bg-black/[0.06] px-5 pt-6 md:px-12 md:pt-9">
        <div className="rounded-t-[6px] bg-white px-6 pb-9 pt-7 text-[#0f1f26] shadow-[0_2px_18px_rgba(15,23,42,0.09)] md:px-11 md:pt-9">
          <div className="flex items-end justify-between gap-4 border-b border-black/15 pb-3">
            <span className="text-[15px] font-semibold">Harbour Studio</span>
            <span className="text-right text-[12px] text-[#0f1f26]/60">hello@harbour.example</span>
          </div>
          <p className="mt-7 text-[23px] font-semibold leading-tight tracking-[-0.02em]">
            Client onboarding
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#0f1f26]/80">
            Follow these steps for every new client. The account lead owns the list and closes it
            within five working days.
          </p>
          <p className="mt-5 text-[16px] font-semibold">Before the first call</p>
          <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0 text-[14px]">
            {[
              { text: 'Signed proposal saved in the client folder', done: true },
              { text: 'Kick-off call booked', done: true },
              { text: 'Access to shared files confirmed', done: false },
            ].map((t) => (
              <li key={t.text} className="flex items-start gap-2.5">
                <svg viewBox="0 0 16 16" className="mt-[3px] h-4 w-4 shrink-0" aria-hidden="true">
                  <rect
                    x="0.75"
                    y="0.75"
                    width="14.5"
                    height="14.5"
                    rx="3.5"
                    fill={t.done ? '#2563eb' : '#fff'}
                    stroke={t.done ? '#2563eb' : '#8a969c'}
                    strokeWidth="1.2"
                  />
                  {t.done && (
                    <path d="M4.4 8.3l2.4 2.4 4.8-5.2" fill="none" stroke="#fff" strokeWidth="1.7" />
                  )}
                </svg>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppWindow>
  );
}

const DAYS = [
  { day: 'Mon', num: 11 },
  { day: 'Tue', num: 12 },
  { day: 'Wed', num: 13 },
  { day: 'Thu', num: 14 },
  { day: 'Fri', num: 15 },
];
const HOURS = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM'];
const EVENTS: Record<string, { title: string; color: string }> = {
  '0-0': { title: 'Team plan', color: '#2563eb' },
  '1-2': { title: 'Harbour kick-off', color: '#047857' },
  '2-1': { title: 'Budget review', color: '#2563eb' },
  '3-4': { title: 'Intro call', color: '#047857' },
  '4-3': { title: 'Team lunch', color: '#b45309' },
};

export function CalendarMockup() {
  return (
    <AppWindow
      icon="/app-icons/calendar.svg"
      app="Calendar"
      file="January 2027"
      label="Aivory Calendar showing a working week with meetings and bookings"
    >
      <table className="w-full table-fixed border-collapse bg-white/80 text-[#0f1f26]">
        <thead>
          <tr>
            <th className="w-[46px] border-b border-black/[0.07] md:w-16" />
            {DAYS.map((d) => (
              <th key={d.day} className="border-b border-l border-black/[0.07] py-3 font-normal">
                <span className="block text-[12px] text-[#0f1f26]/60">{d.day}</span>
                <span className="block text-[18px]">{d.num}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {HOURS.map((hour, h) => (
            <tr key={hour}>
              <td className="pr-1.5 pt-1.5 text-right align-top text-[11px] text-[#0f1f26]/60 md:pr-2.5 md:text-[12px]">
                {hour}
              </td>
              {DAYS.map((d, i) => {
                const event = EVENTS[`${i}-${h}`];
                return (
                  <td
                    key={d.day}
                    className="h-[54px] border-b border-l border-black/[0.07] p-[3px] align-top"
                  >
                    {event && (
                      <div
                        className="h-full overflow-hidden rounded-[6px] px-1.5 py-1 text-[11px] font-medium leading-[1.3] text-white md:px-2 md:text-[12.5px]"
                        style={{ background: event.color }}
                      >
                        {event.title}
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </AppWindow>
  );
}

export function PdfMockup() {
  return (
    <AppWindow
      icon="/app-icons/pdf.svg"
      app="PDF"
      file="Service agreement.pdf"
      label="Aivory PDF editor with a highlighted agreement and a signature"
    >
      <div className="flex gap-5 border-b border-black/[0.07] bg-white/60 px-5 py-2.5 text-[13px] text-[#0f1f26]/70 md:gap-7 md:px-6">
        {['Edit text', 'Highlight', 'Draw', 'Sign'].map((tool) => (
          <span key={tool} className={tool === 'Sign' ? 'font-semibold text-[#0f1f26]' : undefined}>
            {tool}
          </span>
        ))}
      </div>
      <div className="bg-black/[0.06] px-5 pt-6 md:px-12 md:pt-9">
        <div className="rounded-t-[6px] bg-white px-6 pb-9 pt-8 text-[#0f1f26] shadow-[0_2px_18px_rgba(15,23,42,0.09)] md:px-11">
          <p className="text-[20px] font-semibold tracking-[-0.02em]">Service agreement</p>
          <p className="mt-4 text-[14px] leading-[1.75] text-[#0f1f26]/80">
            Harbour Studio will deliver the work described in the attached proposal.{' '}
            <span className="bg-[#fde68a] text-[#0f1f26]">
              Invoices are due within 14 days of receipt.
            </span>{' '}
            Either party may end this agreement with 30 days written notice.
          </p>
          <div className="mt-9 max-w-[250px]">
            <svg viewBox="0 0 220 60" className="block h-14 w-full" aria-hidden="true">
              <path
                d="M10 44C24 14 38 4 40 14c2 12-20 34-14 34 8 0 18-24 26-24 6 0-4 20 4 20 8 0 12-18 20-18 6 0-2 16 6 16 10 0 14-32 24-34 8 0-10 36-2 36 10 0 14-18 22-18 6 0 0 14 8 14 12 0 24-10 72-14"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="border-t border-black/25 pt-2 text-[12.5px] text-[#0f1f26]/65">
              Signed for Harbour Studio
            </p>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}
