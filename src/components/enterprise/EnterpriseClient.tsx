'use client';

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Navbar from '@/components/home/Navbar';
import Footer from '@/components/Footer';
import { CtaCursor } from '@/components/ui/CtaCursor';
import { AmbientBackground } from '@/components/ui/AmbientBackground';
import ProofStripSection from '@/components/home/landing/ProofStripSection';
import LandingCta from '@/components/home/landing/LandingCta';
import AeGlyph from '@/components/home/landing/AeGlyph';
import s from '@/components/home/landing/landing.module.css';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const TEAM_SIZES = ['50–200 employees', '201–1,000 employees', '1,000+ employees'] as const;

const GOVERNANCE_CONTROLS = [
  {
    icon: 'lock' as const,
    tone: 'teal' as const,
    title: 'Permissions & SSO',
    detail:
      'Role-based access controls across workspaces, connectors, and approval authority, with Single Sign-On (SSO) for enterprise identity providers.',
  },
  {
    icon: 'shield' as const,
    tone: 'peach' as const,
    title: 'Human approval gates',
    detail:
      'Agents pause for explicit human sign-off in Workspace or Slack before modifying records, crossing spend thresholds, or emailing a new recipient.',
  },
  {
    icon: 'review' as const,
    tone: 'indigo' as const,
    title: 'Action audit trail (zero model training)',
    detail:
      'Prompts, documents, and outputs are never used to train models. Every agent tool call, workflow execution, and human approval is logged for compliance review.',
  },
  {
    icon: 'mail' as const,
    tone: 'mint' as const,
    title: 'Agent mailbox & untrusted input isolation',
    detail:
      'Scoped mailbox access or dedicated Aivory Mail addresses with a human owner, recipient allowlists, rate limits, and a kill switch. Inbound email is treated strictly as data, never as instructions.',
  },
  {
    icon: 'private' as const,
    tone: 'teal' as const,
    title: 'Deployment options',
    detail:
      'Run in an isolated enterprise tenant or deploy privately within your own network and cloud boundary, with AES-256 encryption at rest and GDPR-aligned data handling.',
  },
  {
    icon: 'flow' as const,
    tone: 'peach' as const,
    title: 'Zero workflow lock-in',
    detail:
      'Workflows drafted by Aether deploy as standard, human-readable workflows to your n8n instance via URL or MCP and remain fully editable by your engineering team.',
  },
] as const;

const INTEGRATIONS = [
  { name: 'Slack', src: '/integrations/icons/slack.svg' },
  { name: 'Microsoft Teams', src: '/integrations/icons/microsoft-teams.svg' },
  { name: 'Gmail', src: '/integrations/icons/gmail.svg' },
  { name: 'Outlook', src: '/integrations/icons/outlook.svg' },
  { name: 'Salesforce', src: '/integrations/icons/salesforce.svg' },
  { name: 'HubSpot', src: '/landing/hero/app-hubspot.svg' },
  { name: 'Odoo', src: '/integrations/icons/odoo-wordmark.svg' },
  { name: 'Jira', src: '/integrations/icons/jira.svg' },
  { name: 'Linear', src: '/integrations/icons/linear.svg' },
  { name: 'Notion', src: '/integrations/icons/notion.svg' },
  { name: 'Google Drive', src: '/integrations/icons/google-drive.svg' },
  { name: 'AWS', src: '/integrations/icons/aws.svg' },
] as const;

const ROLLOUT_PHASES = [
  {
    phase: 'Stage 01',
    title: 'Diagnostic & Architecture Blueprint',
    summary:
      'Assess target business units with Aether, rank operational bottlenecks by measurable impact, map data and permission boundaries, and sign off on the rollout blueprint.',
    deliverable: 'Enterprise AI Readiness Report, Governance Policy Spec & Prioritized Roadmap',
  },
  {
    phase: 'Stage 02',
    title: 'First Governed Workflows & Agents',
    summary:
      'Build and test priority workflows in plain language, deploy to your n8n environment or Workspace, and launch initial Cervo agents behind mandatory approval gates.',
    deliverable: 'Production workflows with human sign-off gates & owner-audited agent mailboxes',
  },
  {
    phase: 'Stage 03',
    title: 'Multi-Department Scale',
    summary:
      'Roll out role-scoped workspaces across departments with SSO, MCP and Agent2Agent (A2A) connections, custom Intelligence Credit capacity, and dedicated support.',
    deliverable: 'Organization-wide shared workspace, full audit visibility & SLA coverage',
  },
] as const;

