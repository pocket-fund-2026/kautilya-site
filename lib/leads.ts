import { get as getBlob, list, put } from '@vercel/blob';

// Seller leads live in a private Vercel Blob store, one JSON file per lead (no overwrites, so none get lost).
const PREFIX = 'seller-leads/';
export const LEAD_KEYS = ['name', 'phone', 'country', 'state', 'city', 'industry', 'revenue', 'timing', 'source', 'referrer', 'landing', 'ipLocation'] as const;
export const STATUSES = ['New', 'Hot', 'Warm', 'Cold', 'Junk'] as const;
export type Lead = { received: string; status?: string; note?: string } & Record<(typeof LEAD_KEYS)[number], string>;

export async function saveLead(lead: Lead) {
  await put(`${PREFIX}${lead.received}-${crypto.randomUUID()}.json`, JSON.stringify(lead), {
    access: 'private',
    contentType: 'application/json',
  });
}

// shortcut: reads every lead on each visit; move to a database past a few thousand leads.
async function readLead(path: string): Promise<Lead> {
  const res = await getBlob(path, { access: 'private', useCache: false }); // edits must show at once
  if (res?.statusCode !== 200) throw new Error(`Could not read ${path}`); // never show a partial list as complete
  return new Response(res.stream).json() as Promise<Lead>;
}

/** Overwrites the given fields of one existing lead; `received` never changes. */
export async function updateLead(id: string, changes: Partial<Omit<Lead, 'received'>>) {
  if (!/^seller-leads\/[\w.:-]+\.json$/.test(id)) throw new Error('Bad lead id');
  await put(id, JSON.stringify({ ...await readLead(id), ...changes }), {
    access: 'private',
    contentType: 'application/json',
    allowOverwrite: true,
  });
}

export async function listLeads(): Promise<(Lead & { id: string })[]> {
  const paths: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: PREFIX, cursor });
    paths.push(...page.blobs.map((b) => b.pathname));
    cursor = page.cursor;
  } while (cursor);

  const leads: (Lead & { id: string })[] = [];
  for (let i = 0; i < paths.length; i += 25) {
    leads.push(...await Promise.all(paths.slice(i, i + 25).map(async (id) => ({ ...await readLead(id), id }))));
  }
  return leads.sort((a, b) => b.received.localeCompare(a.received));
}
