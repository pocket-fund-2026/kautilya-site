import writeExcelFile from 'write-excel-file/node';
import { LEAD_KEYS, listLeads, STATUSES, updateLead, type Lead } from '@/lib/leads';
import { endSession, html, loggedIn, loginPage, ownForm, SECURITY } from '@/lib/leads-auth';

// Password-protected view, editing and Excel download of the /sell-your-business leads.
export const dynamic = 'force-dynamic';

const HEADINGS = ['Received (IST)', 'Name', 'Mobile / WhatsApp', 'Country', 'State', 'City', 'Industry', 'Annual revenue', 'When might they sell', 'Ad / campaign tags', 'Referring site', 'First page', 'Location (from IP)', 'Status', 'Notes'];
const row = (l: Lead) => [
  new Date(l.received).toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).slice(0, 16),
  ...LEAD_KEYS.map((k) => l[k] ?? ''),
  l.status ?? 'New',
  l.note ?? '',
];
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const LABELS = { name: 'Name', phone: 'Mobile / WhatsApp', country: 'Country', state: 'State', city: 'City', industry: 'Industry', revenue: 'Annual revenue', timing: 'When might they sell' } as const;

function cameFrom(l: Lead) {
  const tags = new URLSearchParams(l.source);
  if (['gclid', 'gbraid', 'wbraid', 'gad_source'].some((k) => tags.has(k))) return 'Google ad';
  if (tags.has('utm_source')) return [tags.get('utm_source'), tags.get('utm_medium')].filter(Boolean).join(' / ');
  if (tags.has('fbclid')) return 'Facebook / Instagram';
  if (tags.has('li_fat_id')) return 'LinkedIn ad';
  if (!l.referrer) return l.source || 'Direct or unknown';
  const host = URL.canParse(l.referrer) ? new URL(l.referrer).hostname.replace(/^www\./, '') : l.referrer;
  return /^google\./.test(host) ? 'Google search' : host;
}

// Optional here: older leads have neither, and some countries have no states.
const OPTIONAL = ['country', 'state'];
function card(l: Lead & { id: string }) {
  const [received] = row(l);
  const status = l.status ?? 'New';
  const digits = l.phone.replace(/\D/g, '');
  const wa = digits.length === 10 && (l.country || 'India') === 'India' ? `91${digits}` : digits; // bare 10-digit numbers are Indian mobiles
  const fields = Object.entries(LABELS)
    .map(([k, label]) => `<label>${label}<input name="${k}" value="${esc(l[k as keyof typeof LABELS] ?? '')}" maxlength="300"${OPTIONAL.includes(k) ? '' : ' required'}></label>`)
    .join('');
  const facts = [['Location', [l.city, l.state, l.country].filter(Boolean).join(', ')], ['Industry', l.industry], ['Revenue', l.revenue], ['Timing', l.timing], ['Came from', cameFrom(l)], ...[
    ['Campaign', new URLSearchParams(l.source).get('utm_campaign')], ['Search keyword', new URLSearchParams(l.source).get('utm_term')],
    ['First page', l.landing], ['Location (from IP)', l.ipLocation],
  ].filter((f): f is [string, string] => !!f[1])];
  return `<article class="${esc(status)}">
<header><h2>${esc(l.name)}</h2><span class="badge">${esc(status)}</span></header>
<p class="when">${esc(received)} IST</p>
<p class="contact"><a href="tel:${esc(l.phone.replace(/[^\d+]/g, ''))}">${esc(l.phone)}</a><a href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
<dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<form method="post" action="/leads">
<input type="hidden" name="id" value="${esc(l.id)}">
<label>Status<select name="status">${STATUSES.map((v) => `<option${v === status ? ' selected' : ''}>${v}</option>`).join('')}</select></label>
<label>Notes<textarea name="note" maxlength="2000" rows="3" placeholder="Called, follow up Friday…">${esc(l.note ?? '')}</textarea></label>
<details><summary>Edit details</summary>${fields}</details>
<button>Save</button>
</form>
</article>`;
}

