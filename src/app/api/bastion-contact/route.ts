export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';

/**
 * Server-side proxy for the Bastion "Private Architecture Review" contact form.
 * Keeps destination and CC addresses strictly server-side so crawlers and
 * scrapers cannot harvest them from client bundles or HTML.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const firstName = str(body.first_name, 100);
  const lastName = str(body.last_name, 100);
  const jobTitle = str(body.job_title, 150);
  const companyName = str(body.company_name, 200);
  const businessEmail = str(body.business_email, 255).toLowerCase();
  const phoneNumber = str(body.phone_number, 50);
  const message = str(body.message, 5000);

  if (!firstName || !lastName || !jobTitle || !companyName || !EMAIL_RE.test(businessEmail)) {
    return NextResponse.json({ ok: false, error: 'invalid_fields' }, { status: 400 });
  }

  const recipient = process.env.BASTION_CONTACT_TO?.trim();
  const cc = process.env.BASTION_CONTACT_CC?.trim();
  if (!recipient) {
    console.error('[bastion-contact] BASTION_CONTACT_TO is not configured');
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });
  }

  const payload: Record<string, string> = {
    _subject: 'New Bastion contact form submission',
    _captcha: 'false',
    _template: 'table',
    first_name: firstName,
    last_name: lastName,
    job_title: jobTitle,
    company_name: companyName,
    business_email: businessEmail,
    phone_number: phoneNumber,
    message,
  };
  if (cc) {
    payload._cc = cc;
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      return NextResponse.json({ ok: false, error: 'upstream_failed' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[bastion-contact] upstream request failed:', err);
    return NextResponse.json({ ok: false, error: 'upstream_error' }, { status: 502 });
  }
}
