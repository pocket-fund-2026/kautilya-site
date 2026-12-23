import { createHash, timingSafeEqual } from 'node:crypto';
import writeExcelFile from 'write-excel-file/node';
import { LEAD_KEYS, listLeads, type Lead } from '@/lib/leads';

// Password-protected view and Excel download of the /sell-your-business leads. Any username works.
export const dynamic = 'force-dynamic';

const HEADINGS = ['Received (IST)', 'Name', 'Mobile / WhatsApp', 'City', 'Industry', 'Annual revenue', 'When might they sell', 'Ad / campaign tags'];
const SECURITY = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

const hash = (s: string) => createHash('sha256').update(s).digest();

function allowed(header: string | null) {
  const password = process.env.LEADS_PASSWORD ?? '';
  if (password.length < 12 || !header?.startsWith('Basic ')) return false; // unset or weak password: locked
  const decoded = Buffer.from(header.slice(6), 'base64').toString();
  return timingSafeEqual(hash(decoded.slice(decoded.indexOf(':') + 1)), hash(password));
}

const row = (l: Lead) => [
  new Date(l.received).toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).slice(0, 16),
  ...LEAD_KEYS.map((k) => l[k] ?? ''),
];
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function GET(req: Request) {
  if (!allowed(req.headers.get('authorization'))) {
    return new Response('Password required.', {
      status: 401,
      headers: { ...SECURITY, 'WWW-Authenticate': 'Basic realm="Kautilya leads", charset="UTF-8"' },
    });
  }

  const rows = (await listLeads()).map(row);

  if (new URL(req.url).searchParams.has('download')) {
    // Every cell is typed as text, so visitor input can never run as a formula.
    const data = [
      HEADINGS.map((value) => ({ value, type: String, fontWeight: 'bold' as const })),
      ...rows.map((r) => r.map((value) => ({ value, type: String }))),
    ];
    const file = await writeExcelFile(data, { columns: [18, 24, 20, 18, 22, 18, 20, 60].map((width) => ({ width })) }).toBuffer();
    return new Response(new Uint8Array(file), {
      headers: {
        ...SECURITY,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="kautilya-seller-leads-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      },
    });
  }

  const tr = (cells: string[], tag: 'td' | 'th') => `<tr>${cells.map((c) => `<${tag}>${esc(c)}</${tag}>`).join('')}</tr>`;
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Seller leads</title>
<style>body{font:14px system-ui,sans-serif;margin:24px}a{display:inline-block;background:#111;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none}div{overflow-x:auto;margin-top:16px}table{border-collapse:collapse}th,td{border:1px solid #ddd;padding:6px 10px;text-align:left;vertical-align:top}td:last-child{max-width:320px;word-break:break-all}</style>
<h1>Seller leads (${rows.length})</h1><a href="/leads?download">Download Excel</a>
<div><table>${tr(HEADINGS, 'th')}${rows.map((r) => tr(r, 'td')).join('')}</table></div></html>`,
    {
      headers: {
        ...SECURITY,
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
      },
    },
  );
}
