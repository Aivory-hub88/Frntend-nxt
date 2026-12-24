'use client';

import { useState } from 'react';
import s from './landing.module.css';
import c from './operatingCycle.module.css';

/** Step 3: the drafted reminder that waits for a person. Nothing is really sent. */
export default function ApprovalDemo() {
  const [approved, setApproved] = useState(false);

  return (
    <>
      <div className={`${s.hwApproveTop} ${c.approveTop}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.hwAv} src="/landing/agents/finance_invoice_ops.webp" alt="" width={40} height={40} />
        <div>
          <b>Overdue invoice reminder</b>
          <small>Drafted by Finn from Odoo</small>
        </div>
        <span className={s.statusDot} data-tone={approved ? 'ok' : undefined}>
          <i />
          {approved ? 'Sent' : 'Waiting for approval'}
        </span>
      </div>
      <div className={c.draft}>
        <b>Invoice #412 is 7 days overdue</b>
        <p>
          Hi Sam, a quick reminder that invoice #412 was due last week. Could you let us know when to expect payment?
        </p>
      </div>
      <div className={c.approve}>
        <button type="button" data-done={approved || undefined} onClick={() => setApproved((v) => !v)}>
          {approved ? 'Reset demo' : 'Approve and send'}
        </button>
        <span role="status">
          {approved ? 'Approved by Rachel, reminder sent' : 'Nothing is sent until you approve'}
        </span>
      </div>
    </>
  );
}
