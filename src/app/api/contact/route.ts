import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently accept bots without forwarding
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: 'gd-ignored' }, { status: 200 });
    }

    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const phone = (body.phone || '').trim();
    const service = (body.service || 'General').trim();
    const budget = (body.budget || 'Not specified').trim();
    const message = (body.message || '').trim();

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: 'Please provide your name.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please include at least 10 characters in your message.' },
        { status: 400 }
      );
    }

    const id = `gd-${Date.now().toString(36)}`;
    const submission = {
      id,
      name,
      email,
      phone,
      service,
      budget,
      message,
      submittedAt: new Date().toISOString(),
    };

    // Optional email/webhook forwarding when configured in Cloudflare Worker vars
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      }).catch((err) => {
        console.error('[contact-webhook-error]', err);
      });
    }

    console.log('[godigitally-quote-request]', JSON.stringify(submission));

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
