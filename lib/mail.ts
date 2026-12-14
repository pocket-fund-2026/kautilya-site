// Form emails go through Resend (send-only key). Gmail SMTP stopped accepting the mailbox password.
type Mail = {
  from: string; // display name only; the address is fixed to our verified domain
  to: string;
  cc?: string[];
  replyTo?: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer }[];
};

export async function sendMail({ from, replyTo, attachments, ...mail }: Mail) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    signal: AbortSignal.timeout(20_000),
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...mail,
      from: `${from} <weekly@whoboughtwho.com>`,
      reply_to: replyTo,
      attachments: attachments?.map((a) => ({ filename: a.filename, content: a.content.toString('base64') })),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
