/**
 * Fixture data for the public use case examples (/samples).
 *
 * The structure mirrors the real "Business Operation Assessment Report" that
 * the Diagnostic produces (cover, note, contents, executive summary,
 * operational health, diagnosis, business context, transformation
 * opportunities, ...). Everything in it is fictional and illustrative:
 * invented companies, plausible but unmeasured numbers.
 *
 * Pages that are locked in the public sample carry only their title; their
 * body is never sent to the browser (see SampleViewer).
 */

export type DimensionName = 'Strategy' | 'Data' | 'Process' | 'People' | 'Governance' | 'Security';

export interface Dimension {
  name: DimensionName;
  score: number;
  /** Directional industry median, as in the real report. */
  median: number;
}

export interface Driver {
  text: string;
  positive: boolean;
}

export interface Opportunity {
  title: string;
  badge: 'QUICK WIN' | 'STRATEGIC';
  impact: number;
  effort: number;
  timeToValue: string;
  savings: string;
  why: string;
  readiness: string;
}

export interface NextStep {
  title: string;
  body: string;
}

export interface SampleReport {
  slug: string;
  company: string;
  sector: 'Logistics' | 'Finance' | 'Mining';
  /** AeGlyph name for the category icon. */
  glyph: 'logistics' | 'finance' | 'mining';
  tagline: string;
  team: string;
  /** Cover date, dd mm yy like the real report. */
  date: string;
  dimensions: Dimension[];
  drivers: Record<DimensionName, Driver[]>;
  summaryLead: string;
  firstMove: string;
  diagnosis: string;
  diagnosisSteps: NextStep[];
  keyConstraint: string;
  insight: string;
  context: Array<[string, string]>;
  opportunitiesIntro: string;
  opportunities: Opportunity[];
  closing: string;
}

export const BANDS = [
  { name: 'Nascent', min: 0, max: 34 },
  { name: 'Initiating', min: 35, max: 49 },
  { name: 'Developing', min: 50, max: 64 },
  { name: 'Defined', min: 65, max: 79 },
  { name: 'Optimising', min: 80, max: 100 },
] as const;

export function compositeScore(r: SampleReport): number {
  return Math.floor(r.dimensions.reduce((a, d) => a + d.score, 0) / r.dimensions.length);
}

export function maturityBand(score: number) {
  return BANDS.find((b) => score >= b.min && score <= b.max) ?? BANDS[0];
}

export function weakest(r: SampleReport): Dimension {
  return [...r.dimensions].sort((a, b) => a.score - b.score)[0];
}

export function strongest(r: SampleReport): Dimension {
  return [...r.dimensions].sort((a, b) => b.score - a.score)[0];
}

