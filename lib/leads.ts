import { get as getBlob, list, put } from '@vercel/blob';

// Seller leads live in a private Vercel Blob store, one JSON file per lead (no overwrites, so none get lost).
const PREFIX = 'seller-leads/';
export const LEAD_KEYS = ['name', 'phone', 'city', 'industry', 'revenue', 'timing', 'source'] as const;
export type Lead = { received: string } & Record<(typeof LEAD_KEYS)[number], string>;

export async function saveLead(lead: Lead) {
  await put(`${PREFIX}${lead.received}-${crypto.randomUUID()}.json`, JSON.stringify(lead), {
    access: 'private',
    contentType: 'application/json',
  });
}

// shortcut: reads every lead on each visit; move to a database past a few thousand leads.
export async function listLeads(): Promise<Lead[]> {
  const paths: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, cursor });
    paths.push(...page.blobs.map((b) => b.pathname));
    cursor = page.cursor;
  } while (cursor);

  const leads: Lead[] = [];
  for (let i = 0; i < paths.length; i += 25) {
    leads.push(...await Promise.all(paths.slice(i, i + 25).map(async (p) => {
      const res = await getBlob(p, { access: 'private' });
      if (res?.statusCode !== 200) throw new Error(`Could not read ${p}`); // never show a partial list as complete
      return new Response(res.stream).json() as Promise<Lead>;
    })));
  }
  return leads.sort((a, b) => b.received.localeCompare(a.received));
}
