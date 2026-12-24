'use client';

import { useState } from 'react';
import c from './operatingCycle.module.css';

/** Step 3: the drafted reminder that waits for a person. Nothing is really sent. */
export default function ApprovalDemo() {
  const [approved, setApproved] = useState(false);

  return (
    <>
      <div className={c.label}>
        <span>Overdue invoice reminder</span>
        <span>{approved ? 'Sent' : 'Waiting for approval'}</span>
      </div>
      <ol className={c.flow}>
        <li>Odoo finds it</li>
        <li>Finn drafts it</li>
        <li data-approval>You approve it</li>
        <li>Gmail sends it</li>
      </ol>
      <div className={c.draft}>
        <b>Invoice #412 is 7 days overdue</b>
        <p>
          Hi Sam, a quick reminder that invoice #412 was due last week. Could you let us know when to expect payment?
        </p>
        <small>Drafted by Finn from Odoo</small>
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
