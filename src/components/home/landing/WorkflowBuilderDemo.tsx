/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import AeGlyph, { type GlyphName } from './AeGlyph';

const N8N_PAGE = 'https://n8n.io/integrations/aivory/';

// n8n's current logo: the node-chain mark (#EA4B71) plus the "n8n" wordmark.
function N8nLogo() {
  return (
    <span className="inline-flex items-center gap-1.5" aria-label="n8n">
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="#EA4B71" aria-hidden="true">
        <path d="M21.4737 5.6842c-1.1772 0-2.1663.8051-2.4468 1.8947h-2.8955c-1.235 0-2.289.893-2.492 2.111l-.1038.623a1.263 1.263 0 0 1-1.246 1.0555H11.289c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947s-2.1663.8051-2.4467 1.8947H4.973c-.2805-1.0896-1.2696-1.8947-2.4468-1.8947C1.1311 9.4737 0 10.6047 0 12s1.131 2.5263 2.5263 2.5263c1.1772 0 2.1663-.8051 2.4468-1.8947h1.4223c.2804 1.0896 1.2696 1.8947 2.4467 1.8947 1.1772 0 2.1663-.8051 2.4468-1.8947h1.0008a1.263 1.263 0 0 1 1.2459 1.0555l.1038.623c.203 1.218 1.257 2.111 2.492 2.111h.3692c.2804 1.0895 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263c-1.1772 0-2.1664.805-2.4468 1.8947h-.3692a1.263 1.263 0 0 1-1.246-1.0555l-.1037-.623A2.52 2.52 0 0 0 13.9607 12a2.52 2.52 0 0 0 .821-1.4794l.1038-.623a1.263 1.263 0 0 1 1.2459-1.0555h2.8955c.2805 1.0896 1.2696 1.8947 2.4468 1.8947 1.3952 0 2.5263-1.131 2.5263-2.5263s-1.131-2.5263-2.5263-2.5263m0 1.2632a1.263 1.263 0 0 1 1.2631 1.2631 1.263 1.263 0 0 1-1.2631 1.2632 1.263 1.263 0 0 1-1.2632-1.2632 1.263 1.263 0 0 1 1.2632-1.2631M2.5263 10.7368A1.263 1.263 0 0 1 3.7895 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 1.2632 12a1.263 1.263 0 0 1 1.2631-1.2632m6.3158 0A1.263 1.263 0 0 1 10.1053 12a1.263 1.263 0 0 1-1.2632 1.2632A1.263 1.263 0 0 1 7.579 12a1.263 1.263 0 0 1 1.2632-1.2632m10.1053 3.7895a1.263 1.263 0 0 1 1.2631 1.2632 1.263 1.263 0 0 1-1.2631 1.2631 1.263 1.263 0 0 1-1.2632-1.2631 1.263 1.263 0 0 1 1.2632-1.2632" />
      </svg>
      <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#111214]">n8n</span>
    </span>
  );
}

function Node({
  icon,
  brand,
  title,
  sub,
}: {
  icon?: GlyphName;
  brand?: 'aivory';
  title: string;
  sub: string;
}) {
  return (
    <div className={s.wn}>
      {brand === 'aivory' ? (
        <span className={`${s.glyph} ${s.wi}`} data-tone="ink" aria-hidden="true">
          <img className={s.wiImg} src="/icon.svg" alt="" width={40} height={40} />
        </span>
      ) : (
        <AeGlyph name={icon as GlyphName} className={s.wi} />
      )}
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
                Cervo Finance agent through the Aivory node, and pauses for approval in Slack before contacting any new recipient.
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
        <a className={s.n8nBadge} href={N8N_PAGE} target="_blank" rel="noopener">
          <svg className={s.n8nBadgeCheck} viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="8" />
            <path d="M4.6 8.3l2.2 2.2 4.6-4.9" />
          </svg>
          <span>Officially integrated with</span>
          <N8nLogo />
        </a>
        <Node icon="finance" title="Invoice 7 days overdue" sub="Trigger · Daily check in Odoo" />
        <Edge />
        <Node brand="aivory" title="Aivory · Send Message" sub="Verified n8n node · Cervo Finance" />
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
