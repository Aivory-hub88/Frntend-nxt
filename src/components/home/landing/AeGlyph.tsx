import s from './landing.module.css';

// App-icon style glyphs (user refs 2026-11-30): a flat colour squircle (CSS) with
// filled shapes in layers, a solid accent behind and a frosted white one in front.
// Drawn on a 48-unit square. No gradient ids, so repeats are safe.
const W = '#fff';

const GLYPHS = {
  mail: {
    tone: 'blue',
    art: (
      <>
        <rect x="14" y="9" width="20" height="18" rx="3" fill="#ffc83d" />
        <path d="M9 19.5c0-2.2 2.4-3.5 4.200-2.3L24 24.500l10.800-7.300c1.8-1.2 4.200.1 4.200 2.3V34a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill={W} fillOpacity=".92" />
      </>
    ),
  },
  spark: {
    tone: 'green',
    art: (
      <>
        <path d="M21 9c1.700 9 4.800 12.200 13.500 14-8.700 1.800-11.800 5-13.500 14-1.700-9-4.800-12.200-13.500-14C16.200 21.200 19.300 18 21 9z" fill={W} fillOpacity=".95" />
        <path d="M34 27c.8 4.400 2.300 5.900 6.500 6.800-4.200.9-5.7 2.400-6.500 6.700-.8-4.300-2.3-5.800-6.500-6.700 4.200-.9 5.7-2.4 6.500-6.8z" fill="#d6ff7a" />
      </>
    ),
  },
  match: {
    tone: 'white',
    art: (
      <>
        <rect x="9" y="8" width="21" height="26" rx="4.500" fill="#2f6bf5" />
        <rect x="18" y="14" width="21" height="26" rx="4.500" fill="#6cc4ff" fillOpacity=".82" />
        <path d="M23 27.500l4 4 7-8" fill="none" stroke={W} strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  branch: {
    tone: 'amber',
    art: (
      <>
        <path d="M24 36V27L14.500 15.500M24 27l9.500-11.500" fill="none" stroke={W} strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="15" r="6" fill={W} />
        <circle cx="34" cy="15" r="6" fill={W} />
        <circle cx="24" cy="35" r="6" fill={W} />
      </>
    ),
  },
  chat: {
    tone: 'green',
    art: (
      <>
        <path d="M9 14a5 5 0 0 1 5-5h13a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H16l-7 5z" fill={W} />
        <path d="M17 23a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v17l-7-5H22a5 5 0 0 1-5-5z" fill={W} fillOpacity=".66" />
      </>
    ),
  },
  check: {
    tone: 'grey',
    art: (
      <>
        <circle cx="24" cy="24" r="15" fill={W} fillOpacity=".92" />
        <path d="M17 24.500l5 5 9.500-10.500" fill="none" stroke="#8d95a3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  done: {
    tone: 'green',
    art: (
      <>
        <circle cx="24" cy="24" r="15" fill={W} fillOpacity=".94" />
        <path d="M17 24.500l5 5 9.500-10.500" fill="none" stroke="#17c270" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  doc: {
    tone: 'white',
    art: (
      <>
        <rect x="11" y="8" width="26" height="24" rx="4" fill="#ff5a4f" />
        <rect x="11" y="14" width="26" height="22" rx="4" fill="#ffc83d" />
        <rect x="11" y="20" width="26" height="20" rx="4" fill="#2f6bf5" />
        <rect x="17" y="27" width="14" height="3" rx="1.500" fill={W} />
        <rect x="17" y="33" width="9" height="3" rx="1.500" fill={W} fillOpacity=".7" />
      </>
    ),
  },
  eye: {
    tone: 'blue',
    art: (
      <>
        <path d="M6 24c4.500-8 10.500-12 18-12s13.500 4 18 12c-4.500 8-10.500 12-18 12S10.500 32 6 24z" fill={W} fillOpacity=".92" />
        <circle cx="24" cy="24" r="8" fill="#1e2a44" />
        <circle cx="27" cy="21" r="2.600" fill={W} />
      </>
    ),
  },
  plan: {
    tone: 'amber',
    art: (
      <>
        <rect x="10" y="9" width="28" height="31" rx="5" fill={W} fillOpacity=".94" />
        <path d="M28 9h6v13l-3-2.600-3 2.600z" fill="#ff5a4f" />
        <path d="M16 29l4 4 9-9.500" fill="none" stroke="#f0a400" strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  flow: {
    tone: 'white',
    art: (
      <>
        <path d="M19 15h8a5 5 0 0 1 5 5v8" fill="none" stroke="#c3c9d4" strokeWidth="3" strokeLinecap="round" />
        <rect x="8" y="8" width="17" height="17" rx="5" fill="#2f6bf5" />
        <rect x="23" y="23" width="17" height="17" rx="5" fill="#1fce7b" fillOpacity=".9" />
      </>
    ),
  },
  shield: {
    tone: 'teal',
    art: (
      <>
        <path d="M24 7l15 5v11c0 9-5.800 15-15 18-9.200-3-15-9-15-18V12z" fill={W} fillOpacity=".93" />
        <path d="M16.500 24l5.500 5.500 10-11" fill="none" stroke="#17bd96" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
} as const;

export type GlyphName = keyof typeof GLYPHS;

export default function AeGlyph({ name, className }: { name: GlyphName; className: string }) {
  const g = GLYPHS[name];
  return (
    <span className={`${s.glyph} ${className}`} data-tone={g.tone} aria-hidden="true">
      <svg viewBox="0 0 48 48">{g.art}</svg>
    </span>
  );
}
