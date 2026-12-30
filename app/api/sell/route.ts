import { NextRequest, NextResponse } from 'next/server';
import { sendMail } from '@/lib/mail';
import { saveLead, type Lead } from '@/lib/leads';

// Lead form on /sell-your-business (public/sell-your-business.html), the Google Ads landing page.
const FIELDS = [
  ['name', 'Name'], ['phone', 'Mobile / WhatsApp'], ['country', 'Country'], ['state', 'State'], ['city', 'City'],
  ['industry', 'Industry'], ['revenue', 'Annual revenue'], ['timing', 'When might they sell'],
] as const;

export async function POST(req: NextRequest) {
  try {
    const data = await req.json().catch(() => null);
    const get = (k: string) => (typeof data?.[k] === 'string' ? data[k].trim().slice(0, k === 'source' || k === 'referrer' ? 1000 : 300) : '')
      || (k === 'country' ? 'India' : ''); // pages opened before the country field existed do not send one

    if (get('website')) return NextResponse.json({ success: true }); // honeypot: bots fill it
    if (FIELDS.some(([k]) => !get(k) && !(k === 'state' && get('country') !== 'India')) || get('phone').replace(/\D/g, '').length < 8) {
      return NextResponse.json({ error: 'Please fill in every field with a valid mobile number.' }, { status: 400 });
    }

    // Where the request came from, as Vercel sees it (not what the visitor typed).
    const ipLocation = ['city', 'country-region', 'country']
      .map((h) => decodeURIComponent(req.headers.get(`x-vercel-ip-${h}`) ?? '')).filter(Boolean).join(', ');
    const extra = { source: get('source'), referrer: get('referrer'), landing: get('landing'), ipLocation };

    // Visitor input goes into an HTML email.
    const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const rows = [
      ...FIELDS.map(([k, label]) => [label, get(k)]),
      ['Ad / campaign tags', extra.source], ['Referring site', extra.referrer], ['First page', extra.landing], ['Location (from IP)', extra.ipLocation],
    ]
      .map(([label, v]) => `<tr><td style="padding:8px 16px;font-weight:bold;">${label}</td><td style="padding:8px 16px;">${esc(v || 'N/A')}</td></tr>`)
      .join('');

    // Record the lead first, so it survives an email failure. See /leads.
    const lead = Object.fromEntries([...FIELDS.map(([k]) => [k, get(k)]), ...Object.entries(extra), ['received', new Date().toISOString()]]) as Lead;
    const saved = await saveLead(lead).then(() => true, (e) => { console.error('Seller lead save failed:', e); return false; });

    // Copy the lead to the Google Sheet (scripts/seller-sheet.gs). A sheet failure never fails the form.
    if (process.env.SHEET_WEBHOOK_URL) {
      await fetch(process.env.SHEET_WEBHOOK_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(8_000),
        // State and country go last, so the sheet's existing columns do not shift.
        body: JSON.stringify([...FIELDS.filter(([k]) => k !== 'state' && k !== 'country').map(([k]) => get(k)), extra.source, get('state'), get('country'), extra.referrer, extra.landing, extra.ipLocation]),
      })
        .then(async (r) => { const t = await r.text(); if (t !== 'ok') throw new Error(`${r.status} ${t.slice(0, 200)}`); })
        .catch((e) => console.error('Seller sheet append failed:', e));
    }

    await sendMail({
      from: 'Kautilya',
      to: process.env.CONTACT_EMAIL || 'DealDesk@kautilya.pe',
      subject: `Seller lead: ${get('name')} (${['city', 'state', 'country', 'revenue'].map(get).filter(Boolean).join(', ')})`,
      html: `<h2>New seller valuation request</h2><table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">${rows}</table>`,
    }).catch((e) => {
      if (!saved) throw e; // lost unless one of the two worked
      console.error('Seller lead email failed:', e);
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Seller form submission error:', err);
    return NextResponse.json({ error: 'Failed to send.' }, { status: 500 });
  }
}