export const SAMPLE_REPORTS: SampleReport[] = [
  {
    slug: 'tidewater-freight-ltd',
    company: 'Tidewater Freight Ltd',
    sector: 'Logistics',
    glyph: 'logistics',
    tagline: 'Regional freight forwarder with a 45-person operations team.',
    team: '45-person operations team',
    date: '09 12 26',
    dimensions: [
      { name: 'Strategy', score: 72, median: 55 },
      { name: 'Data', score: 58, median: 52 },
      { name: 'Process', score: 70, median: 54 },
      { name: 'People', score: 68, median: 50 },
      { name: 'Governance', score: 74, median: 58 },
      { name: 'Security', score: 66, median: 52 },
    ],
    drivers: {
      Strategy: [
        { text: 'A quantified objective is defined and reviewed monthly', positive: true },
        { text: 'KPIs are tracked, but in separate spreadsheets', positive: false },
      ],
      Data: [
        { text: 'Orders live in Odoo, vendor bills in a shared inbox', positive: false },
        { text: 'Data quality is good once records are keyed in', positive: true },
      ],
      Process: [
        { text: 'Most key processes are documented', positive: true },
        { text: 'Invoice-to-PO matching is done by hand', positive: false },
      ],
      People: [
        { text: 'Operations leads are open to change with proper planning', positive: true },
        { text: 'Decisions on new initiatives take weeks', positive: false },
      ],
      Governance: [
        { text: 'Leadership is supportive and has allocated a budget', positive: true },
        { text: 'Discount approvals are agreed in chat with no record', positive: false },
      ],
      Security: [
        { text: 'An access policy exists for finance systems', positive: true },
        { text: 'No formal AI data privacy policy yet', positive: false },
      ],
    },
    summaryLead: 'where processes are documented and results are repeatable, and the next gains come from connecting systems',
    firstMove: 'invoice-to-PO matching',
    diagnosis:
      'Tidewater already runs on a few well-kept systems, which is why the score is healthy. The drag comes from the gaps between them: vendor bills arrive by email and are matched to purchase orders by hand, discount approvals happen in chat with no record, and the weekly pipeline rollup is rebuilt from scratch every Monday.',
    diagnosisSteps: [
      { title: 'Fix the foundation: Connect bills, POs and approvals', body: 'Bring vendor bills, purchase orders and discount approvals into one traceable flow so every decision leaves a record.' },
      { title: 'Prove value fast: Invoice-to-PO matching', body: 'Highest-impact starting opportunity: roughly 22 hours a week of manual matching, deliverable in 6 weeks.' },
      { title: 'Secure the mandate', body: 'Leadership is supportive, so early initiatives can run with a named owner and an approval gate on anything external.' },
    ],
    keyConstraint: 'Data is split between Odoo and a shared inbox, so every match starts with manual re-keying.',
    insight:
      'Your greatest constraint is not AI capability. It is that bills, orders and approvals live in three places. Connecting them first will cut re-keying, make approvals auditable and speed up payback on everything that follows.',
    context: [
      ['Primary business objective', 'Cut manual back-office work as volumes grow'],
      ['Top pain points', 'Invoice-to-PO matching. ~22 hrs/week (estimated allocation) ($58,000/yr)'],
      ['AI / technical capability', 'One operations analyst, no engineers'],
      ['Implementation approach', 'Buy and configure, with vendor support'],
      ['Leadership alignment', 'Supportive'],
      ['Prior AI attempts', 'A chatbot pilot, not continued'],
      ['Consequence of delay', 'Late payments and margin leakage grow with volume'],
      ['Risk / error tolerance', 'Low - approvals required for external actions'],
      ['Sources of resistance', 'None reported'],
      ['Data residency', 'UK / EU'],
      ['Compliance requirements', 'GDPR'],
    ],
    opportunitiesIntro:
      'Targeted automation offers immediate relief for the pain points Tidewater reported (invoice-to-PO matching). Deploying quick wins can deliver tangible results in as little as 6 weeks, and early operational victories will establish momentum for more complex, multi-step agent deployments.',
    opportunities: [
      { title: 'Invoice-to-PO Matching', badge: 'QUICK WIN', impact: 8, effort: 4, timeToValue: '6w', savings: '$58k/yr', why: 'High impact, quick win · Moderate implementation effort · Data ready · Estimated results in 6 weeks', readiness: 'Data Ready · Low' },
      { title: 'Cross-system Reporting', badge: 'QUICK WIN', impact: 6, effort: 3, timeToValue: '4w', savings: '$16k/yr', why: 'Moderate impact, quick win · Low implementation effort · Estimated results in 4 weeks', readiness: 'Data Ready · Low' },
    ],
    closing:
      'Tidewater enters this next phase with a composite operational health score of 68, a "Defined" foundation strong enough to move from isolated wins to systemic execution. The path forward is not abstract: it starts with invoice-to-PO matching, and closes the remaining gap one phase at a time.',
  },
  {
    slug: 'clearbridge-finance-llc',
    company: 'Clearbridge Finance LLC',
    sector: 'Finance',
    glyph: 'finance',
    tagline: 'Mid-market lender with a 60-person back office.',
    team: '60-person back-office team',
    date: '09 12 26',
    dimensions: [
      { name: 'Strategy', score: 56, median: 58 },
      { name: 'Data', score: 38, median: 52 },
      { name: 'Process', score: 50, median: 54 },
      { name: 'People', score: 46, median: 50 },
      { name: 'Governance', score: 72, median: 66 },
      { name: 'Security', score: 62, median: 60 },
    ],
    drivers: {
      Strategy: [
        { text: 'Growth targets are set but not tied to back-office metrics', positive: false },
        { text: 'Leadership reviews KPIs quarterly', positive: true },
      ],
      Data: [
        { text: 'Bank, ledger and processor data sit in separate workbooks', positive: false },
        { text: 'Client documents are scattered across email and drives', positive: false },
      ],
      Process: [
        { text: 'Month-end reconciliation is mostly manual', positive: false },
        { text: 'Compliance reporting is documented step by step', positive: true },
      ],
      People: [
        { text: 'There is no internal automation owner', positive: false },
        { text: 'Analysts are open to change if controls stay intact', positive: true },
      ],
      Governance: [
        { text: 'Approval and sign-off rules are clear and enforced', positive: true },
        { text: 'A compliance officer reviews every external communication', positive: true },
      ],
      Security: [
        { text: 'Access to client records is role-based', positive: true },
        { text: 'No policy yet for AI access to client data', positive: false },
      ],
    },
    summaryLead: 'where repeatable practices exist but are not yet consistent across teams',
    firstMove: 'month-end reconciliation',
    diagnosis:
      'Clearbridge has strong controls on paper, but the evidence behind them lives in spreadsheets and inboxes. Month-end reconciliation, client onboarding and compliance reporting all depend on people re-assembling the same facts. The score is held back by scattered source data, not by appetite for automation.',
    diagnosisSteps: [
      { title: 'Fix the foundation: Centralise reconciliation data', body: 'Bring bank, ledger and processor data into one source of truth so reconciliation starts from matched records, not exports.' },
      { title: 'Prove value fast: Month-end reconciliation', body: 'Highest-impact starting opportunity: roughly 30 hours a week in the last days of each month, deliverable in 8 weeks.' },
      { title: 'Keep the controls', body: 'Governance is the strongest foundation, so every automated step keeps an analyst approval and an audit trail.' },
    ],
    keyConstraint: 'Source data is fragmented across workbooks, so any automation would start from unreliable inputs.',
    insight:
      'Your greatest constraint is not AI capability. It is that the same facts are rebuilt by hand every month. Centralising the source data will shorten close, protect the audit trail and make every later automation safer.',
    context: [
      ['Primary business objective', 'Shorten month-end close and speed up client onboarding'],
      ['Top pain points', 'Month-end reconciliation. ~30 hrs/week (estimated allocation) ($92,000/yr)'],
      ['AI / technical capability', 'Finance systems team of two, no data engineers'],
      ['Implementation approach', 'Phased pilots with compliance sign-off'],
      ['Leadership alignment', 'Supportive but cautious'],
      ['Prior AI attempts', 'Document OCR trial, paused'],
      ['Consequence of delay', 'Slower close and onboarding delays clients'],
      ['Risk / error tolerance', 'Very low - regulated environment'],
      ['Sources of resistance', 'Compliance wants an audit trail first'],
      ['Data residency', 'US'],
      ['Compliance requirements', 'SOC 2, KYC / AML'],
    ],
    opportunitiesIntro:
      'Targeted automation offers immediate relief for the pain points Clearbridge reported (month-end reconciliation). Deploying a first controlled pilot can deliver tangible results in as little as 8 weeks, and a clean audit trail will make the case for the more complex onboarding and compliance workflows.',
    opportunities: [
      { title: 'Month-end Reconciliation', badge: 'QUICK WIN', impact: 8, effort: 6, timeToValue: '8w', savings: '$92k/yr', why: 'High impact, quick win · Moderate implementation effort · Needs data preparation first · Estimated results in 8 weeks', readiness: 'Needs Data Prep · Medium' },
      { title: 'KYC Document Collection', badge: 'STRATEGIC', impact: 7, effort: 6, timeToValue: '10w', savings: '$48k/yr', why: 'High impact · Moderate implementation effort · Approval gate required · Estimated results in 10 weeks', readiness: 'Not Ready · Medium' },
    ],
    closing:
      'Clearbridge enters this next phase with a composite operational health score of 54, a "Developing" foundation strong enough to move from isolated wins to systemic execution. The path forward is not abstract: it starts with month-end reconciliation, and closes the remaining gap one phase at a time.',
  },
  {
    slug: 'redstone-ridge-mining-ltd',
    company: 'Redstone Ridge Mining Ltd',
    sector: 'Mining',
    glyph: 'mining',
    tagline: 'Open-pit operator with 120 people across site and head office.',
    team: '120-person site and head-office team',
    date: '09 12 26',
    dimensions: [
      { name: 'Strategy', score: 70, median: 56 },
      { name: 'Data', score: 78, median: 50 },
      { name: 'Process', score: 64, median: 52 },
      { name: 'People', score: 70, median: 48 },
      { name: 'Governance', score: 80, median: 64 },
      { name: 'Security', score: 82, median: 62 },
    ],
    drivers: {
      Strategy: [
        { text: 'Production and safety targets are quantified per quarter', positive: true },
        { text: 'Digital goals are not yet tied to site KPIs', positive: false },
      ],
      Data: [
        { text: 'Equipment telemetry and permits are already digital', positive: true },
        { text: 'Shift notes are still captured on paper', positive: false },
      ],
      Process: [
        { text: 'Shift handover depends on handwritten reports', positive: false },
        { text: 'Maintenance planning runs from a single spreadsheet', positive: false },
      ],
      People: [
        { text: 'Supervisors are open to change with proper planning', positive: true },
        { text: 'Head office and site use different tools', positive: false },
      ],
      Governance: [
        { text: 'Clear sign-off rules for safety-critical reports', positive: true },
        { text: 'Leadership is supportive and has a budget', positive: true },
      ],
      Security: [
        { text: 'Network and access controls are in place at site', positive: true },
        { text: 'Operational data stays in-region', positive: true },
      ],
    },
    summaryLead: 'where processes are documented and results are repeatable, and the next gains come from connecting handoffs',
    firstMove: 'shift handover reporting',
    diagnosis:
      'Redstone Ridge has the strongest data discipline of the three samples: telemetry and permits are already digital. The friction is in the handoffs. Shift reports are written by hand, maintenance windows live in a spreadsheet, and safety and permit compliance is compiled manually before every audit.',
    diagnosisSteps: [
      { title: 'Fix the foundation: Digitise the shift handover', body: 'Replace handwritten shift notes with a structured digital record that head office can read without re-typing.' },
      { title: 'Prove value fast: Shift handover summary', body: 'Highest-impact starting opportunity: roughly 28 hours a week of re-typing, deliverable in 5 weeks.' },
      { title: 'Keep supervisors in charge', body: 'Governance and security are strong, so each report keeps a supervisor sign-off before it leaves site.' },
    ],
    keyConstraint: 'Handoffs between crews and head office are manual, so detail is lost between shifts.',
    insight:
      'Your greatest constraint is not AI capability. It is the handoff between crews and between site and head office. Structuring the shift record first will protect safety detail, cut re-typing and feed every later automation.',
    context: [
      ['Primary business objective', 'Reduce reporting effort and unplanned equipment downtime'],
      ['Top pain points', 'Handwritten shift reports. ~28 hrs/week (estimated allocation) ($74,000/yr)'],
      ['AI / technical capability', 'Small IT team at head office, none at site'],
      ['Implementation approach', 'Pilot at one pit, then roll out'],
      ['Leadership alignment', 'Supportive'],
      ['Prior AI attempts', 'Predictive maintenance pilot on one fleet'],
      ['Consequence of delay', 'Lost handover detail and avoidable downtime'],
      ['Risk / error tolerance', 'Low - safety-critical reporting'],
      ['Sources of resistance', 'Supervisors worry about extra screen time'],
      ['Data residency', 'In-country'],
      ['Compliance requirements', 'Mine safety regulations, environmental permits'],
    ],
    opportunitiesIntro:
      'Targeted automation offers immediate relief for the pain points Redstone Ridge reported (handwritten shift reports). Deploying quick wins can deliver tangible results in as little as 5 weeks, and early operational victories will establish momentum for more complex, multi-site agent deployments.',
    opportunities: [
      { title: 'Shift Handover Summary', badge: 'QUICK WIN', impact: 8, effort: 4, timeToValue: '5w', savings: '$74k/yr', why: 'High impact, quick win · Moderate implementation effort · Data ready · Estimated results in 5 weeks', readiness: 'Data Ready · Low' },
      { title: 'Maintenance Window Planning', badge: 'STRATEGIC', impact: 7, effort: 5, timeToValue: '9w', savings: '$41k/yr', why: 'High impact · Moderate implementation effort · Telemetry available · Estimated results in 9 weeks', readiness: 'Data Ready · Medium' },
    ],
    closing:
      'Redstone Ridge enters this next phase with a composite operational health score of 74, a "Defined" foundation strong enough to move from isolated wins to systemic execution. The path forward is not abstract: it starts with shift handover reporting, and closes the remaining gap one phase at a time.',
  },
];