const CSS = `*{box-sizing:border-box}body{margin:0;font:15px/1.45 system-ui,sans-serif;background:#f5f2ec;color:#14282f}
.top{background:#0B485D;color:#fff;padding:20px 24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
h1{font-size:22px;margin:0}.actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.actions button{margin:0;width:auto;padding:9px 20px;background:transparent;border:1px solid #C9B99A}.top a{background:#C9B99A;color:#0B485D;padding:10px 20px;border-radius:999px;font-weight:600;text-decoration:none}
main{max-width:1200px;margin:0 auto;padding:20px}nav{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
nav a{padding:8px 16px;border-radius:999px;background:#fff;border:1px solid #ddd5c6;color:#0B485D;text-decoration:none}
nav a[aria-current]{background:#0B485D;border-color:#0B485D;color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:16px;align-items:start}
article{--c:#346B7E;background:#fff;border-radius:14px;border-top:5px solid var(--c);padding:18px;box-shadow:0 1px 4px #0000001a;overflow-wrap:anywhere}
.Hot{--c:#b3261e}.Warm{--c:#a85b00}.Cold{--c:#2f5fb3}.Junk{--c:#6b6b6b}
article header{display:flex;justify-content:space-between;gap:8px;align-items:start}h2{font-size:18px;margin:0}
.badge{background:var(--c);color:#fff;border-radius:999px;padding:2px 12px;font-size:12px;font-weight:600}
.when{margin:2px 0 10px;color:#5b6b70;font-size:13px}.contact{display:flex;gap:16px;flex-wrap:wrap;margin:0 0 12px}.contact a{color:#0B485D;font-weight:600}
dl{margin:0 0 12px}dl div{display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-bottom:1px solid #eee}dt{color:#5b6b70}dd{margin:0;text-align:right}
label{display:block;font-size:12px;font-weight:600;color:#5b6b70;margin-top:10px}
input,select,textarea{display:block;width:100%;margin-top:4px;padding:9px 10px;font:400 15px system-ui,sans-serif;border:1px solid #c9c2b5;border-radius:8px;background:#fff;color:#14282f}
summary{cursor:pointer;margin-top:12px;color:#0B485D;font-weight:600}
button{margin-top:14px;width:100%;padding:11px;border:0;border-radius:999px;background:#0B485D;color:#fff;font:600 15px system-ui,sans-serif;cursor:pointer}`;

export async function GET(req: Request) {
  if (!loggedIn(req)) return loginPage();

  const leads = await listLeads();
  const url = new URL(req.url);

  if (url.searchParams.has('download')) {
    // Every cell is typed as text, so visitor input can never run as a formula.
    const data = [
      HEADINGS.map((value) => ({ value, type: String, fontWeight: 'bold' as const })),
      ...leads.map(row).map((r) => r.map((value) => ({ value, type: String }))),
    ];
    const file = await writeExcelFile(data, { columns: [18, 24, 20, 18, 22, 18, 22, 18, 20, 60, 40, 30, 30, 12, 50].map((width) => ({ width })) }).toBuffer();
    return new Response(new Uint8Array(file), {
      headers: {
        ...SECURITY,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="kautilya-seller-leads-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      },
    });
  }

  const filter = STATUSES.find((v) => v === url.searchParams.get('status'));
  const shown = filter ? leads.filter((l) => (l.status ?? 'New') === filter) : leads;
  const chip = (label: string, href: string, count: number, current: boolean) =>
    `<a href="${href}"${current ? ' aria-current="page"' : ''}>${label} ${count}</a>`;
  return html(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Seller leads</title><style>${CSS}</style>
<div class="top"><h1>Kautilya seller leads</h1><div class="actions"><a href="/leads?download">Download Excel</a><form method="post" action="/leads"><button name="logout" value="1">Log out</button></form></div></div>
<main><nav aria-label="Filter by status">${chip('All', '/leads', leads.length, !filter)}${STATUSES.map((v) => chip(v, `/leads?status=${v}`, leads.filter((l) => (l.status ?? 'New') === v).length, filter === v)).join('')}</nav>
<div class="grid">${shown.map(card).join('') || '<p>No leads here yet.</p>'}</div></main></html>`,
  );
}

export async function POST(req: Request) {
  if (!ownForm(req)) return new Response('Forbidden', { status: 403, headers: SECURITY });
  const form = await req.formData();
  if (form.has('logout')) return new Response(null, { status: 303, headers: { ...SECURITY, Location: '/leads', 'Set-Cookie': endSession() } });
  if (!loggedIn(req)) return loginPage('Please log in again. Your last change was not saved.');

  const get = (k: string, max = 300) => String(form.get(k) ?? '').trim().slice(0, max);
  const status = STATUSES.find((v) => v === get('status'));
  const details = Object.fromEntries(Object.keys(LABELS).map((k) => [k, get(k)]));
  if (!status || Object.entries(details).some(([k, v]) => !OPTIONAL.includes(k) && !v)) return new Response('Please fill in every field.', { status: 400, headers: SECURITY });

  await updateLead(get('id'), { ...details, status, note: get('note', 2000) });
  return new Response(null, { status: 303, headers: { ...SECURITY, Location: '/leads' } });
}
