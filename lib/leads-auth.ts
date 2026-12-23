import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

// Shared-password login for /leads. The session is a signed expiry time in a cookie,
// so changing LEADS_PASSWORD logs everyone out.
const HOURS = 12;
const COOKIE = 'leads_session';
export const SECURITY = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

const password = () => process.env.LEADS_PASSWORD ?? '';
const usable = () => password().length >= 12; // unset or weak password: locked
const same = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const sign = (expires: string) => createHmac('sha256', password()).update(expires).digest('hex');
const setCookie = (value: string, seconds: number) => `${COOKIE}=${value}; Path=/leads; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`;

export const passwordOk = (given: string) => usable() && same(given, password());
export const startSession = () => {
  const expires = String(Date.now() + HOURS * 3600_000);
  return setCookie(`${expires}.${sign(expires)}`, HOURS * 3600);
};
export const endSession = () => setCookie('', 0);

export function loggedIn(req: Request) {
  const [, expires = '', mac = ''] = req.headers.get('cookie')?.match(/(?:^|;\s*)leads_session=(\d+)\.([0-9a-f]{64})/) ?? [];
  return usable() && Number(expires) > Date.now() && same(mac, sign(expires));
}

export function ownForm(req: Request) {
  const origin = req.headers.get('origin');
  return !!origin && URL.canParse(origin) && new URL(origin).host === req.headers.get('host');
}

export function html(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      ...SECURITY,
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    },
  });
}

export const loginPage = (error = '') => html(
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Log in · Seller leads</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:20px;background:#0B485D;font:15px system-ui,sans-serif;color:#14282f}
form{width:100%;max-width:340px;background:#fff;border-radius:14px;padding:28px}h1{font-size:20px;margin:0 0 16px}label{display:block;font-weight:600;font-size:13px}
input{display:block;width:100%;margin-top:6px;padding:11px;font:400 16px system-ui,sans-serif;border:1px solid #c9c2b5;border-radius:8px}
button{margin-top:16px;width:100%;padding:12px;border:0;border-radius:999px;background:#0B485D;color:#fff;font:600 15px system-ui,sans-serif;cursor:pointer}p{color:#b3261e;margin:0 0 12px}</style>
<form method="post" action="/leads/login"><h1>Kautilya seller leads</h1>${error && `<p role="alert">${error}</p>`}
<label>Password<input type="password" name="password" autocomplete="current-password" required autofocus></label><button>Log in</button></form></html>`,
  401,
);
