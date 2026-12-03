// Verifica que cada URL de topic-resources.js responda con HTTP < 400.
import { readFileSync } from 'node:fs';
globalThis.window = {};
new Function(readFileSync(new URL('../topic-resources.js', import.meta.url), 'utf8'))();
const urls = [...new Set(Object.values(window.TOPIC_RESOURCES).flat().map(r => r.u))];
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
async function check(u) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(u, { method, redirect: 'follow', headers: { 'user-agent': UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(20000) });
      if (res.status < 400) return { u, status: res.status };
      if (method === 'GET') return { u, status: res.status };
    } catch (e) { if (method === 'GET') return { u, status: 'ERR ' + (e.cause?.code || e.message) }; }
  }
}
const results = [];
for (let i = 0; i < urls.length; i += 12) results.push(...await Promise.all(urls.slice(i, i + 12).map(check)));
const bad = results.filter(r => typeof r.status !== 'number' || r.status >= 400);
console.log(`checked ${results.length} urls, ${bad.length} failing`);
bad.forEach(r => console.log(r.status, r.u));
process.exit(bad.length ? 1 : 0);
