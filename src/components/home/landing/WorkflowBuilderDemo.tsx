/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import AeGlyph, { type GlyphName } from './AeGlyph';

const N8N_PAGE = 'https://n8n.io/integrations/aivory/';

// n8n's current logo: the wave mark plus the "n8n" wordmark (taken from n8n.io, 2026-12).
function N8nLogo() {
  return (
    <svg className={s.n8nLogo} viewBox="0 0 230 48" role="img" aria-label="n8n">
      <path fill="currentColor" d="M24 48C26.25 48 27 47.25 27 45V39C27 30 30 27 39 27H45C54 27 57 30 57 39V45C57 47.25 57.75 48 60 48C62.25 48 63 47.25 63 45V39C63 30 66 27 75 27H81C90 27 93 30 93 39V45C93 47.25 93.75 48 96 48C98.25 48 99 47.25 99 45V39C99 30 102 27 111 27H117C119.25 27 120 26.25 120 24C120 21.75 119.25 21 117 21H111C102 21 99 18 99 9V3C99 0.75 98.25 0 96 0C93.75 0 93 0.75 93 3V9C93 18 90 21 81 21H75C66 21 63 18 63 9V3C63 0.75 62.25 0 60 0C57.75 0 57 0.75 57 3V9C57 18 54 21 45 21H39C30 21 27 18 27 9V3C27 0.75 26.25 0 24 0C21.75 0 21 0.75 21 3V9C21 18 18 21 9 21H3C0.75 21 0 21.75 0 24C0 26.25 0.75 27 3 27H9C18 27 21 30 21 39V45C21 47.25 21.75 48 24 48Z" />
      <g fill="currentColor" transform="translate(146 5)">
        <path d="M0 36.75H6V24.8906C6 18.0938 8.76562 15.8438 12.8438 15.8438C16.3594 15.8438 18 17.4844 18 22.3594V36.75H24V20.25C24 14.25 20.8125 10.5 14.4844 10.5C10.3125 10.5 7.5 12.2344 5.8125 15.1875V11.25H0V36.75Z" />
        <path d="M42 37.5C49.875 37.5 55.125 33.3281 55.125 27.0469C55.125 22.6406 52.7812 19.4062 48.6562 17.8125C52.0781 16.3125 54 13.5 54 9.79688C54 3.9375 49.2188 0 42 0C34.7812 0 30 3.9375 30 9.79688C30 13.5 31.9219 16.3125 35.3438 17.8125C31.2188 19.4062 28.875 22.6406 28.875 27.0469C28.875 33.3281 34.125 37.5 42 37.5ZM42 32.25C37.8281 32.25 35.25 30.0469 35.25 26.3906C35.25 22.7344 37.8281 20.5312 42 20.5312C46.1719 20.5312 48.75 22.7344 48.75 26.3906C48.75 30.0469 46.1719 32.25 42 32.25ZM42 15.5625C38.3906 15.5625 36 13.5 36 10.4062C36 7.3125 38.3906 5.25 42 5.25C45.6094 5.25 48 7.3125 48 10.4062C48 13.5 45.6094 15.5625 42 15.5625Z" />
        <path d="M60 36.75H66V24.8906C66 18.0938 68.7656 15.8438 72.8438 15.8438C76.3594 15.8438 78 17.4844 78 22.3594V36.75H84V20.25C84 14.25 80.8125 10.5 74.4844 10.5C70.3125 10.5 67.5 12.2344 65.8125 15.1875V11.25H60V36.75Z" />
      </g>
    </svg>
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
