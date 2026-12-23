import { loginPage, ownForm, passwordOk, SECURITY, startSession } from '@/lib/leads-auth';

export async function POST(req: Request) {
  if (!ownForm(req)) return new Response('Forbidden', { status: 403, headers: SECURITY });
  const form = await req.formData().catch(() => null);
  if (!passwordOk(String(form?.get('password') ?? ''))) return loginPage('Wrong password.');
  return new Response(null, { status: 303, headers: { ...SECURITY, Location: '/leads', 'Set-Cookie': startSession() } });
}
