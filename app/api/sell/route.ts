import { NextRequest, NextResponse } from 'next/server';
import { sendMail } from '@/lib/mail';

// Lead form on /sell-your-business (public/sell-your-business.html), the Google Ads landing page.
const FIELDS = [
  ['name', 'Name'], ['phone', 'Mobile / WhatsApp'], ['city', 'City'],
  ['industry', 'Industry'], ['revenue', 'Annual revenue'], ['timing', 'When might they sell'],
] as const;

export async function POST(req: NextRequest) {
  try {
    const data = await req.json().catch(() => null);
    const get = (k: string) => (typeof data?.[k] === 'string' ? data[k].trim().slice(0, 300) : '');

    if (get('website')) return NextResponse.json({ success: true }); // honeypot: bots fill it
    if (FIELDS.some(([k]) => !get(k)) || get('phone').replace(/\D/g, '').length < 8) {
      return NextResponse.json({ error: 'Please fill in every field with a valid mobile number.' }, { status: 400 });
    }

    // Visitor input goes into an HTML email.
    const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const rows = [...FIELDS, ['source', 'Ad / campaign tags'] as const]
      .map(([k, label]) => `<tr><td style="padding:8px 16px;font-weight:bold;">${label}</td><td style="padding:8px 16px;">${esc(get(k) || 'N/A')}</td></tr>`)
      .join('');

    // Copy the lead to the Google Sheet (scripts/seller-sheet.gs). The email is the record, so a sheet failure never fails the form.
    if (process.env.SHEET_WEBHOOK_URL) {
      await fetch(process.env.SHEET_WEBHOOK_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(8_000),
        body: JSON.stringify([...FIELDS.map(([k]) => get(k)), get('source')]),
      })
        .then(async (r) => { const t = await r.text(); if (t !== 'ok') throw new Error(`${r.status} ${t.slice(0, 200)}`); })
        .catch((e) => console.error('Seller sheet append failed:', e));
    }

    await sendMail({
      from: 'Kautilya',
      to: process.env.CONTACT_EMAIL || 'DealDesk@kautilya.pe',
      subject: `Seller lead: ${get('name')} (${get('city')}, ${get('revenue')})`,
      html: `<h2>New seller valuation request</h2><table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">${rows}</table>`,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Seller form submission error:', err);
    return NextResponse.json({ error: 'Failed to send.' }, { status: 500 });
  }
}
