/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';

// Illustrations of the Suite apps, drawn after the real screens: white surfaces, hairlines and
// the apps' own toolbars. Only show things the apps can do today.

const LINE = 'border-[#e6eaf0]';
const MUTED = 'text-[#526079]';

function AppWindow({
  icon,
  file,
  label,
  aside,
  children,
}: {
  icon: string;
  file: string;
  label: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-[22px] bg-white text-[#0f172a] shadow-[0_0_0_1px_rgba(15,23,42,0.07),0_24px_48px_-28px_rgba(15,23,42,0.35)]"
    >
      <div className="flex items-center gap-2.5 px-5 pb-3 pt-4 md:px-6">
        <img src={icon} alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
        <span className="min-w-0 flex-1 truncate text-[15px] font-medium tracking-[-0.01em]">{file}</span>
        {aside}
      </div>
      {children}
    </div>
  );
}

const TOOL_PATHS = {
  undo: 'M6.5 4 3 7.5 6.5 11M3.5 7.5H11a3.5 3.5 0 0 1 0 7H8.5',
  redo: 'M11.5 4 15 7.5 11.5 11M14.5 7.5H7a3.5 3.5 0 0 0 0 7h2.5',
  left: 'M3 4.5h12M3 9h7M3 13.5h10',
  center: 'M3 4.5h12M5.5 9h7M4 13.5h10',
  list: 'M7 4.5h8M7 9h8M7 13.5h8M3.2 4.5h.1M3.2 9h.1M3.2 13.5h.1',
};

function Tool({ name }: { name: keyof typeof TOOL_PATHS }) {
  return (
    <svg viewBox="0 0 18 18" className="h-[17px] w-[17px] shrink-0" aria-hidden="true">
      <path d={TOOL_PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One line of tools. What does not fit is cut at the edge, like a window that is too narrow. */
function Toolbar({ children }: { children: ReactNode }) {
  return (
    <div className={`flex h-10 items-center gap-4 overflow-hidden whitespace-nowrap border-b px-5 text-[13px] md:px-6 ${LINE} ${MUTED}`}>
      {children}
    </div>
  );
}

const Divider = () => <span className="h-4 w-px shrink-0 bg-[#e6eaf0]" />;

const TextStyles = () => (
  <>
    <b className="font-semibold">B</b>
    <i>I</i>
    <u className="underline-offset-2">U</u>
  </>
);

const SHEET_ROWS = [
  { client: 'Harbour Studio', hours: 12, rate: 85, status: 'Paid' },
  { client: 'Alder & Co', hours: 8, rate: 120, status: 'Sent' },
  { client: 'Fern Clinic', hours: 20, rate: 65, status: 'Paid' },
  { client: 'Mosaic Foods', hours: 6, rate: 150, status: 'Overdue' },
  { client: 'Linden Legal', hours: 9, rate: 140, status: 'Sent' },
  { client: 'North Pier Gym', hours: 14, rate: 70, status: 'Paid' },
];
const SHEET_TOTAL = SHEET_ROWS.reduce((sum, r) => sum + r.hours * r.rate, 0);
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

export function SheetMockup() {
  const cell = `h-9 truncate border-b border-r px-2 sm:px-2.5 ${LINE}`;
  const num = `${cell} text-right tabular-nums`;
  const head = `border-b border-r text-center text-[11.5px] font-normal ${LINE} ${MUTED}`;
  // The status is the first thing to go on a narrow card.
  const wide = 'hidden sm:table-cell';
  const last = SHEET_ROWS.length + 2;
  return (
    <AppWindow
      icon="/app-icons/sheet.svg"
      file="January invoices"
      label="Aivory Sheet with a list of client invoices, their status, and a SUM formula for the total"
    >
      <Toolbar>
        <Tool name="undo" />
        <Tool name="redo" />
        <Divider />
        <TextStyles />
        <Divider />
        <Tool name="left" />
        <Tool name="center" />
        <Divider />
        <span>&Sigma; Sum</span>
        <span>Filter</span>
        <span>Chart</span>
      </Toolbar>
      <div className={`flex h-10 items-center gap-3 border-b px-5 text-[13px] md:px-6 ${LINE}`}>
        <span className="w-7 font-medium">D{last}</span>
        <i className={MUTED}>fx</i>
        <span>=SUM(D2:D{last - 1})</span>
      </div>
      <table className="w-full table-fixed border-collapse text-[13px]">
        <thead>
          <tr className="h-7">
            <th className={`${head} w-9`} />
            <th className={`${head} w-[37%] sm:w-[32%]`}>A</th>
            <th className={head}>B</th>
            <th className={head}>C</th>
            <th className={`${head} bg-[#eef3fa] text-[#0f172a]`}>D</th>
            <th className={`${head} ${wide} border-r-0`}>E</th>
          </tr>
        </thead>
        <tbody>
          <tr className="font-semibold">
            <td className={head}>1</td>
            <td className={cell}>Client</td>
            <td className={num}>Hours</td>
            <td className={num}>Rate</td>
            <td className={num}>Total</td>
            <td className={`${cell} ${wide} border-r-0`}>Status</td>
          </tr>
          {SHEET_ROWS.map((r, i) => (
            <tr key={r.client}>
              <td className={head}>{i + 2}</td>
              <td className={cell}>{r.client}</td>
              <td className={num}>{r.hours}</td>
              <td className={num}>{usd(r.rate)}</td>
              <td className={num}>{usd(r.hours * r.rate)}</td>
              <td className={`${cell} ${wide} border-r-0 ${r.status === 'Overdue' ? 'text-[#c0271d]' : MUTED}`}>{r.status}</td>
            </tr>
          ))}
          <tr className="font-semibold">
            <td className={`${head} bg-[#eef3fa] text-[#0f172a]`}>{last}</td>
            <td className={cell}>Total</td>
            <td className={cell} />
            <td className={cell} />
            <td className={`${num} relative overflow-visible outline outline-[1.5px] -outline-offset-1 outline-[#0f172a]`}>
              {usd(SHEET_TOTAL)}
              <span className="absolute -bottom-[3px] -right-[3px] h-[7px] w-[7px] border border-white bg-[#0f172a]" />
            </td>
            <td className={`${cell} ${wide} border-r-0`} />
          </tr>
        </tbody>
      </table>
      <div className={`flex h-11 items-center gap-6 px-5 text-[13px] md:px-6 ${MUTED}`}>
        <span className="flex h-full items-center font-medium text-[#0f172a] shadow-[inset_0_2px_0_#0f172a]">January</span>
        <span>February</span>
        <span className="text-[16px] font-light">+</span>
      </div>
    </AppWindow>
  );
}

const INCLUDED = [
  'Online booking for all three practitioners',
  'Existing appointments moved across, with nothing lost',
  'Email reminders to patients the day before',
];
const COSTS = [
  { item: 'Booking setup', hours: 10 },
  { item: 'Moving appointments', hours: 6 },
  { item: 'Staff training', hours: 4 },
];
const COST_RATE = 65;
const COST_HOURS = COSTS.reduce((sum, c) => sum + c.hours, 0);

/** Centimetre marks above the page, with the margins shaded, as in the app. */
function Ruler() {
  return (
    <svg viewBox="0 0 480 16" className="mb-2 block w-full" aria-hidden="true">
      <rect width="480" height="16" fill="#fff" />
      <path d="M0 0h48v16H0zM432 0h48v16h-48z" fill="#dfe6f0" />
      {Array.from({ length: 15 }, (_, n) => (
        <g key={n}>
          <path d={`M${60 + n * 24} 6v4`} stroke="#a9b4c4" strokeWidth="0.8" />
          {n > 0 && (
            <text x={48 + n * 24} y="10.8" textAnchor="middle" fontSize="7.5" fill="#526079">
              {n}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export function PaperMockup() {
  const cell = 'border border-[#aab4c2] px-2 py-1.5 sm:px-2.5';
  const num = `${cell} text-right tabular-nums`;
  return (
    <AppWindow
      icon="/app-icons/paper.svg"
      file="Booking proposal"
      label="Aivory Paper with a proposal on company letterhead, a bulleted list and a table of costs"
    >
      <Toolbar>
        <span className="text-[#0f172a]">Normal</span>
        <span className="text-[#0f172a]">Manrope</span>
        <span>11 pt</span>
        <Divider />
        <TextStyles />
        <Divider />
        <Tool name="left" />
        <Tool name="center" />
        <Tool name="list" />
        <Divider />
        <span>Table</span>
        <span>Letterhead</span>
        <span>Export</span>
      </Toolbar>
      <div className="bg-[#e9eef5] px-3 pt-3 sm:px-10">
        <Ruler />
        <div className="bg-white px-5 pb-8 pt-6 text-[12.5px] leading-[1.6] text-[#1f2937] shadow-[0_0_0_1px_rgba(15,23,42,0.08),0_6px_18px_-8px_rgba(15,23,42,0.3)] sm:px-[10%] sm:pt-8">
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#1f3a5f] pb-3">
            <div className="flex items-center gap-2.5 text-[#1f3a5f]">
              <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" aria-hidden="true">
                <path d="M3 15c3 0 3-2.5 6-2.5S12 15 15 15s3-2.5 6-2.5M3 20c3 0 3-2.5 6-2.5S12 20 15 20s3-2.5 6-2.5M12 3v7M12 3l5 6h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[16px] font-semibold leading-tight">Harbour Studio</span>
            </div>
            <span className="text-right text-[10.5px] leading-[1.5] text-[#4b5563]">
              14 Quay Street, Bristol
              <br />
              hello@harbour.example
            </span>
          </div>

          <div className="mt-4 flex justify-between gap-4">
            <span>To: Fern Clinic</span>
            <span>11 January 2027</span>
          </div>
          <p className="mt-4 text-[19px] font-semibold leading-tight text-[#1f3a5f]">Proposal: online booking</p>
          <p className="mt-2">
            Thank you for meeting us last week. This proposal covers the setup of online booking for your clinic, what
            is included, and what it costs.
          </p>

          <p className="mt-4 text-[14px] font-semibold text-[#1f3a5f]">1. What is included</p>
          <ul className="m-0 mt-1.5 list-disc pl-6">
            {INCLUDED.map((item) => (
              <li key={item} className="pl-1">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[14px] font-semibold text-[#1f3a5f]">2. Cost</p>
          <table className="mt-2 w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-[#1f3a5f] text-left text-white">
                <th className={`${cell} font-semibold`}>Work</th>
                <th className={`${num} font-semibold`}>Hours</th>
                <th className={`${num} font-semibold`}>Cost</th>
              </tr>
            </thead>
            <tbody>
              {COSTS.map((c) => (
                <tr key={c.item}>
                  <td className={cell}>{c.item}</td>
                  <td className={num}>{c.hours}</td>
                  <td className={num}>{usd(c.hours * COST_RATE)}</td>
                </tr>
              ))}
              <tr className="bg-[#eef2f7] font-semibold">
                <td className={cell}>Total</td>
                <td className={num}>{COST_HOURS}</td>
                <td className={num}>{usd(COST_HOURS * COST_RATE)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </AppWindow>
  );
}

const DRIVE_ROWS = [
  { name: 'Clients', icon: 'folder', when: '11 Jan' },
  { name: 'Website photos', icon: 'folder', when: '8 Jan' },
  { name: 'Quayside shoot.mp4', icon: 'video', size: '482 MB', when: '09:40' },
  { name: 'Studio front.jpg', icon: 'image', size: '6.2 MB', when: '09:12' },
  { name: 'Fern Clinic contract.pdf', icon: 'pdf', size: '340 KB', when: '12 Jan' },
  { name: 'Booking proposal.docx', icon: 'word', size: '86 KB', when: '11 Jan' },
  { name: 'Price list 2027.xlsx', icon: 'spreadsheet', size: '48 KB', when: '6 Jan' },
];

/** The file list of Drive: folders first, then files with their size and the time they changed. */
export function DriveMockup() {
  return (
    <AppWindow
      icon="/app-icons/drive.svg?v=2"
      file="Drive"
      label="Aivory Drive with two folders, a video, a photo, a contract, a document and a spreadsheet"
      aside={
        <span className="flex shrink-0 items-center gap-4 text-[13px]">
          <span className={`hidden sm:inline ${MUTED}`}>New folder</span>
          <span className="rounded-[9px] bg-[#0f172a] px-3.5 py-1.5 font-medium text-white">Upload</span>
        </span>
      }
    >
      <div className={`flex h-10 items-center gap-6 overflow-hidden whitespace-nowrap border-b px-5 text-[13px] md:px-6 ${LINE} ${MUTED}`}>
        <span className="flex h-full items-center font-medium text-[#0f172a] shadow-[inset_0_-2px_0_#0f172a]">My Drive</span>
        <span>Shared with me</span>
        <span>Starred</span>
        <span>Bin</span>
      </div>
      <ul className="m-0 list-none px-5 py-2 md:px-6">
        {DRIVE_ROWS.map((r) => (
          <li key={r.name} className="flex h-12 items-center gap-3 text-[13.5px]">
            <img
              src={r.icon === 'pdf' ? '/app-icons/pdf.svg' : `/app-icons/files/${r.icon}.svg`}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0"
            />
            <span className="min-w-0 flex-1 truncate font-medium">{r.name}</span>
            <span className={`w-16 shrink-0 text-right tabular-nums ${MUTED}`}>{r.size}</span>
            <span className={`hidden w-14 shrink-0 text-right tabular-nums sm:block ${MUTED}`}>{r.when}</span>
          </li>
        ))}
      </ul>
      <p className={`border-t px-5 py-3.5 text-[13px] md:px-6 ${LINE} ${MUTED}`}>8.4 GB of 100 GB used by your team</p>
    </AppWindow>
  );
}

const DAYS = [
  { day: 'Mon', num: 11 },
  { day: 'Tue', num: 12 },
  { day: 'Wed', num: 13, today: true },
  { day: 'Thu', num: 14 },
  { day: 'Fri', num: 15 },
];
const HOURS = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM'];
const HOUR_PX = 50;
const BLUE = '#155dfc';
const GREEN = '#00875a';
/** `day` is the column, `start` and `length` are hours counted from the first row. */
const EVENTS = [
  { title: 'Team plan', time: '9 – 10 AM', day: 0, start: 0, length: 1, color: BLUE },
  { title: 'Supplier call', time: '1 – 2 PM', day: 0, start: 4, length: 1, color: GREEN },
  { title: 'Harbour kick-off', time: '11 AM – 12:30 PM', day: 1, start: 2, length: 1.5, color: GREEN },
  { title: 'Budget review', time: '10 – 11 AM', day: 2, start: 1, length: 1, color: BLUE },
  { title: 'Intro call', time: '1 – 2 PM', day: 3, start: 4, length: 1, color: GREEN },
  { title: 'Team lunch', time: '12 – 1 PM', day: 4, start: 3, length: 1, color: BLUE },
];

/** The calendar as it looks in Aivory Mail: hour grid, events with their times, and the "now" line. */
export function CalendarMockup() {
  const columns = 'grid grid-cols-[46px_repeat(5,minmax(0,1fr))] md:grid-cols-[60px_repeat(5,minmax(0,1fr))]';
  return (
    <AppWindow
      icon="/app-icons/calendar.svg"
      file="January 2027"
      label="Aivory Calendar showing a working week with meetings and bookings"
      aside={
        <span className={`flex shrink-0 items-center gap-4 text-[13px] ${MUTED}`}>
          <span>Today</span>
          <svg viewBox="0 0 34 14" className="h-3.5 w-[34px]" aria-hidden="true">
            <path d="M7 2 2 7l5 5M27 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="hidden items-center gap-1.5 text-[#0f172a] sm:flex">
            Week
            <svg viewBox="0 0 10 6" className="h-1.5 w-2.5" aria-hidden="true">
              <path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      }
    >
      <div className={`${columns} border-y text-center ${LINE}`}>
        <span />
        {DAYS.map((d) => (
          <span key={d.day} className={`border-l pb-2.5 pt-3 ${LINE}`}>
            <span className={`block text-[11px] uppercase ${d.today ? 'font-semibold text-[#0071e3]' : MUTED}`}>{d.day}</span>
            <span
              className={`mx-auto mt-1 flex h-8 w-8 items-center justify-center rounded-full text-[17px] tabular-nums ${
                d.today ? 'bg-[#0071e3] font-semibold text-white' : ''
              }`}
            >
              {d.num}
            </span>
          </span>
        ))}
      </div>
      <div className={columns}>
        <div>
          {HOURS.map((hour) => (
            <div key={hour} className={`pr-1.5 pt-1.5 text-right text-[11px] tabular-nums md:pr-2.5 ${MUTED}`} style={{ height: HOUR_PX }}>
              {hour}
            </div>
          ))}
        </div>
        {DAYS.map((d, day) => (
          <div key={d.day} className={`relative border-l ${LINE}`}>
            {HOURS.map((hour) => (
              <div key={hour} className={`border-b ${LINE}`} style={{ height: HOUR_PX }} />
            ))}
            {EVENTS.filter((e) => e.day === day).map((e) => (
              <div
                key={e.title}
                className="absolute inset-x-[2px] overflow-hidden rounded-[5px] px-1.5 py-1 text-[11px] leading-[1.35] text-white md:px-2"
                style={{ top: e.start * HOUR_PX + 1, height: e.length * HOUR_PX - 2, background: e.color }}
              >
                <span className="block font-medium md:truncate">{e.title}</span>
                <span className="hidden truncate opacity-85 md:block">{e.time}</span>
              </div>
            ))}
            {d.today && (
              <div className="absolute inset-x-0 h-0.5 bg-[#ef4444]" style={{ top: 3.4 * HOUR_PX }}>
                <span className="absolute -left-1 -top-[3px] h-2 w-2 rounded-full bg-[#ef4444]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </AppWindow>
  );
}

export function PdfMockup() {
  return (
    <AppWindow
      icon="/app-icons/pdf.svg"
      file="Service agreement"
      label="Aivory PDF editor with a highlighted agreement and a signature"
    >
      <div className="flex gap-5 border-b border-[#e6eaf0] px-5 pb-3 text-[13px] text-[#526079] md:gap-7 md:px-6">
        {['Edit text', 'Highlight', 'Draw', 'Sign'].map((tool) => (
          <span key={tool} className={tool === 'Sign' ? 'font-semibold text-[#0f172a]' : undefined}>
            {tool}
          </span>
        ))}
      </div>
      <div className="bg-[#eef3fa] px-5 pt-6 md:px-12 md:pt-9">
        <div className="rounded-t-[12px] bg-white px-6 pb-9 pt-8 text-[#0f1f26] md:px-11">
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
