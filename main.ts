// Sixth daily make.fun Boost X round, opened 21 Dec 2026.
// Reads POSTS.json, sanity-checks it, writes a summary.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.MAKEFUN_BOT_DIR ?? '.';
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const die = (why: string): never => {
  console.error(why);
  process.exit(1);
};

let data: { posts?: unknown };
try {
  data = JSON.parse(readFileSync(join(base, 'POSTS.json'), 'utf8'));
} catch {
  die('POSTS.json unreadable');
}

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  die('POSTS.json needs 1-4 entries');
}

const rx = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
const ids = new Set<string>();
const urls: string[] = [];
let author = '';

for (const raw of data.posts) {
  if (typeof raw !== 'string') die('entries must be strings');
  const url = raw.trim();
  const hit = rx.exec(url);
  if (!hit) die(`bad url ${url}`);
  const who = hit[1].toLowerCase();
  author ||= who;
  if (who !== author) die('more than one author');
  if (ids.has(hit[2])) die('duplicate id');
  ids.add(hit[2]);
  urls.push(url);
}

if (author === 'makefunai') die('pool account excluded');

mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, 'POSTS.json'), JSON.stringify({ posts: urls }, null, 2) + '\n');
writeFileSync(
  join(dest, 'summary.json'),
  JSON.stringify({ round: 'boost-x-daily-20261221-2000', author, n: urls.length, posts: urls }, null, 2) + '\n',
);
console.log(`${urls.length} post(s), author @${author}, round boost-x-daily-20261221-2000`);