const PROCUREMENT_PACK = [
  {
    title: 'Architecture & Data-Flow Overview',
    desc: 'Request lifecycle, tenant isolation, encryption standards (AES-256 at rest, TLS in transit), and zero-training guarantees.',
  },
  {
    title: 'Governance & Audit Trail Specification',
    desc: 'Role hierarchy, approval gate enforcement, action log schema, and retention separation between chat sessions and action logs.',
  },
  {
    title: 'Agent Email & Prompt-Injection Controls',
    desc: 'Untrusted-input isolation model, mailbox OAuth scopes, recipient allowlisting, rate limiting, and emergency kill switch.',
  },
  {
    title: 'Open Protocols & Integration Reference',
    desc: 'Technical guide for Model Context Protocol (MCP), Agent2Agent (A2A) handoffs, n8n instance deployment, and REST webhooks.',
  },
] as const;

export default function EnterpriseClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [teamSize, setTeamSize] = useState<string>(TEAM_SIZES[0]);
  const [message, setMessage] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldError('');

    const trimmedEmail = email.trim();
    if (!name.trim() || !company.trim() || !trimmedEmail || !message.trim()) {
      setFieldError('Please complete all required fields before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setFieldError('Please enter a valid work email address.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          name: name.trim(),
          company: company.trim(),
          email: trimmedEmail,
          message: `[Enterprise enquiry · ${teamSize}]\n${message.trim()}`,
        }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data.ok) throw new Error('submit_failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="relative font-manrope">
      <section style={{ padding: 0 }} className="relative isolate z-[1] bg-[#03141b]">
        <AmbientBackground className="fixed inset-0 z-0" />
        <Navbar inPlace />
        <CtaCursor />

        {/* 1. Enterprise Hero — matches landing page atmospheric hero */}
        <section
          className="relative overflow-hidden min-h-[78svh] md:min-h-[84svh] pt-20 pb-36 md:pt-24 md:pb-48 text-center"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.34) 60%, rgba(255, 255, 255, 0.18) 100%), url('/landing/hero-landscape-final.jpg?v=4') center 70% / cover no-repeat, #fff",
          }}
        >
          <div className="relative z-10 mx-auto max-w-[820px] px-5">
            <span className={s.eyebrow}>
              Aivory Enterprise
            </span>
            <h1
              className="mx-auto mt-4 max-w-[18ch] text-[38px] sm:text-[50px] md:text-[62px] font-light leading-[1.06] tracking-[-0.03em] text-[#0f1f26]"
              style={{ textWrap: 'balance' }}
            >
              AI operations for the enterprise.
            </h1>
            <p className="mx-auto mt-4 max-w-[58ch] text-[17px] md:text-[19px] font-normal leading-[1.6] text-[#162830]">
              Understand cross-department bottlenecks, deploy workflows to the infrastructure you control, and run AI
              agents under strict approval gates and a complete action audit trail.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <LandingCta href="#contact-sales">Contact sales</LandingCta>
              <a
                href="#enterprise-sample"
                className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#0f1f26]/15 bg-white/92 px-6 text-[14px] font-semibold text-[#0f1f26] shadow-sm transition hover:bg-white no-underline"
              >
                Read sample report
              </a>
            </div>
          </div>
        </section>

        <div id="landing-bands" className={`${s.landing} no-word-split`}>
          {/* 2. Proof strip (Client logos + NVIDIA, Product Hunt, SaaSHub) */}
          <ProofStripSection />
          {/* 3. Governance First */}
          <section id="governance" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Governance first</span>
                <h2 className={s.h2}>
                  Permissions, approval gates, and auditability
                  <br />
                  <span className={s.dim}>built into the execution layer.</span>
                </h2>
                <p className={s.lede}>
                  Enterprise teams adopt Aivory because agents cannot bypass policy: every external action is scoped,
                  gated, and recorded.
                </p>
              </div>

              <div className={s.bentoGrid3}>
                {GOVERNANCE_CONTROLS.map((item) => (
                  <article
                    key={item.title}
                    className={`${s.hwCard} ${s.hwCardTight}`}
                    data-ae={item.tone}
                  >
                    <div className={s.hwCopy}>
                      {item.icon === 'mail' ? (
                        <img
                          src="/integrations/icons/aivory-mail.svg?v=2"
                          alt="Aivory Mail"
                          width={44}
                          height={44}
                          className="w-11 h-11 rounded-[14px] shadow-sm object-contain"
                        />
                      ) : (
                        <AeGlyph name={item.icon} className={s.aeIcon} />
                      )}
                      <h3>{item.title}</h3>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[14px] leading-[1.6] text-[#1c1c1e]">{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Layered Architecture Diagram */}
          <section id="architecture" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Enterprise architecture</span>
                <h2 className={s.h2}>
                  Three products above, your systems below,
                  <br />
                  <span className={s.dim}>one governance layer in between.</span>
                </h2>
              </div>

              <div className={s.archStack} aria-label="Four-tier enterprise architecture diagram">
                {/* Tier 1: Channels */}
                <div className={`${s.archSysBar} ${s.hwCard} ${s.hwCardTight}`} data-ae="mint" style={{ borderStyle: 'solid' }}>
                  <span className={s.archSysLabel}>01 &middot; Human &amp; team interfaces</span>
                  <div className={s.archGovPills}>
                    <span className="!bg-white/85 !text-[#0f1f26] !border-black/10">Aivory Workspace</span>
                    <span className="!bg-white/85 !text-[#0f1f26] !border-black/10">Slack &amp; Microsoft Teams</span>
                    <span className="!bg-white/85 !text-[#0f1f26] !border-black/10">Gmail, Outlook &amp; Aivory Mail</span>
                  </div>
                </div>

                {/* Tier 2: Products */}
                <div className={s.archProducts}>
                  <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
                    <div className={s.hwCopy}>
                      <AeGlyph name="spark" className={`${s.aeIcon} mb-3`} />
                      <span className={s.archProdTag}>Aether</span>
                      <h3>Analysis &amp; Blueprint</h3>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                        Maps processes, ranks operational bottlenecks, and compiles plain-language specs into workflows.
                      </p>
                    </div>
                  </article>
                  <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="peach">
                    <div className={s.hwCopy}>
                      <AeGlyph name="cervo" className={`${s.aeIcon} mb-3`} />
                      <span className={s.archProdTag}>Cervo</span>
                      <h3>AI Agent Teams</h3>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                        Role-specific agents that converse with staff and execute approved multi-system workflows.
                      </p>
                    </div>
                  </article>
                  <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="indigo">
                    <div className={s.hwCopy}>
                      <AeGlyph name="mention" className={`${s.aeIcon} mb-3`} />
                      <span className={s.archProdTag}>Workspace</span>
                      <h3>Shared Operations</h3>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                        Single thread where managers, operators, and agents coordinate tasks, files, and sign-offs.
                      </p>
                    </div>
                  </article>
                </div>

                {/* Tier 3 & 4: Governance Layer + Connected Enterprise Systems (matches landing page frosted bento) */}
                <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="indigo" aria-label="Aivory Governance Layer and connected enterprise systems">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex items-start sm:items-center gap-4">
                      <AeGlyph name="shield" className={s.aeIcon} />
                      <div>
                        <span className={s.eyebrow}>Aivory Governance Layer</span>
                        <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#1c1c1e] mt-0.5">
                          Enforces policy, credentials, and human sign-off on every read/write boundary.
                        </h3>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 text-[13px] font-medium text-[#3d474c] border-t lg:border-t-0 lg:border-l border-black/10 pt-4 lg:pt-0 lg:pl-6 shrink-0">
                      <span>RBAC &amp; SSO</span>
                      <span>Approval gates</span>
                      <span>Scoped OAuth &amp; keys</span>
                      <span>Action audit log</span>
                    </div>
                  </div>

                  <div className={`${s.hwMock} mt-5`} style={{ padding: '16px 20px', borderRadius: '18px' }}>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <span className={s.eyebrow}>04 &middot; Enterprise systems, n8n &amp; open protocols</span>
                      <div className="flex flex-wrap items-center gap-5">
                        <img src="/integrations/icons/slack.svg" alt="Slack" title="Slack" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/gmail.svg" alt="Gmail" title="Gmail" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/landing/hero/app-hubspot.svg" alt="HubSpot" title="HubSpot" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/odoo-wordmark.svg" alt="Odoo" title="Odoo" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/salesforce.svg" alt="Salesforce" title="Salesforce" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/outlook.svg" alt="Outlook" title="Outlook" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/jira.svg" alt="Jira" title="Jira" loading="lazy" className="h-5 w-auto object-contain" />
                        <img src="/integrations/icons/notion.svg" alt="Notion" title="Notion" loading="lazy" className="h-5 w-auto object-contain" />
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                          <img src="/integrations/icons/n8n.svg" alt="n8n" className="h-4 w-4 object-contain" loading="lazy" />
                          n8n
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                          <AeGlyph name="mcp" className="w-5 h-5" />
                          MCP
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1c1c1e]">
                          <AeGlyph name="a2a" className="w-5 h-5" />
                          A2A
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 5. Integrations (including MCP & A2A) */}
          <section id="integrations" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Integrations &amp; open standards</span>
                <h2 className={s.h2}>
                  Connects to your existing stack,
                  <br />
                  <span className={s.dim}>with native MCP and A2A support.</span>
                </h2>
                <p className={s.lede}>
                  Connect core enterprise tools directly, deploy editable workflows to n8n, and extend agents to
                  internal services over open protocols.
                </p>
              </div>

              <div className={`mt-10 ${s.hwCard} ${s.hwCardTight} p-5`} data-ae="teal">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {INTEGRATIONS.map((app) => (
                    <div
                      key={app.name}
                      className={`${s.hwMockInset} flex items-center justify-center gap-2.5 !px-3.5 !py-3.5 text-[13.5px] font-medium text-[#0f1f26]`}
                    >
                      <img src={app.src} alt="" className="h-5 w-auto max-w-[64px] object-contain" loading="lazy" />
                      {app.name !== 'Odoo' && <span>{app.name}</span>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
                  <div className={s.hwCopy}>
                    <AeGlyph name="mcp" className={s.aeIcon} />
                    <h3>Model Context Protocol (MCP)</h3>
                  </div>
                  <div className={s.hwMock}>
                    <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                      Expose internal databases, knowledge bases, and proprietary tools to Cervo agents through standard
                      MCP servers with scoped permissions.
                    </p>
                  </div>
                </article>
                <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="peach">
                  <div className={s.hwCopy}>
                    <AeGlyph name="a2a" className={s.aeIcon} />
                    <h3>Agent2Agent (A2A) Protocol</h3>
                  </div>
                  <div className={s.hwMock}>
                    <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                      Coordinate structured task handoffs between specialized internal agents (Sales, Finance,
                      Operations) and external A2A-compatible services.
                    </p>
                  </div>
                </article>
                <article className={`${s.hwCard} ${s.hwCardTight}`} data-ae="mint">
                  <div className={s.hwCopy}>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-white shadow-sm ring-1 ring-black/5">
                      <img src="/integrations/icons/n8n.svg" alt="n8n" className="h-7 w-7 object-contain" />
                    </span>
                    <h3>n8n Workflow Deployment</h3>
                  </div>
                  <div className={s.hwMock}>
                    <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                      Aether compiles plain-language workflow specs directly to your n8n instance via URL or n8n MCP,
                      keeping workflows inspectable and editable by your team.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 6. Featured Sample Deliverable (Impact Study placeholder per directive) */}
          <section id="enterprise-sample" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Sample deliverable</span>
                <h2 className={s.h2}>
                  Sample Enterprise AI Readiness Report
                </h2>
                <p className={s.lede}>
                  Named enterprise impact studies are published only with formal client approval. Review our sample
                  readiness and governance deliverable below.
                </p>
              </div>

              <div className={s.sampleCard}>
                <div className={s.sampleCover}>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                      Sample &middot; Illustrative data
                    </span>
                    <h3 className={s.sampleCoverTitle}>
                      Enterprise Operations &amp; Governance Assessment
                    </h3>
                  </div>
                  <div className={s.sampleCoverMeta}>
                    <img
                      src="/aivory-wordmark.svg"
                      alt="Aivory"
                      width={140}
                      height={20}
                      className="h-[16px] w-auto opacity-90 mb-2"
                    />
                    <div>Multi-department assessment &middot; Finance, Sales Ops &amp; Fulfilment</div>
                  </div>
                </div>

                <div className={`${s.sampleBody} ${s.hwCard} ${s.hwCardTight}`} data-ae="teal">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={s.hwMockInset}>
                      <div className="flex flex-col items-center text-center pt-1">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6e6e73]">
                          Enterprise Readiness (Sample)
                        </div>
                        <div className="relative mt-2 w-[164px] h-[98px] flex items-end justify-center">
                          <svg viewBox="0 0 160 96" className="w-full h-full overflow-visible" aria-hidden="true">
                            <path
                              d="M 16 84 A 64 64 0 0 1 144 84"
                              fill="none"
                              stroke="rgba(15, 31, 38, 0.1)"
                              strokeWidth="8"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 16 84 A 64 64 0 0 1 144 84"
                              fill="none"
                              stroke="#0a8fa6"
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray="148.8 201.1"
                            />
                          </svg>
                          <div className="absolute bottom-[10px] flex flex-col items-center leading-none">
                            <span className="text-[36px] font-light tracking-[-0.04em] text-[#0f1f26]">74</span>
                            <span className="mt-1 text-[11px] font-semibold text-[#0e6b5e]">Ready for rollout</span>
                          </div>
                        </div>
                        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#0f1f26]/10 bg-white/75 px-3 py-1 text-[11.5px] font-medium text-[#1c1c1e]">
                          <span className="w-2 h-2 rounded-full bg-[#17c270]" />
                          3 departments scoped
                        </div>
                      </div>
                    </div>
                    <div className={s.hwMockInset}>
                      <div className="flex items-center gap-2 mb-2.5">
                        <AeGlyph name="plan" className="w-7 h-7" />
                        <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                          Prioritized backlog
                        </b>
                      </div>
                      <ol className={s.aePlan}>
                        <li className="!py-2 text-[12.5px]">
                          <b data-c="blue">1</b>
                          <span>PO &amp; invoice reconciliation</span>
                          <em>Finance</em>
                        </li>
                        <li className="!py-2 text-[12.5px]">
                          <b data-c="orange">2</b>
                          <span>Renewal alerts &amp; CRM sync</span>
                          <em>Sales Ops</em>
                        </li>
                        <li className="!py-2 text-[12.5px]">
                          <b data-c="green">3</b>
                          <span>Approval-gated billing mail</span>
                          <em>Ops</em>
                        </li>
                      </ol>
                    </div>
                    <div className={s.hwMockInset}>
                      <div className="flex items-center gap-2 mb-2">
                        <AeGlyph name="shield" className="w-7 h-7" />
                        <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                          Target governance model
                        </b>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                        Defines role-based workspace boundaries, spend thresholds requiring Slack/Workspace sign-off,
                        and dedicated agent mailbox policies.
                      </p>
                    </div>
                    <div className={s.hwMockInset}>
                      <div className="flex items-center gap-2 mb-2">
                        <AeGlyph name="flow" className="w-7 h-7" />
                        <b className="text-[11.5px] font-semibold uppercase tracking-[0.07em] text-[#6e6e73]">
                          Phased implementation plan
                        </b>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e]">
                        Sequences quick-win workflows in n8n and Cervo first, followed by cross-department A2A handoffs
                        and executive reporting.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Rollout */}
          <section id="rollout" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Rollout</span>
                <h2 className={s.h2}>
                  How an enterprise engagement runs,
                  <br />
                  <span className={s.dim}>from diagnostic to scale.</span>
                </h2>
              </div>

              <div className={s.bentoGrid3}>
                {ROLLOUT_PHASES.map((r, i) => (
                  <article
                    key={r.phase}
                    className={`${s.hwCard} ${s.hwCardTight}`}
                    data-ae={(['teal', 'peach', 'indigo'] as const)[i]}
                  >
                    <div className={s.hwCopy}>
                      <div className="flex items-center justify-between gap-3">
                        <AeGlyph name={(['eye', 'flow', 'apps'] as const)[i]} className={s.aeIcon} />
                        <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#6e6e73]">
                          {r.phase}
                        </span>
                      </div>
                      <h3>{r.title}</h3>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[13.5px] leading-[1.55] text-[#1c1c1e] mb-4">{r.summary}</p>
                      <div className={s.hwMockRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '3px' }}>
                        <small>Deliverable</small>
                        <b>{r.deliverable}</b>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 8. Documentation & Security Review Pack for Procurement */}
          <section id="procurement" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className={s.head}>
                <span className={s.eyebrow}>Procurement &amp; InfoSec</span>
                <h2 className={s.h2}>
                  Documentation and security review pack
                  <br />
                  <span className={s.dim}>for technical and procurement teams.</span>
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                {PROCUREMENT_PACK.map((doc, i) => (
                  <article
                    key={doc.title}
                    className={`${s.hwCard} ${s.hwCardTight}`}
                    data-ae={(['teal', 'indigo', 'mint', 'peach'] as const)[i]}
                  >
                    <div className={s.hwCopy}>
                      <div className="flex items-center gap-3">
                        {(['doc', 'review', 'mail', 'mcp'] as const)[i] === 'mail' ? (
                          <img
                            src="/integrations/icons/aivory-mail.svg?v=2"
                            alt="Aivory Mail"
                            width={40}
                            height={40}
                            className="w-10 h-10 rounded-[12px] shadow-sm object-contain shrink-0"
                          />
                        ) : (
                          <AeGlyph name={(['doc', 'review', 'mail', 'mcp'] as const)[i]} className={s.aeIcon} />
                        )}
                        <h3>{doc.title}</h3>
                      </div>
                    </div>
                    <div className={s.hwMock}>
                      <p className="text-[14px] leading-[1.6] text-[#1c1c1e]">{doc.desc}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <LandingCta href="#contact-sales">Request security review pack</LandingCta>
                <LandingCta ghost href="/product">
                  Open platform documentation
                </LandingCta>
                <LandingCta ghost href="/privacy">
                  Privacy policy
                </LandingCta>
              </div>
            </div>
          </section>

          {/* 9. Contact Sales Form */}
          <section id="contact-sales" className={`${s.band} ${s.light}`}>
            <div className={s.wrap}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5">
                  <span className={s.eyebrow}>Contact sales</span>
                  <h2 id="enterprise-contact-heading" className={`${s.h2} mt-3 text-left`}>
                    Talk to us about an enterprise deployment.
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.6] text-[#5f6f77]">
                    Share your operational scope, security requirements, or procurement timeline. Prefer scheduling
                    directly? Book a technical walkthrough on our calendar.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <LandingCta external href="https://book.aivory.uk/book/aivory-call">
                      Book a demo call
                    </LandingCta>
                  </div>
                  <p className="mt-6 text-[14px] text-[#5f6f77]">
                    Direct email:{' '}
                    <a href="mailto:hello@aivory.uk" className="font-semibold text-[#0f1f26] underline underline-offset-2">
                      hello@aivory.uk
                    </a>
                  </p>
                </div>

                <div className={`lg:col-span-7 ${s.hwCard} ${s.hwCardTight} p-6 sm:p-9`} data-ae="teal">
                  {status === 'success' ? (
                    <div role="status" aria-live="polite" className="py-8">
                      <h3 className="text-[24px] font-medium text-[#0f1f26]">Enquiry received</h3>
                      <p className="mt-3 text-[15.5px] leading-[1.6] text-[#5f6f77]">
                        Thank you. Our enterprise team has received your message and will respond within one business
                        day.
                      </p>
                    </div>
                  ) : (
                    <form
                      action="/api/contact-form"
                      method="POST"
                      aria-labelledby="enterprise-contact-heading"
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <div>
                        <label htmlFor="ent-name" className="block text-[13px] font-semibold text-[#0f1f26] mb-1.5">
                          Full name <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="ent-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (fieldError) setFieldError('');
                          }}
                          placeholder="Jane Doe"
                          className="w-full min-h-[48px] rounded-xl border border-[#767676]/45 bg-white px-4 py-3 text-[16px] text-[#0f1f26] placeholder:text-[#5f6f77]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4a9a]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="ent-email" className="block text-[13px] font-semibold text-[#0f1f26] mb-1.5">
                            Work email <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="ent-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            required
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (fieldError) setFieldError('');
                            }}
                            placeholder="jane@company.com"
                            className="w-full min-h-[48px] rounded-xl border border-[#767676]/45 bg-white px-4 py-3 text-[16px] text-[#0f1f26] placeholder:text-[#5f6f77]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4a9a]"
                          />
                        </div>

                        <div>
                          <label htmlFor="ent-company" className="block text-[13px] font-semibold text-[#0f1f26] mb-1.5">
                            Company <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="ent-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            required
                            value={company}
                            onChange={(e) => {
                              setCompany(e.target.value);
                              if (fieldError) setFieldError('');
                            }}
                            placeholder="Acme Group"
                            className="w-full min-h-[48px] rounded-xl border border-[#767676]/45 bg-white px-4 py-3 text-[16px] text-[#0f1f26] placeholder:text-[#5f6f77]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4a9a]"
                          />
                        </div>
                      </div>

                      <fieldset className="border-0 p-0 m-0">
                        <legend className="block text-[13px] font-semibold text-[#0f1f26] mb-2">
                          Organization size
                        </legend>
                        <div className="flex flex-wrap gap-3">
                          {TEAM_SIZES.map((size) => (
                            <label
                              key={size}
                              htmlFor={`size-${size}`}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#767676]/40 bg-white px-3.5 py-2 text-[14px] text-[#0f1f26] cursor-pointer"
                            >
                              <input
                                id={`size-${size}`}
                                type="radio"
                                name="team_size"
                                value={size}
                                checked={teamSize === size}
                                onChange={() => setTeamSize(size)}
                                className="accent-[#0f1f26]"
                              />
                              <span>{size}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="ent-message" className="block text-[13px] font-semibold text-[#0f1f26] mb-1.5">
                          Operational scope &amp; requirements <span aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="ent-message"
                          name="message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (fieldError) setFieldError('');
                          }}
                          placeholder="Systems to connect (e.g. Odoo, Salesforce, n8n), deployment requirements, or security review questions…"
                          className="w-full rounded-xl border border-[#767676]/45 bg-white px-4 py-3 text-[16px] text-[#0f1f26] placeholder:text-[#5f6f77]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4a9a]"
                        />
                      </div>

                      {fieldError && (
                        <p role="alert" className="text-[14px] font-medium text-red-700">
                          {fieldError}
                        </p>
                      )}

                      {status === 'error' && (
                        <p role="alert" className="text-[14px] font-medium text-red-700">
                          Could not submit the form right now. Please email us directly at{' '}
                          <a href="mailto:hello@aivory.uk" className="underline">
                            hello@aivory.uk
                          </a>
                          .
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#1d4a9a] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(29,74,154,0.45)] transition hover:bg-[#173c7e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4a9a] disabled:opacity-60 cursor-pointer"
                      >
                        {status === 'submitting' ? 'Sending…' : 'Send enterprise enquiry'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        <Footer landingAmbient />
      </section>
    </main>
  );
}
