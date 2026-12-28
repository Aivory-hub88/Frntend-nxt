/* A small picture of the Home page of Aivory Compass, with made-up numbers. */
const DAYS = [46, 58, 52, 64, 61, 78, 72];

export default function CompassMockup() {
  return (
    <div
      role="img"
      aria-label="Aivory Compass showing sample figures: revenue for the last 7 days, this month against its target, and what needs attention"
      className="rounded-[22px] bg-white p-5 text-[#0f172a] shadow-[0_18px_50px_-24px_rgba(15,23,42,0.35)] ring-1 ring-black/5"
    >
      <p className="text-[12px] text-[#64748b]">Revenue, last 7 days (sample)</p>
      <p className="mt-1 text-[28px] font-semibold tracking-[-0.02em]">Rp84,2 jt</p>
      <p className="text-[13px] text-[#475569]">12% more than the 7 days before</p>
      <div className="mt-4 flex h-[86px] items-end gap-2">
        {DAYS.map((h, i) => (
          <span key={i} className="flex-1 rounded-t-[6px] bg-[#4a22d6]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-5 border-t border-black/10 pt-4">
        <div className="flex justify-between text-[13px]">
          <span>This month against target</span>
          <b>71%</b>
        </div>
        <div className="mt-2 h-2 rounded-full bg-[#eef0f4]">
          <div className="h-2 w-[71%] rounded-full bg-[#0a74ff]" />
        </div>
      </div>
      <div className="mt-5 border-t border-black/10 pt-4 text-[13px] leading-[1.9]">
        <p className="text-[#64748b]">Needs attention</p>
        <p>6 orders not paid after 14 days</p>
        <p>Revenue from Bandung fell 23% in 30 days</p>
      </div>
    </div>
  );
}
