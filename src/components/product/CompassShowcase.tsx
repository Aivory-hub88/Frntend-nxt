/* eslint-disable @next/next/no-img-element */
/*
 * The picture on the Compass page: the Home screen and one answer from Ask
 * Compass, on the same floral art as the pricing cards. Every figure is made up,
 * and they add up: the seven days total $5,240 over 128 orders.
 */
const DAYS = [
  { day: 'Mon', value: 610 },
  { day: 'Tue', value: 720 },
  { day: 'Wed', value: 665 },
  { day: 'Thu', value: 760 },
  { day: 'Fri', value: 735 },
  { day: 'Sat', value: 930 },
  { day: 'Sun', value: 820 },
];
const TOP = 1000;
const x = (i: number) => (i / (DAYS.length - 1)) * 100;
const y = (value: number) => 100 - (value / TOP) * 100;
const LINE = DAYS.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.value)}`).join(' ');
const SERIES = '#4a22d6';

const TILES = [
  { label: 'Revenue', value: '$5,240', note: '▲ 12% on last week' },
  { label: 'Orders', value: '128', note: '▲ 9 more' },
  { label: 'Average order', value: '$40.94', note: '▲ 4%' },
];

export function CompassShowcase() {
  return (
    <div
      role="img"
      aria-label="Illustration with sample figures: Aivory Compass shows revenue of $5,240 over 7 days, 71% of the month's target, what needs attention, and answers why revenue is up"
      className="rounded-[28px] bg-[#3f4a86] bg-cover bg-center p-3 sm:p-7"
      style={{ backgroundImage: "url('/landing/pricing/flora/plan-enterprise-lite.webp')" }}
    >
      <div aria-hidden="true" className="text-[#0f172a]">
        <div className="rounded-[20px] bg-white p-4 shadow-[0_32px_60px_-28px_rgba(10,12,40,0.6)] sm:p-6">
          <div className="flex items-center gap-2.5">
            <img src="/app-icons/compass.svg?v=2" alt="" width={28} height={28} className="h-7 w-7" />
            <span className="text-[15px] font-semibold">Home</span>
            <span className="ml-auto text-[12px] text-[#64748b]">Last 7 days · sample data</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {TILES.map((tile) => (
              <div key={tile.label} className="rounded-[14px] bg-[#f5f6f8] p-3">
                <p className="text-[11px] text-[#64748b] sm:text-[12px]">{tile.label}</p>
                <p className="mt-1 text-[19px] font-semibold tracking-[-0.02em] sm:text-[26px]">{tile.value}</p>
                <p className="mt-0.5 text-[10.5px] font-medium text-[#067647] sm:text-[12px]">{tile.note}</p>
              </div>
            ))}
          </div>

          <div className="relative mt-5 h-[128px]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
              {[0, 50, 100].map((g) => (
                <line key={g} x1="0" x2="100" y1={g} y2={g} stroke="#eceef2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              ))}
              <path d={`${LINE} L100,100 L0,100 Z`} fill={SERIES} opacity="0.1" />
              <path d={LINE} fill="none" stroke={SERIES} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white"
              style={{ left: `${x(5)}%`, top: `${y(DAYS[5].value)}%`, background: SERIES }}
            />
            <span
              className="absolute -translate-x-1/2 -translate-y-[170%] whitespace-nowrap text-[12px] font-semibold"
              style={{ left: `${x(5)}%`, top: `${y(DAYS[5].value)}%` }}
            >
              $930
            </span>
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-[#94a3b8]">
            {DAYS.map((d) => (
              <span key={d.day}>{d.day}</span>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[14px] border border-[#e8eaef] p-3.5">
              <p className="flex justify-between text-[12.5px]">
                <span>This month’s target</span>
                <b>71%</b>
              </p>
              <div className="mt-2.5 h-2 rounded-full bg-[#ece9fb]">
                <div className="h-2 w-[71%] rounded-full" style={{ background: SERIES }} />
              </div>
              <p className="mt-2 text-[11.5px] text-[#64748b]">$14,200 of $20,000</p>
            </div>
            <div className="rounded-[14px] border border-[#e8eaef] p-3.5 text-[12.5px]">
              <p className="text-[#64748b]">Needs attention</p>
              <p className="mt-2 flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#f59e0b]" />6 orders unpaid after 14 days
              </p>
              <p className="mt-1.5 flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#e5484d]" />
                Bandung revenue down 23%
              </p>
            </div>
          </div>
        </div>

        <div className="relative -mt-3 ml-auto w-[92%] rounded-[18px] bg-white p-4 shadow-[0_28px_50px_-22px_rgba(10,12,40,0.65)] ring-1 ring-black/5 sm:-mt-5 sm:w-[78%] sm:p-5">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#64748b]">Ask Compass</p>
          <p className="mt-2 text-[15px] font-semibold">Why is revenue up this week?</p>
          <div className="mt-2.5 flex gap-2.5">
            <img src="/app-icons/compass.svg?v=2" alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
            <p className="text-[13.5px] leading-[1.55] text-[#334155]">
              Revenue is up <b>12%</b> on the week before. Saturday was the best day at <b>$930</b>. Keep an eye on
              Bandung, down 23% in 30 days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
