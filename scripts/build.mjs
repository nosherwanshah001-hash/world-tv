// Builds data/channels.json: a compact list of publicly listed free streams
// from the iptv-org index (https://github.com/iptv-org/api).
import { writeFile, readFile, mkdir } from 'node:fs/promises';

const BASE = process.env.SOURCE_BASE || 'https://raw.githubusercontent.com/iptv-org/api/gh-pages';
const LOCAL = process.env.SOURCE_DIR; // optional folder with pre-downloaded json

async function load(name) {
  if (LOCAL) return JSON.parse(await readFile(`${LOCAL}/${name}.json`, 'utf8'));
  const res = await fetch(`${BASE}/${name}.json`);
  if (!res.ok) throw new Error(`${name}.json: HTTP ${res.status}`);
  return res.json();
}

const [channels, streams, countries, categories, logos] = await Promise.all(
  ['channels', 'streams', 'countries', 'categories', 'logos'].map(load)
);

const byId = new Map(channels.map(c => [c.id, c]));
const logoBy = new Map();
for (const l of logos) {
  if (!l.channel || !l.url || !l.url.startsWith('https://')) continue;
  if (!logoBy.has(l.channel) || (l.in_use && !l.feed)) logoBy.set(l.channel, l.url);
}

const rank = q => parseInt(q, 10) || 0;
const out = new Map();
for (const s of streams) {
  if (!s.url || s.user_agent || s.referrer) continue;      // browsers can't send these
  if (!/^https?:\/\//.test(s.url)) continue;
  const ch = s.channel ? byId.get(s.channel) : null;
  if (ch && (ch.is_nsfw || ch.closed)) continue;
  if (ch && (ch.categories || []).includes('xxx')) continue;
  const key = ch ? ch.id : 't:' + (s.title || s.url);
  if (!out.has(key)) {
    out.set(key, {
      n: ch ? ch.name : (s.title || 'Untitled'),
      c: ch ? ch.country : '',
      g: ch ? (ch.categories || []) : [],
      l: ch ? (logoBy.get(ch.id) || '') : '',
      s: []
    });
  }
  const e = out.get(key);
  if (e.s.length < 4 && !e.s.some(x => x[0] === s.url)) e.s.push([s.url, s.quality || '']);
}

const list = [...out.values()];
for (const e of list) {
  // https first (plays on a secure page), then best quality
  e.s.sort((a, b) => (b[0].startsWith('https') - a[0].startsWith('https')) || rank(b[1]) - rank(a[1]));
}
list.sort((a, b) => a.n.localeCompare(b.n));

const used = new Set(list.map(e => e.c));
const data = {
  updated: new Date().toISOString().slice(0, 10),
  countries: countries.filter(c => used.has(c.code)).map(c => [c.code, c.name, c.flag]),
  categories: categories.filter(c => c.id !== 'xxx').map(c => [c.id, c.name]),
  channels: list.map(e => [e.n, e.c, e.g, e.l, e.s])
};

await mkdir('data', { recursive: true });
await writeFile('data/channels.json', JSON.stringify(data));
console.log(`channels: ${list.length}, countries: ${data.countries.length}`);
