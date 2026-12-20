// Self-check: every blog slug in lib/blogs.ts has its .md URL in public/llms.txt. Usage: node scripts/check-blog-md.mjs [baseUrl]
import { readFileSync } from 'node:fs';
const slugs = [...readFileSync('lib/blogs.ts', 'utf8').split('] as const')[0].matchAll(/^ {2}'([^']+)',$/gm)].map((m) => m[1]);
const llms = readFileSync('public/llms.txt', 'utf8');
const missing = slugs.filter((s) => !llms.includes(`/blog/${s}.md`));
if (!slugs.length || missing.length) { console.error('missing in llms.txt:', missing); process.exit(1); }
console.log(`ok: ${slugs.length} slugs listed`);
const base = process.argv[2]; // optional live check of headers
if (base) for (const s of slugs) {
  const r = await fetch(`${base}/blog/${s}.md`);
  const ct = r.headers.get('content-type');
  if (r.status !== 200 || !ct?.startsWith('text/markdown')) { console.error('bad', s, r.status, ct); process.exit(1); }
}
