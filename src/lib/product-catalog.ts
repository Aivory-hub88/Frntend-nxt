export interface ProductSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface ProductCategory {
  id: 'strategy' | 'workflow' | 'agents' | 'workspace' | 'mail' | 'suite' | 'compass' | 'tech-lab' | 'institute';
  title: string;
  eyebrow: string;
  href: string;
  summary: string;
  items: ProductSubItem[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'strategy',
    title: 'Strategy & Diagnostic',
    eyebrow: '01 · Aivory Aether',
    href: '/product/strategy',
    summary:
      'Assess operational maturity, surface bottlenecks, and turn findings into an executable AI transformation roadmap.',
    items: [
      { label: 'Business Operations Analysis', href: '/product/strategy#analysis' },
      { label: 'Transformation Blueprint', href: '/product/strategy#blueprint' },
      { label: 'Transformation Roadmap', href: '/product/strategy#roadmap' },
      { label: 'Free Diagnostic', href: '/free-diagnostic' },
    ],
  },
  {
    id: 'workflow',
    title: 'Workflow & Console',
    eyebrow: '02 · Automation',
    href: '/product/workflow',
    summary:
      'Build no-code workflows in plain language, deploy to n8n, and monitor every run from one executive console.',
    items: [
      { label: 'Operations Console', href: '/product/workflow#console' },
      { label: 'Workflow Builder', href: '/product/workflow#builder' },
      { label: 'Template Library', href: '/product/workflow#templates' },
      { label: 'App Integrations', href: '/product/workflow#integrations' },
      { label: 'AI Workflow Automation', href: '/ai-workflow-automation' },
    ],
  },
  {
    id: 'agents',
    title: 'Cervo AI Agents',
    eyebrow: '03 · Autonomous Agents',
    href: '/product/agents',
    summary:
      'Role-based AI teammates that triage tickets, qualify leads, and execute approved workflows across your stack.',
    items: [
      { label: 'Generalist AI Agent', href: '/product/agents#generalist' },
      { label: 'Ticket Ops Agent', href: '/product/agents#ticket-ops' },
      { label: 'Leads Qualifier Agent', href: '/product/agents#leads-qualifier' },
      { label: 'Role-Based Agents', href: '/product/agents#roles' },
      { label: 'MCP & Connectors', href: '/product/agents#mcp' },
    ],
  },
  {
    id: 'workspace',
    title: 'Aivory Workspace',
    eyebrow: '04 · Collaboration',
    href: '/product/workspace',
    summary:
      'One room for people and agents. Mention @people or @agents in the same thread, review approvals, and keep one audit record.',
    items: [
      { label: 'Unified Team Threads', href: '/product/workspace#threads' },
      { label: '@mention Assignment', href: '/product/workspace#mentions' },
      { label: 'Approval Gates', href: '/product/workspace#approvals' },
      { label: 'Shared Audit Record', href: '/product/workspace#records' },
    ],
  },
  {
    id: 'mail',
    title: 'Aivory Mail',
    eyebrow: '05 · Private Team Email',
    href: '/product/mail',
    summary:
      '15 smart, private custom-domain mailboxes for $35/year — with optional $5/month shared AI, open BYOA (MCP), and optional zero-access encryption.',
    items: [
      { label: '15 Mailboxes for $35/yr', href: '/product/mail#pricing' },
      { label: 'Guided Domain Setup', href: '/product/mail#domain-setup' },
      { label: 'Shared AI & BYOA (MCP)', href: '/product/mail#ai-agents' },
      { label: 'Zero-Access Privacy & Passkeys', href: '/product/mail#privacy' },
    ],
  },
  {
    id: 'suite',
    title: 'Aivory Suite',
    eyebrow: '06 · Documents & Calendar',
    href: '/product/suite',
    summary:
      'Spreadsheets, documents, file storage, a calendar, and a PDF editor in one browser app that opens the Excel, Word, and PDF files you already have.',
    items: [
      { label: 'Aivory Sheet', href: '/product/suite#sheet' },
      { label: 'Aivory Paper', href: '/product/suite#paper' },
      { label: 'Aivory Drive', href: '/product/suite#drive' },
      { label: 'Aivory Calendar', href: '/product/suite#calendar' },
      { label: 'PDF Editor', href: '/product/suite#pdf' },
    ],
  },
  {
    id: 'compass',
    title: 'Aivory Compass',
    eyebrow: '07 · Reports · By Invitation',
    href: '/product/compass',
    summary:
      'Reports for any business without a data team, made from the databases, sheets and files you already have.',
    items: [
      { label: 'Your Own Data', href: '/product/compass#data' },
      { label: 'Targets & Attention', href: '/product/compass#attention' },
      { label: 'Ask Compass', href: '/product/compass#ask' },
      { label: 'Access Control', href: '/product/compass#access' },
      { label: 'Plans from $19/mo', href: '/product/compass#compass-pricing' },
    ],
  },
  {
    id: 'tech-lab',
    title: 'Aivory Tech Lab',
    eyebrow: '08 · Services & Advisory',
    href: '/product/tech-lab',
    summary:
      'Dedicated engineering, strategy consultation, custom AI development, and corporate training alongside your team.',
    items: [
      { label: 'Engineering Studio', href: '/product/tech-lab#engineering' },
      { label: 'AI Strategy Consultation', href: '/product/tech-lab#strategy' },
      { label: 'Custom AI Development', href: '/product/tech-lab#custom-dev' },
      { label: 'Corporate Training', href: '/product/institute' },
      { label: 'Enterprise Advisory', href: '/product/tech-lab#advisory' },
    ],
  },
  {
    id: 'institute',
    title: 'Aivory Institute',
    eyebrow: '09 · Corporate Training',
    href: '/product/institute',
    summary:
      'Role-based AI training for company teams, in three levels, with hands-on work and a certificate of completion.',
    items: [
      { label: 'Learning Path', href: '/product/institute#levels' },
      { label: 'Team Programs', href: '/product/institute#programs' },
      { label: 'Workshops', href: '/product/institute#workshops' },
      { label: 'Certificate of Completion', href: '/product/institute#certificate' },
      { label: 'Topic Directory', href: '/product/institute#topics' },
    ],
  },
];

export const NAVBAR_OVERVIEW_SUITES = [
  { label: 'Product Overview', href: '/product' },
  { label: 'Strategy & Diagnostic', href: '/product/strategy' },
  { label: 'Workflow & Console', href: '/product/workflow' },
  { label: 'Cervo AI Agents', href: '/product/agents' },
  { label: 'Aivory Tech Lab', href: '/product/tech-lab' },
  { label: 'Aivory Institute', href: '/product/institute' },
];

export const NAVBAR_STANDALONE_PRODUCTS = [
  { label: 'Aivory Workspace', href: '/product/workspace' },
  { label: 'Aivory Mail', href: '/product/mail' },
  { label: 'Aivory Suite', href: '/product/suite' },
  { label: 'Aivory Compass', href: '/product/compass' },
  { label: 'Bastion Governance', href: '/bastion' },
  { label: 'Free Diagnostic', href: '/free-diagnostic' },
];
