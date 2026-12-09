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
  // The current Cervo face (ring + two eyes), same paths as the launch thumbnail.
  cervo: {
    tone: 'cervo',
    art: (
      <g fill={W} transform="scale(0.70588) translate(-628.4 -50.1)">
        <path d="M647.4,92.1c2.3,2.7,4.3,4.1,6.5,4.9s5.3,1.7,8.5,1.7,6.1-.6,8.6-1.7c2.4-1.1,4.4-2.8,5.7-5,1.4-2.2,2.1-4.8,2.1-7.9h0c0-3.1-.7-5.8-2.1-7.9s-3.3-3.8-5.8-5c-2.5-1.1-5.3-1.9-8.6-1.7-9.4.7-3.5,11.2-8.6,8.5-8.5-6.2-3.4-11.3-3.4-11.3,3.3-3.4,12-3.8,12-3.8,4.8,0,9.1.9,12.8,2.6s6.5,4.2,8.6,7.3,3.1,6.9,3.1,11.2h0c0,4.4-1,8.1-3.1,11.3-2.1,3.1-4.9,5.6-8.6,7.3s-7.9,2.6-12.7,2.6-9.1-.9-12.7-2.6-6.5-4.2-8.6-7.3c-2.1-3.1-3.1-6.9-3.1-11.2h0c0-4.4,1-8.1,3.1-11.2,0,0,3.3-5.1,6.9-7.5-5.5,9.3-3.9,19-3.9,19,0,0,.9,4.7,3.3,7.6Z" />
        <path d="M668.6,79.8c-2.7,0-4.8,2.7-4.8,5.9,1,.5,2.3.9,4,.9,0,0-2.1.2-3.8.8.6,2.6,2.4,4.4,4.6,4.4s4.8-2.7,4.8-6-2.2-6-4.8-6Z" />
        <path d="M656,79.8c2.7,0,4.8,2.7,4.8,5.9-1,.5-2.3.9-4,.9,0,0,2.1.2,3.8.8-.6,2.6-2.4,4.4-4.6,4.4s-4.8-2.7-4.8-6c0-3.3,2.2-6,4.8-6Z" />
      </g>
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
  finance: {
    tone: 'green',
    art: (
      <>
        <circle cx="24" cy="24" r="15" fill={W} fillOpacity=".94" />
        <path d="M29 18.500c-1-2-3-2.800-5.200-2.800-2.800 0-4.800 1.500-4.800 3.800 0 5.500 10.500 2.800 10.500 8.600 0 2.500-2.300 4.200-5.400 4.200-2.600 0-4.700-1.100-5.600-3.200M24 12.500v3M24 32.500v3" fill="none" stroke="#17c270" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  sales: {
    tone: 'blue',
    art: (
      <>
        <rect x="9" y="28" width="8" height="12" rx="3" fill={W} fillOpacity=".55" />
        <rect x="20" y="22" width="8" height="18" rx="3" fill={W} fillOpacity=".75" />
        <rect x="31" y="15" width="8" height="25" rx="3" fill={W} />
        <path d="M10 20l9-8 6 4 11-9" fill="none" stroke="#ffd25a" strokeWidth="3.200" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  operations: {
    tone: 'grey',
    art: (
      <>
        <rect x="9" y="12" width="30" height="9" rx="4.500" fill={W} fillOpacity=".6" />
        <rect x="9" y="27" width="30" height="9" rx="4.500" fill={W} fillOpacity=".6" />
        <circle cx="31" cy="16.500" r="7" fill={W} />
        <circle cx="17" cy="31.500" r="7" fill={W} />
      </>
    ),
  },
  support: {
    tone: 'teal',
    art: (
      <>
        <path d="M11 27v-4a13 13 0 0 1 26 0v4" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" />
        <rect x="7" y="23" width="10" height="15" rx="5" fill={W} />
        <rect x="31" y="23" width="10" height="15" rx="5" fill={W} />
        <path d="M36 37c-1 3-4 4.500-9 4.500" fill="none" stroke={W} strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  people: {
    tone: 'amber',
    art: (
      <>
        <circle cx="31" cy="18" r="6" fill={W} fillOpacity=".62" />
        <path d="M22 39c0-7 4-11 9-11s9 4 9 11z" fill={W} fillOpacity=".62" />
        <circle cx="19" cy="16" r="7.500" fill={W} />
        <path d="M7 39c0-8.500 5.300-13 12-13s12 4.500 12 13z" fill={W} />
      </>
    ),
  },
  procurement: {
    tone: 'white',
    art: (
      <>
        <path d="M24 8l15 7.500-15 7.500-15-7.500z" fill="#ffc83d" />
        <path d="M9 15.500L24 23v18L9 33.500z" fill="#f09a1a" />
        <path d="M39 15.500L24 23v18l15-7.500z" fill="#f8ab17" fillOpacity=".85" />
      </>
    ),
  },
  marketing: {
    tone: 'violet',
    art: (
      <>
        <path d="M12 20h8l16-10v28L20 28h-8a4 4 0 0 1-4-4 4 4 0 0 1 4-4z" fill={W} fillOpacity=".95" />
        <path d="M15 28h7l3 11a3 3 0 0 1-6 1z" fill={W} fillOpacity=".66" />
        <path d="M40 19a7 7 0 0 1 0 10" fill="none" stroke={W} strokeWidth="3.200" strokeLinecap="round" />
      </>
    ),
  },
  researcher: {
    tone: 'blue',
    art: (
      <>
        <path d="M29 29l10 10" fill="none" stroke={W} strokeWidth="6" strokeLinecap="round" />
        <circle cx="21" cy="21" r="13" fill={W} fillOpacity=".95" />
        <path d="M15 25v-3M21 25v-8M27 25v-5" fill="none" stroke="#2563f0" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  analytics: {
    tone: 'white',
    art: (
      <>
        <circle cx="22" cy="26" r="15" fill="#2f6bf5" />
        <path d="M26 22V7a15 15 0 0 1 15 15z" fill="#1fce7b" />
        <circle cx="22" cy="26" r="6" fill={W} />
      </>
    ),
  },
  globe: {
    tone: 'blue',
    art: (
      <>
        <circle cx="24" cy="24" r="15" fill={W} fillOpacity=".95" />
        <path d="M9 24h30M24 9c-10 9-10 21 0 30M24 9c10 9 10 21 0 30" fill="none" stroke="#2563f0" strokeWidth="2.600" strokeLinecap="round" />
      </>
    ),
  },
  file: {
    tone: 'amber',
    art: (
      <>
        <path d="M13 12a4 4 0 0 1 4-4h12l8 8v20a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill={W} fillOpacity=".95" />
        <path d="M29 8l8 8h-8z" fill="#ffe3a1" />
        <path d="M19 24h12M19 31h8" fill="none" stroke="#f0a400" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  apps: {
    tone: 'white',
    art: (
      <>
        <rect x="9" y="9" width="14" height="14" rx="4.500" fill="#2f6bf5" />
        <rect x="25" y="9" width="14" height="14" rx="7" fill="#ffc83d" />
        <rect x="9" y="25" width="14" height="14" rx="4.500" fill="#1fce7b" />
        <rect x="25" y="25" width="14" height="14" rx="4.500" fill="#ff5a4f" />
      </>
    ),
  },
  mcp: {
    tone: 'blue',
    art: (
      <>
        <path d="M24 34v9" fill="none" stroke={W} strokeOpacity=".65" strokeWidth="4.500" strokeLinecap="round" />
        <rect x="16" y="6" width="5" height="13" rx="2.500" fill={W} fillOpacity=".7" />
        <rect x="27" y="6" width="5" height="13" rx="2.500" fill={W} fillOpacity=".7" />
        <path d="M11 18a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v5a13 13 0 0 1-26 0z" fill={W} />
        <circle cx="24" cy="24" r="4" fill="#2563f0" />
      </>
    ),
  },
  a2a: {
    tone: 'ink',
    art: (
      <>
        <path d="M15 14c8-7 18-4 20 5M33 34c-8 7-18 4-20-5" fill="none" stroke={W} strokeOpacity=".55" strokeWidth="3.200" strokeLinecap="round" />
        <circle cx="14" cy="22" r="8" fill="#4a90ff" />
        <circle cx="34" cy="26" r="8" fill="#35d98b" />
      </>
    ),
  },
  mention: {
    tone: 'blue',
    art: (
      <>
        <circle cx="24" cy="24" r="6.500" fill={W} />
        <path d="M30.500 17.500V27a4.500 4.500 0 0 0 9 0v-3a15.500 15.500 0 1 0-6.500 12.600" fill="none" stroke={W} strokeWidth="3.600" strokeLinecap="round" />
      </>
    ),
  },
  review: {
    tone: 'amber',
    art: (
      <>
        <rect x="10" y="8" width="23" height="30" rx="5" fill={W} fillOpacity=".95" />
        <path d="M16 17h11M16 24h7" fill="none" stroke="#f0a400" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="32" r="9" fill="#17c270" />
        <path d="M28 32l3 3 5-6" fill="none" stroke={W} strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  gdpr: {
    tone: 'blue',
    art: (
      <>
        <circle cx="40.0" cy="24.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="37.9" cy="32.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="32.0" cy="37.9" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="24.0" cy="40.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="16.0" cy="37.9" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="10.1" cy="32.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="8.0" cy="24.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="10.1" cy="16.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="16.0" cy="10.1" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="24.0" cy="8.0" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="32.0" cy="10.1" r="1.900" fill={W} fillOpacity=".8" />
        <circle cx="37.9" cy="16.0" r="1.900" fill={W} fillOpacity=".8" />
        <path d="M18 24.500l4.500 4.500 8-9" fill="none" stroke={W} strokeWidth="3.800" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  lock: {
    tone: 'green',
    art: (
      <>
        <path d="M16 23v-6a8 8 0 0 1 16 0v6" fill="none" stroke={W} strokeOpacity=".7" strokeWidth="4.500" strokeLinecap="round" />
        <rect x="11" y="21" width="26" height="20" rx="6" fill={W} />
        <circle cx="24" cy="29" r="3.500" fill="#17c270" />
        <path d="M24 30v5" stroke="#17c270" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  nologs: {
    tone: 'violet',
    art: (
      <>
        <rect x="12" y="8" width="24" height="32" rx="5" fill={W} fillOpacity=".92" />
        <path d="M18 17h12M18 24h12M18 31h7" fill="none" stroke="#b6a1f5" strokeWidth="3" strokeLinecap="round" />
        <path d="M9 39L39 9" fill="none" stroke="#7650e6" strokeWidth="7" strokeLinecap="round" />
        <path d="M9 39L39 9" fill="none" stroke={W} strokeWidth="3.200" strokeLinecap="round" />
      </>
    ),
  },
  private: {
    tone: 'teal',
    art: (
      <>
        <path d="M24 7l15 5v11c0 9-5.800 15-15 18-9.200-3-15-9-15-18V12z" fill={W} fillOpacity=".93" />
        <circle cx="24" cy="21" r="5" fill="#14bd98" />
        <path d="M21.500 23h5l1.500 9h-8z" fill="#14bd98" />
      </>
    ),
  },
  yes: {
    tone: 'green',
    art: (
      <>
        <path d="M13 25l7.500 7.500L35 17" fill="none" stroke={W} strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  partly: {
    tone: 'amber',
    art: (
      <>
        <circle cx="24" cy="24" r="14" fill={W} fillOpacity=".5" />
        <path d="M24 10a14 14 0 0 1 0 28z" fill={W} />
      </>
    ),
  },
  no: {
    tone: 'white',
    art: (
      <>
        <path d="M15 24h18" fill="none" stroke="#a3abb8" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  included: {
    tone: 'white',
    art: (
      <>
        <path d="M13 25l7.500 7.500L35 17" fill="none" stroke="#2563f0" strokeWidth="5.500" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  // Chocolate chip cookie: baked rim, lighter dough, dark chips
  cookie: {
    tone: 'blue',
    art: (
      <>
        <path d="M22 10a15 15 0 1 0 16 16 6.500 6.500 0 0 1-8-6.500 7 7 0 0 1-8-9.500z" fill="#c98a45" />
        <path d="M22 10a15 15 0 1 0 16 16 6.500 6.500 0 0 1-8-6.500 7 7 0 0 1-8-9.500z" fill="#e9b56c" transform="translate(2.300 2.500) scale(0.9)" />
        <g fill="#5b2f1a">
          <ellipse cx="16.500" cy="20" rx="3.200" ry="2.800" transform="rotate(-20 16.500 20)" />
          <ellipse cx="18" cy="32.500" rx="3.600" ry="3.100" transform="rotate(15 18 32.500)" />
          <ellipse cx="28.500" cy="30.500" rx="3" ry="2.600" transform="rotate(-10 28.500 30.500)" />
          <circle cx="23" cy="25" r="1.700" />
          <circle cx="12.500" cy="27.500" r="1.500" />
          <circle cx="25.500" cy="36" r="1.400" />
        </g>
        <circle cx="33" cy="12" r="3.200" fill="#e9b56c" />
        <circle cx="33.500" cy="11.500" r="1.100" fill="#5b2f1a" />
        <circle cx="39.500" cy="18" r="2" fill="#c98a45" />
      </>
    ),
  },
  // Aivory Institute: three levels, then workshop topics
  foundation: {
    tone: 'blue',
    art: (
      <>
        <rect x="14" y="8" width="20" height="14" rx="3" fill="#ffc83d" />
        <path d="M8 16c6-2.500 11.500-1.500 15 1.500V40c-3.500-3-9-4-15-1.500z" fill={W} />
        <path d="M40 16c-6-2.500-11.500-1.500-15 1.500V40c3.500-3 9-4 15-1.500z" fill={W} fillOpacity=".72" />
      </>
    ),
  },
  practitioner: {
    tone: 'amber',
    art: (
      <>
        <circle cx="22" cy="26" r="15" fill={W} fillOpacity=".55" />
        <circle cx="22" cy="26" r="9" fill={W} />
        <circle cx="22" cy="26" r="3.500" fill="#f0a21c" />
        <path d="M22 26L36 12" fill="none" stroke="#2f6bf5" strokeWidth="3.500" strokeLinecap="round" />
        <path d="M33 8l1 6 6 1 3-5-4 .5-.5-4z" fill="#2f6bf5" />
      </>
    ),
  },
  builder: {
    tone: 'violet',
    art: (
      <>
        <rect x="17" y="8" width="14" height="14" rx="3.500" fill="#ffc83d" />
        <rect x="8.500" y="24" width="15" height="15" rx="3.500" fill={W} />
        <rect x="24.500" y="24" width="15" height="15" rx="3.500" fill={W} fillOpacity=".68" />
      </>
    ),
  },
  leadership: {
    tone: 'ink',
    art: (
      <>
        <circle cx="24" cy="24" r="16" fill={W} fillOpacity=".94" />
        <path d="M31.500 16.500L27 27l-6-6z" fill="#ff5a4f" />
        <path d="M16.500 31.500L21 21l6 6z" fill="#9aa3b2" />
      </>
    ),
  },
  code: {
    tone: 'teal',
    art: (
      <>
        <rect x="7" y="10" width="34" height="28" rx="5" fill={W} fillOpacity=".94" />
        <path d="M19 19l-6 5.500 6 5.500M29 19l6 5.500-6 5.500" fill="none" stroke="#1f9d8b" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  media: {
    tone: 'violet',
    art: (
      <>
        <rect x="13" y="8" width="26" height="22" rx="4.500" fill="#ffc83d" />
        <rect x="8" y="16" width="28" height="23" rx="4.500" fill={W} fillOpacity=".92" />
        <path d="M18.500 22v11l9.500-5.500z" fill="#6f55e0" />
      </>
    ),
  },
  // Use-case category icons (samples): logistics truck, mining ridge with a gem.
  logistics: {
    tone: 'blue',
    art: (
      <>
        <rect x="6" y="13" width="23" height="19" rx="3.500" fill="#ffc83d" />
        <path d="M27 19h8.500l6 6.500V32a2.500 2.500 0 0 1-2.500 2.500H27z" fill={W} fillOpacity=".95" />
        <circle cx="16" cy="35" r="4.800" fill="#1e2a44" />
        <circle cx="16" cy="35" r="1.700" fill={W} />
        <circle cx="35" cy="35" r="4.800" fill="#1e2a44" />
        <circle cx="35" cy="35" r="1.700" fill={W} />
      </>
    ),
  },
  mining: {
    tone: 'ink',
    art: (
      <>
        <path d="M22 39L33.500 17 45 39z" fill="#ffc83d" />
        <path d="M3 39L18 11l15 28z" fill={W} fillOpacity=".94" />
        <path d="M34 27.500l4.500 4.500-4.500 6.500-4.500-6.500z" fill="#6cc4ff" />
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
