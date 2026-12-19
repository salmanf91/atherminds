import { COMPANY } from '@/data/company';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) || []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);

  if (ipRequests.size > 500) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) ipRequests.delete(key);
      else ipRequests.set(key, valid);
    }
  }

  return false;
}

function cleanText(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return Response.json(
        {
          ok: false,
          error: 'Too many submissions from your connection. Please wait a few minutes and try again.',
        },
        { status: 429 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { ok: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    // Honeypot trap for automated submissions
    const honeypot = cleanText(body?.websiteUrl || body?._hp || '', 200);
    if (honeypot.length > 0) {
      return Response.json({ ok: true, message: 'Request Received' }, { status: 200 });
    }

    const name = cleanText(body?.name, 120);
    const email = cleanText(body?.email, 200).toLowerCase();
    const company = cleanText(body?.company, 160);
    const phoneOrRole = cleanText(body?.phoneOrRole || body?.phone, 160);
    const service = cleanText(body?.service || body?.selectedService || 'General Inquiry', 160);
    const sourcePage = cleanText(body?.sourcePage || '/', 200);
    const message = cleanText(body?.message ?? body?.brief ?? '', 5000);
    const ndaRequested = Boolean(body?.ndaRequested);

    if (name.length < 2) {
      return Response.json(
        { ok: false, error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return Response.json(
        { ok: false, error: 'Please enter a valid work email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return Response.json(
        { ok: false, error: 'Please include a brief note about your project (at least 10 characters).' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'website@atherminds.com';
    const toEmail = process.env.CONTACT_TO_EMAIL || COMPANY.email;

    if (!apiKey) {
      return Response.json(
        {
          ok: false,
          error:
            `Email delivery is not configured yet on this server. Please try again shortly or email ${COMPANY.email}.`,
        },
        { status: 503 }
      );
    }

    const subject = `New Atherminds Enquiry: ${service} — ${name}`;
    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0E1A33; max-width: 640px;">
        <h2 style="margin: 0 0 16px; font-size: 20px;">New Website Enquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          <tr><td style="padding: 6px 0; font-weight: 600; width: 140px;">Name</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Company</td><td>${escapeHtml(company || '—')}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Role / Phone</td><td>${escapeHtml(phoneOrRole || '—')}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Service</td><td>${escapeHtml(service)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">Source Page</td><td>${escapeHtml(sourcePage)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: 600;">NDA Requested</td><td>${ndaRequested ? 'Yes' : 'No'}</td></tr>
        </table>
        <div style="padding: 14px; background: #F7F9FB; border: 1px solid #DCE5F2; border-radius: 8px; white-space: pre-wrap;">
          ${escapeHtml(message)}
        </div>
      </div>
    `;

    const text = [
      `New Website Enquiry`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || '-'}`,
      `Role / Phone: ${phoneOrRole || '-'}`,
      `Service: ${service}`,
      `Source Page: ${sourcePage}`,
      `NDA Requested: ${ndaRequested ? 'Yes' : 'No'}`,
      '',
      message,
    ].join('\n');

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      return Response.json(
        {
          ok: false,
          error: 'Could not send your request right now. Please try again in a moment.',
        },
        { status: 502 }
      );
    }

    const result = await resendRes.json().catch(() => ({}));
    return Response.json(
      { ok: true, id: result.id || null, message: 'Request Received' },
      { status: 200 }
    );
  } catch {
    return Response.json(
      {
        ok: false,
        error: 'An unexpected error occurred while sending your request. Please retry.',
      },
      { status: 500 }
    );
  }
}
