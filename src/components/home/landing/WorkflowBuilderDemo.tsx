/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import AeGlyph, { type GlyphName } from './AeGlyph';

function Node({ icon, title, sub }: { icon: GlyphName; title: string; sub: string }) {
  return (
    <div className={s.wn}>
      <AeGlyph name={icon} className={s.wi} />
      <span className={s.wt}>
        <b>{title}</b>
        <small>{sub}</small>
      </span>
    </div>
  );
}

function Edge() {
  return (
    <svg className={s.we} viewBox="0 0 20 34" aria-hidden="true">
      <path d="M10 0V28" />
      <polygon points="5,26 15,26 10,34" />
    </svg>
  );
}

// Section 4 — Aether highlight: plain-language workflow prompt on the left,
// generated workflow with approval gate and n8n deploy target on the right.
export default function WorkflowBuilderDemo() {
  return (
    <div className={s.builder}>
      <div className={s.cop} aria-label="Aivory Aether workflow builder conversation">
        <div className={s.copH}>
          <img
            className={s.copAether}
            src="/landing/aether/aivory-aether-black.svg"
            alt="Aivory Aether"
            width={421}
            height={40}
          />
          <span className={s.eyebrow}>No-code &middot; Deploys to n8n</span>
        </div>
        <div className={s.copBody}>
          <div className={s.copUser}>
            Send a reminder to clients whose invoice is 7 days overdue.
          </div>
          <div className={s.copAi}>
            <span className={`${s.aeOrb} ${s.copOrb}`} aria-hidden="true" />
            <div>
              <p>
                Drafted a 5-step workflow. It checks overdue invoices daily in Odoo, drafts the reminder with the
                Cervo Finance agent, and pauses for approval in Slack before contacting any new recipient.
              </p>
              <p>
                Once you test and approve it, Aether deploys a standard workflow to your <b>n8n</b> instance—fully
                editable in n8n with zero lock-in.
              </p>
            </div>
          </div>
        </div>
        <div className={s.copApply}>
          <div>
            <b>Ready for review &amp; test</b>
            <small>Target: your n8n instance (URL or MCP)</small>
          </div>
          <span className={s.copApplyBtn} aria-hidden="true">Approve &amp; deploy</span>
        </div>
        <div className={s.copInputWrap}>
          <div className={s.copInput}>
            <span className={s.copPlaceholder}>Describe the workflow in plain language…</span>
            <span className={s.copSend} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </span>
          </div>
        </div>
        <div className={s.copGrip} aria-hidden="true"><i /></div>
      </div>

      <div className={s.wfc} aria-label="Generated n8n-ready workflow">
        <Node icon="finance" title="Invoice 7 days overdue" sub="Trigger · Daily check in Odoo" />
        <Edge />
        <Node icon="spark" title="Draft client reminder" sub="Agent step · Cervo Finance" />
        <Edge />
        <Node icon="branch" title="First contact with recipient?" sub="Governance · Approval gate" />
        <svg className={s.wsplit} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M200 0 C200 30 100 22 100 52" />
          <path d="M200 0 C200 30 300 22 300 52" />
          <polygon points="95,50 105,50 100,58" />
          <polygon points="295,50 305,50 300,58" />
        </svg>
        <div className={s.wbr}>
          <div className={s.wcol}>
            <small className={s.wlab}>New recipient</small>
            <Node icon="chat" title="Approve in Slack" sub="Owner sign-off required" />
          </div>
          <div className={s.wcol}>
            <small className={s.wlab}>Allowlisted</small>
            <Node icon="done" title="Policy verified" sub="Rate limit & scope ok" />
          </div>
        </div>
        <Edge />
        <Node icon="mail" title="Send reminder & log action" sub="Mailbox · Recorded to audit trail" />
      </div>
    </div>
  );
}
