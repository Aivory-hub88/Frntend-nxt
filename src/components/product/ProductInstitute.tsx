'use client';

import { useState } from 'react';
import AeGlyph, { type GlyphName } from '@/components/home/landing/AeGlyph';

const LEVELS = [
  { n: 1, name: 'Foundation', glyph: 'foundation' as const, line: 'Use AI correctly and check its work', days: '1 day', hours: 6 },
  { n: 2, name: 'Practitioner', glyph: 'practitioner' as const, line: 'Improve one real process', days: '2 days', hours: 12 },
  { n: 3, name: 'Builder', glyph: 'builder' as const, line: 'Build or control a system', days: '3 days', hours: 18 },
];

interface Program {
  id: string;
  name: string;
  glyph: GlyphName;
  line: string;
  levels: { tasks: string[]; result: string }[];
  note?: string;
}

const PROGRAMS: Program[] = [
  {
    id: 'marketing',
    name: 'Marketing',
    glyph: 'marketing',
    line: 'Use AI to produce content, images, video, and campaign reports',
    levels: [
      { tasks: ['Turn one brief into campaign ideas and a key message', 'Make images, short videos, and voice overs', 'Teach AI your brand voice and rules', 'Check and fix results before they go out, including copyright'], result: 'A campaign content set ready to publish' },
      { tasks: ['Plan a content calendar with drafted captions', 'Make ad variations and test which one works', 'Help content show up in search and AI answers', 'Read ad and email results and decide what to change'], result: 'A small campaign with results you can count' },
      { tasks: ['Build a team app that creates on-brand content', 'Build an assistant that checks content before publishing', 'Bring every channel report into one screen'], result: 'A content app the team uses daily' },
    ],
  },
  {
    id: 'sales',
    name: 'Sales',
    glyph: 'sales',
    line: 'Use AI to research clients, write proposals, follow up, and keep the CRM filled',
    levels: [
      { tasks: ['Research a prospect before the meeting', 'Write a proposal and deck for each client', 'Practise answering objections', 'Verify prices, claims, and promises AI wrote'], result: 'A proposal ready to send to a real client' },
      { tasks: ['Clean up client data in the CRM', 'Summarise meetings into the CRM, recorded with consent', 'Draft follow ups that send after approval', 'Decide which prospects to chase first'], result: 'Follow ups running and a filled CRM' },
      { tasks: ['Build an assistant that ranks prospects and says why', 'Build a view of stalled deals', 'Coach reps from call recordings'], result: 'A sales assistant tested on past deals' },
    ],
  },
  {
    id: 'hr',
    name: 'Human Resources',
    glyph: 'people',
    line: 'Use AI for hiring, onboarding, training material, and employee questions',
    levels: [
      { tasks: ['Write job posts and interview questions', 'Make training slides, video, and audio', 'Handle employee data safely under data protection law', 'Check results are fair to every candidate'], result: 'A hiring pack for one position' },
      { tasks: ['Prepare schedules, documents, and access for new hires', 'Find training needs and write quizzes', 'Summarise applications while people decide', 'Review regularly for unfair outcomes'], result: 'A working onboarding flow' },
      { tasks: ['Build an assistant that answers policy questions', 'Draft the company AI use policy', 'Evaluate AI tools before buying them'], result: 'An HR assistant and a draft AI policy' },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    glyph: 'finance',
    line: 'Use AI to read invoices, reconcile, collect receivables, and report',
    levels: [
      { tasks: ['Turn invoices and contracts into tables', 'Find why actuals differ from budget', 'Check AI numbers against formulas and source files', 'Keep confidential financial data inside'], result: 'One period of analysis that ties out' },
      { tasks: ['Match transactions and flag differences', 'Prepare payment reminders that send after approval', 'Merge many files into a monthly report', 'Set who checks and who approves'], result: 'One monthly task that takes less time' },
      { tasks: ['Build a payment matching app', 'Spot unusual transactions', 'Model cash flow across scenarios'], result: 'A finance app tested on another period' },
    ],
  },
  {
    id: 'operations',
    name: 'Operations & Retail',
    glyph: 'operations',
    line: 'Use AI to analyse sales, watch stock, handle complaints, and make promotions',
    levels: [
      { tasks: ['Clean up sales and stock data', 'Compare performance across branches', 'Write procedures for store staff', 'Make posters, product photos, and promo video'], result: 'A branch report and promo material' },
      { tasks: ['Send a weekly summary automatically', 'Warn when stock runs low', 'Sort complaints and route them to the right person', 'Prepare orders for a person to approve'], result: 'A running low stock alert' },
      { tasks: ['Build a stock view for every branch', 'Build an assistant that suggests restock amounts', 'Compare suggestions with real decisions'], result: 'A tested stock app' },
    ],
  },
  {
    id: 'awareness',
    name: 'Security Awareness',
    glyph: 'shield',
    line: 'Spot AI-powered scams and use AI safely',
    levels: [
      { tasks: ['Recognise AI-written phishing', 'Recognise fake voice and video', 'Confirm money or data requests through a second channel', 'Know what never goes into an AI tool', 'Report anything suspicious'], result: 'Passing a scam simulation' },
    ],
    note: 'For every employee. One day, no levels',
  },
  {
    id: 'cyber',
    name: 'Cyber Security',
    glyph: 'lock',
    line: 'Use AI to monitor threats and handle incidents, then secure AI systems',
    levels: [
      { tasks: ['Triage alerts and summarise logs', 'Draft incident reports', 'Check whether AI conclusions are right', 'Choose which log data is safe to share'], result: 'One practice incident handled end to end' },
      { tasks: ['Draft detection rules', 'Write response steps that need approval', 'Measure false alarms and missed threats'], result: 'Tested detection rules' },
      { tasks: ['Look for weaknesses in AI apps, guided by OWASP and MITRE ATLAS', 'Limit what an AI agent may do', 'Test prompt injection in an isolated lab', 'Set owners, logs, and response'], result: 'A security report for one AI app' },
    ],
    note: 'For IT and security teams with security basics. Practice runs in an isolated lab',
  },
];

const WORKSHOPS: { glyph: GlyphName; title: string; text: string; who: string }[] = [
  { glyph: 'leadership', title: 'Make AI Make Sense', text: 'What AI can and cannot do, and which work in your company to start with', who: 'Leadership' },
  { glyph: 'code', title: 'Vibe Coding', text: 'Describe a small internal tool in plain language and build a working first version', who: 'No coding background' },
  { glyph: 'flow', title: 'AI Automation & Agents', text: 'Turn one repetitive task into a flow that waits for a person to approve', who: 'Any team' },
  { glyph: 'media', title: 'Image, Video & Audio', text: 'Produce a short campaign asset and check rights and quality before it goes out', who: 'Content and marketing' },
];

const TOPICS = [
  'Vibe coding', 'Agentic AI', 'AI automation', 'Prompting & context', 'Connectors & MCP',
  'Image, video & audio generation', 'Data analysis with AI', 'AI governance & data protection',
  'Security awareness', 'AI for security operations', 'AI application security', 'Design engineering',
];

const STEPS: { glyph: GlyphName; title: string; text: string }[] = [
  { glyph: 'researcher', title: 'Assessment', text: 'Participants fill in an online survey, and we shape the material from it' },
  { glyph: 'apps', title: 'Setup', text: 'Accounts, app permissions, and practice data are agreed with your IT team' },
  { glyph: 'people', title: 'Class', text: 'On site or online, working on your team’s own tasks' },
  { glyph: 'review', title: 'Follow through', text: 'Levels 2 and 3 include 30 days of weekly clinics' },
];

const CARD =
  'rounded-[24px] border border-black/[0.07] bg-white/85 p-7 shadow-[0_20px_44px_-24px_rgba(15,23,42,0.12)]';
const EYEBROW = 'text-[12px] font-bold uppercase tracking-[0.14em] text-[#0f1f26]/60';
const H2 = 'mt-3 text-[32px] font-light leading-[1.16] tracking-[-0.025em] md:text-[40px]';
const WRAP = 'mx-auto max-w-[1480px] px-6 md:px-12 lg:px-24';

export function ProductInstitute() {
  const [active, setActive] = useState(PROGRAMS[0].id);

  return (
    <div
      className="bg-[#f5f6f7] text-[#0f1f26]"
      style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
    >
      <section id="levels" className="scroll-mt-36 pt-12 md:pt-16">
        <div className={WRAP}>
          <p className={EYEBROW}>Learning path</p>
          <h2 className={H2}>Three levels, one step at a time</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEVELS.map((l) => (
              <article key={l.n} className={CARD}>
                <AeGlyph name={l.glyph} className="!mb-5 !h-14 !w-14 !rounded-[17px]" />
                <p className={EYEBROW}>Level {l.n}</p>
                <h3 className="mt-3 text-[26px] font-light tracking-[-0.025em]">{l.name}</h3>
                <p className="mt-2 text-[15px] font-light leading-[1.6] text-[#0f1f26]/70">{l.line}</p>
                <div className="mt-6 flex gap-[3px]" aria-hidden="true">
                  {Array.from({ length: 18 }, (_, i) => (
                    <span key={i} className={`h-4 flex-1 rounded-[3px] ${i < l.hours ? 'bg-[#2563f0]' : 'bg-black/[0.07]'}`} />
                  ))}
                </div>
                <p className="mt-3 text-[13px] font-medium text-[#0f1f26]/70">
                  {l.days} · {l.hours} class hours
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="scroll-mt-36 pt-16 md:pt-24">
        <div className={WRAP}>
          <p className={EYEBROW}>Programs</p>
          <h2 className={H2}>Pick the program for your team</h2>
          <div role="tablist" aria-label="Training programs" className="mt-8 flex flex-wrap gap-2.5">
            {PROGRAMS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={active === p.id}
                aria-controls={`panel-${p.id}`}
                onClick={() => setActive(p.id)}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full border py-2 pl-2 pr-4 text-[14px] font-medium transition-colors ${
                  active === p.id
                    ? 'border-[#0f1f26] bg-[#0f1f26] text-white'
                    : 'border-black/[0.08] bg-white/85 text-[#0f1f26]/80 hover:border-black/20'
                }`}
              >
                <AeGlyph name={p.glyph} className="!h-8 !w-8 !rounded-[10px] shrink-0" />
                {p.name}
              </button>
            ))}
          </div>

          {/* every panel stays in the HTML so search engines read all programs */}
          {PROGRAMS.map((p) => (
            <div key={p.id} id={`panel-${p.id}`} role="tabpanel" aria-labelledby={`tab-${p.id}`} hidden={active !== p.id}>
              <p className="mt-8 text-[19px] font-light leading-[1.5]">{p.line}</p>
              {p.note && <p className="mt-2 text-[14px] text-[#0f1f26]/60">{p.note}</p>}
              <div className={`mt-6 grid grid-cols-1 gap-6 ${p.levels.length > 1 ? 'lg:grid-cols-3' : 'max-w-xl'}`}>
                {p.levels.map((level, i) => (
                  <article key={i} className={`${CARD} flex flex-col`}>
                    <div className="flex items-center gap-3">
                      <AeGlyph
                        name={p.levels.length > 1 ? LEVELS[i].glyph : p.glyph}
                        className="!h-11 !w-11 !rounded-[14px] shrink-0"
                      />
                      <p className={`${EYEBROW} m-0`}>
                        {p.levels.length > 1 ? `Level ${i + 1} · ${LEVELS[i].name}` : '1 day · 6 class hours'}
                      </p>
                    </div>
                    <ul className="mt-5 flex flex-1 list-none flex-col gap-3 p-0">
                      {level.tasks.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-[14.5px] font-light text-[#0f1f26]/80">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3a63ff]/70" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-3 border-t border-black/[0.07] pt-5">
                      <AeGlyph name="done" className="!h-9 !w-9 !rounded-[11px] shrink-0" />
                      <p className="m-0 text-[13.5px] font-medium">{level.result}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="workshops" className="scroll-mt-36 pt-16 md:pt-24">
        <div className={WRAP}>
          <p className={EYEBROW}>Workshops</p>
          <h2 className={H2}>One topic, one half day</h2>
          <p className="mt-3 text-[15px] font-light text-[#0f1f26]/70">
            3 class hours each, no prerequisites. A good way to start before joining a level
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKSHOPS.map((w) => (
              <article key={w.title} className={`${CARD} flex flex-col`}>
                <AeGlyph name={w.glyph} className="!h-14 !w-14 !rounded-[17px]" />
                <h3 className="mt-5 text-[20px] font-medium tracking-[-0.015em]">{w.title}</h3>
                <p className="mt-2 flex-1 text-[14.5px] font-light leading-[1.6] text-[#0f1f26]/70">{w.text}</p>
                <p className="mt-5 border-t border-black/[0.07] pt-4 text-[13px] font-medium">{w.who}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-36 pt-16 md:pt-24">
        <div className={WRAP}>
          <p className={EYEBROW}>How it works</p>
          <h2 className={H2}>From assessment to certificate</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <article key={step.title} className={CARD}>
                <AeGlyph name={step.glyph} className="!h-11 !w-11 !rounded-[14px]" />
                <h3 className="mt-5 text-[19px] font-medium tracking-[-0.015em]">{step.title}</h3>
                <p className="mt-2 text-[14.5px] font-light leading-[1.6] text-[#0f1f26]/70">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="certificate" className="scroll-mt-36 pt-6">
        <div className={WRAP}>
          <article className={`${CARD} flex flex-col gap-6 md:flex-row md:items-center`}>
            <AeGlyph name="check" className="!h-14 !w-14 !rounded-[17px] shrink-0" />
            <div>
              <h2 className="text-[24px] font-light tracking-[-0.02em]">Certificate of completion</h2>
              <p className="mt-2 max-w-3xl text-[15px] font-light leading-[1.65] text-[#0f1f26]/70">
                Given to participants who attend in full and pass the review of their final work. It records
                completion of the program and is not a professional certification
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="topics" className="scroll-mt-36 pt-16 md:pt-24">
        <div className={WRAP}>
          <p className={EYEBROW}>Directory</p>
          <h2 className={H2}>Topics covered across programs</h2>
          <ul className="mt-8 grid list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((t) => (
              <li key={t} className="border-t border-black/[0.08] py-4 text-[17px] font-light">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
