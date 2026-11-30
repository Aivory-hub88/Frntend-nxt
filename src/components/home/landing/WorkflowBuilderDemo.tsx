/* eslint-disable @next/next/no-img-element */
import s from './landing.module.css';
import AeGlyph, { type GlyphName } from './AeGlyph';

// Illustration of the workflow canvas in the landing's iOS light look: pill nodes
// with app-icon glyphs, dotted canvas, dashed animated connectors.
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

// The workflow builder demo, shown as the "Builds" stage of the Aether section:
// Aether turns a plain-language brief into a workflow on the canvas.
export default function WorkflowBuilderDemo() {
  return (
        <div className={s.builder}>
          {/* Copilot panel illustration in iMessage-style light glass. */}
          <div className={s.cop} aria-label="Aivory Aether conversation">
            <div className={s.copH}>
              <img className={s.copAether} src="/landing/aether/aivory-aether-black.svg" alt="Aivory Aether" width={421} height={40} />
              <span className={s.copIcons} aria-hidden="true">
                <svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>
                <svg viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15" /></svg>
              </span>
            </div>
            <div className={s.copBody}>
              <div className={s.copUser}>
                When an invoice email lands in Gmail, read the PDF and match it to the purchase order in Odoo. If the
                amount is over $500, ask Finance to approve in Slack. Then post the bill to Odoo.
              </div>
              <div className={s.copAi}>
                <span className={`${s.aeOrb} ${s.copOrb}`} aria-hidden="true" />
                <div>
                  <p>Here&apos;s the workflow. It watches the Finance inbox, extracts the invoice fields and matches them to the PO in Odoo.</p>
                  <p>Anything over <b>$500</b> goes to Finance in Slack for approval; the rest is approved and logged. Both paths post the vendor bill to Odoo.</p>
                </div>
              </div>
            </div>
            <div className={s.copApply}>
              <div>
                <b>Workflow ready — 6 steps</b>
                <small>Validated. Setup items: 2</small>
              </div>
              <span className={s.copApplyBtn} aria-hidden="true">Apply to canvas</span>
            </div>
            <div className={s.copInputWrap}>
              <div className={s.copInput}>
                <span className={s.copPlaceholder}>Enter an idea or app name to get started</span>
                <svg className={s.copClip} viewBox="0 0 24 24" aria-hidden="true"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
                <span className={s.copSend} aria-hidden="true">
                  <svg viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5" /><polyline points="5 12 12 5 19 12" /></svg>
                </span>
              </div>
            </div>
            <div className={s.copGrip} aria-hidden="true"><i /></div>
          </div>

          <div className={s.wfc} aria-label="Generated workflow">
            <Node icon="mail" title="New email with PDF" sub="Trigger · Gmail, Finance inbox" />
            <Edge />
            <Node icon="spark" title="Extract invoice fields" sub="AI · vendor, number, amount, due date" />
            <Edge />
            <Node icon="match" title="Match to purchase order" sub="App · Odoo Purchase" />
            <Edge />
            <Node icon="branch" title="Amount over $500?" sub="Condition" />
            <svg className={s.wsplit} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M200 0 C200 30 100 22 100 52" />
              <path d="M200 0 C200 30 300 22 300 52" />
              <polygon points="95,50 105,50 100,58" />
              <polygon points="295,50 305,50 300,58" />
            </svg>
            <div className={s.wbr}>
              <div className={s.wcol}>
                <small className={s.wlab}>Yes</small>
                <Node icon="chat" title="Ask Finance to approve" sub="Channel · Slack" />
              </div>
              <div className={s.wcol}>
                <small className={s.wlab}>No</small>
                <Node icon="check" title="Auto-approve" sub="Action · logged" />
              </div>
            </div>
            <svg className={s.wsplit} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M100 0 C100 30 200 22 200 52" />
              <path d="M300 0 C300 30 200 22 200 52" />
              <polygon points="195,50 205,50 200,58" />
            </svg>
            <Node icon="doc" title="Post bill to Odoo" sub="App · Accounting, vendor bills" />
          </div>
        </div>
  );
}
