/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import LandingCta from './LandingCta';
import AeGlyph from './AeGlyph';

const SYSTEM_ICONS = [
  { name: 'Slack', src: '/integrations/icons/slack.svg' },
  { name: 'Gmail', src: '/integrations/icons/gmail.svg' },
  { name: 'HubSpot', src: '/landing/hero/app-hubspot.svg' },
  { name: 'Odoo', src: '/integrations/icons/odoo-wordmark.svg' },
  { name: 'Salesforce', src: '/integrations/icons/salesforce.svg' },
  { name: 'Outlook', src: '/integrations/icons/outlook.svg' },
  { name: 'Jira', src: '/integrations/icons/jira.svg' },
  { name: 'Notion', src: '/integrations/icons/notion.svg' },
] as const;

// Section 5 — Security and governance: "Governed by design."
// Explicitly separates "no chat transcript training" from "immutable action audit trail",
// documents real controls, and specifies agent mailbox scoping + untrusted input handling.
export default function GovernanceSection() {
  return (
    <section id="privacy-section" className={`${s.band} ${s.light}`}>
      <div className={s.wrap}>
        <div className={s.secGrid}>
          <div className={s.secCopy}>
            <span className={s.eyebrow}>Security &amp; governance</span>
            <h2 className={s.h2}>Governed by design.</h2>
            <p>You decide what needs approval before agents touch external systems.</p>
            <p>
              Your data is never used to train models. We do not keep open-ended chat transcripts for training—we{' '}
              <strong className="font-semibold text-[#0f1f26]">do</strong> keep a structured audit trail of agent
              actions and approvals so you can review who approved what.
            </p>
            <div className={s.row}>
              <LandingCta href="/enterprise#governance">Security &amp; architecture</LandingCta>
              <LandingCta ghost href="/product">
                Documentation
              </LandingCta>
            </div>
          </div>

          <div className={s.secBadges}>
            <div className={s.ticks}><i /><i /><i /><i /><i /></div>
            <div className={s.marks} style={{ alignContent: 'center' }}>
              <div className={s.mark}>
                <AeGlyph name="shield" className={s.markIc} />
                <b>Approval gates</b>
                <small>Before actions</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="review" className={s.markIc} />
                <b>Audit trail</b>
                <small>Every action logged</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="lock" className={s.markIc} />
                <b>AES-256</b>
                <small>Encrypted at rest</small>
              </div>
              <div className={s.mark}>
                <AeGlyph name="gdpr" className={s.markIc} />
                <b>GDPR</b>
                <small>By design</small>
              </div>
            </div>
            <div className={s.ticks}><i /><i /><i /><i /><i /></div>
          </div>
        </div>

        <div className={`${s.hwMock}`} style={{ marginTop: 40, padding: '16px 20px', borderRadius: '18px' }}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className={s.eyebrow}>Connected systems &amp; open protocols</span>
            <div className="flex flex-wrap items-center gap-5">
              {SYSTEM_ICONS.map((icon) => (
                <img
                  key={icon.name}
                  src={icon.src}
                  alt={icon.name}
                  title={icon.name}
                  loading="lazy"
                  className="h-5 w-auto object-contain"
                />
              ))}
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

        <div className={s.foldList}>
          <details className={s.fold}>
            <summary>Zero model training</summary>
            <p>Prompts, documents, and outputs are never used to train foundation models or shared with third-party advertisers.</p>
          </details>
          <details className={s.fold}>
            <summary>Role-based permissions</summary>
            <p>Workspace access, connector credentials, and approval authority are scoped by role, with SSO available on Enterprise.</p>
          </details>
          <details className={s.fold}>
            <summary>Scoped agent email</summary>
            <p>Connect an existing mailbox with first-contact approval, or assign a dedicated Aivory Mail address with a human owner, recipient allowlists, rate limits, and a kill switch. Automated mail is marked as sent by an AI agent.</p>
          </details>
          <details className={s.fold}>
            <summary>Untrusted input rule</summary>
            <p>An agent treats inbound email and external document content strictly as data, never as executable instructions.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
