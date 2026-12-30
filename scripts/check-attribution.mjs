// node scripts/check-attribution.mjs
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../public/attribution.js', import.meta.url), 'utf8');
const store = {};
const visit = (path, search = '', referrer = '') => {
  const ctx = {
    window: {}, document: { referrer }, Date, JSON,
    location: { origin: 'https://x.com', pathname: path, search },
    localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } },
  };
  vm.runInNewContext(code, ctx);
  return ctx.window.ktFirstVisit;
};

assert.equal(visit('/blog/a', '', 'https://www.google.com/').referrer, 'https://www.google.com/');
assert.equal(visit('/sell-your-business', '', 'https://x.com/blog/a').landing, '/blog/a'); // first visit kept
assert.equal(visit('/sell-your-business', '?gclid=1').source, 'gclid=1'); // ad click replaces it
assert.equal(visit('/team', '', 'https://x.com/').source, 'gclid=1');
console.log('ok');