export interface ContentsEntry {
  label: string;
  page: number;
  sub?: boolean;
}

export const CONTENTS: ContentsEntry[] = [
  { label: 'Executive Summary', page: 4 },
  { label: 'Operational Health', page: 5 },
  { label: 'Executive Operational Diagnosis', page: 6 },
  { label: 'Business Context', page: 7 },
  { label: 'Transformation Opportunities', page: 8 },
  { label: 'Recommended SDK & Software', page: 9 },
  { label: 'Financial Case', page: 10 },
  { label: 'Methodology', page: 11, sub: true },
  { label: 'Operational Improvement Priorities', page: 12 },
  { label: 'AI Enablement', page: 13 },
  { label: 'Closing Note', page: 14 },
];

export const TERMS: Array<[string, string]> = [
  ['ROI (Return on Investment)', 'The percentage return you get back relative to what you invested.'],
  ['NPV (Net Present Value)', "Future returns valued in today's money; can be negative even when ROI is positive (see Financial Case)."],
  ['Payback Period', 'How long it takes for the investment to pay for itself.'],
  ['Quick Win', 'A fast, low-effort step with results that show up quickly.'],
  ['Transformation Blueprint', 'The technical plan for deploying AI in your business: data sources, agent structure, workflow sequencing.'],
  ['Hand-off', 'The point where a task passes from an AI agent to a human, or back.'],
  ['FTE (Full-Time Equivalent)', 'Headcount measured in full-time positions.'],
];

/** Pages that are locked in the public sample. Only the title is ever rendered. */
export const LOCKED_SECTIONS = [
  { id: 'sdk', page: 9, title: 'Recommended SDK & Software', shape: 'list' },
  { id: 'financial', page: 10, title: 'Financial Case', shape: 'kpis' },
  { id: 'methodology', page: 11, title: 'Methodology', shape: 'table' },
  { id: 'improvement', page: 12, title: 'Operational Improvement Priorities', shape: 'cards' },
  { id: 'ai', page: 13, title: 'AI Enablement', shape: 'list' },
] as const;

export function getSampleReport(slug: string): SampleReport | undefined {
  return SAMPLE_REPORTS.find((r) => r.slug === slug);
}
