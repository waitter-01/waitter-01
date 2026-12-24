// Node.js 24. Only public calendar cells are read. No access token is needed.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import * as http from 'node:http';
import { pathToFileURL } from 'node:url';

const user = 'waitter-01';
const source = `https://github.com/users/${user}/contributions`;
const snapshot = new URL('../data/activity.json', import.meta.url);
const day = 86_400_000;
const isoDay = ms => new Date(ms).toISOString().slice(0, 10);

// Calendar rows are weekdays, not sequential dates. Match each tooltip to its cell.
// Reject unknown markup so a layout change cannot silently reset the chart.
export function parseCalendar(html) {
  const tips = new Map();
  for (const [, attrs, body] of html.matchAll(/<tool-tip\b([^>]*)>([^<]+)<\/tool-tip>/gi)) {
    const id = /\bfor="([^"]+)"/.exec(attrs)?.[1];
    const value = /^\s*(No|[\d,]+)\s+contributions?\s+on\b/i.exec(body)?.[1];
    if (id && value) tips.set(id, /^no$/i.test(value) ? 0 : Number(value.replaceAll(',', '')));
  }
  const days = new Map();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/gi)) {
    const date = /\bdata-date="([^"]+)"/.exec(tag)[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    const n = tips.get(id);
    if (!Number.isSafeInteger(n) || n < 0 || days.has(date) || isoDay(Date.parse(date)) !== date) {
      throw new Error(`Invalid GitHub contribution cell for ${date}`);
    }
    days.set(date, n);
  }
  const asOf = [...days.keys()].sort().at(-1);
  if (!asOf) throw new Error('No public contribution calendar found');
  const last = Date.parse(asOf);
  // 26 columns like GitHub's calendar. The last week runs from Sunday through asOf.
  const first = last - (25 * 7 + new Date(last).getUTCDay()) * day;
  const weeks = Array.from({ length: 26 }, (_, i) => {
    const start = first + i * 7 * day;
    let count = 0;
    for (let t = start; t < start + 7 * day && t <= last; t += day) {
      const date = isoDay(t);
      if (!days.has(date)) throw new Error(`Missing contribution data for ${date}`);
      count += days.get(date);
    }
    return { start: isoDay(start), count };
  });
  return { user, asOf, source, weeks };
}

async function update() {
  if (process.env.HTTPS_PROXY || process.env.https_proxy) http.setGlobalProxyFromEnv?.();
  const response = await fetch(source, {
    headers: { 'Accept-Language': 'en-US', 'User-Agent': 'aviation-profile-readme' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`GitHub responded with HTTP ${response.status}`);
  const data = parseCalendar(await response.text());
  const old = JSON.parse(await readFile(snapshot, 'utf8').catch(err => {
    if (err.code === 'ENOENT') return 'null';
    throw err;
  }));
  if (old?.user === user && old.source === source) {
    if (data.asOf < old.asOf) throw new Error('The public calendar is older than the saved data');
    // Avoid a bot commit just to advance the capture date on quiet days.
    if (JSON.stringify(data.weeks) === JSON.stringify(old.weeks)) {
      console.log(`Checked through ${data.asOf}. Weekly totals unchanged.`);
      return;
    }
  }
  await mkdir(new URL('.', snapshot), { recursive: true });
  await writeFile(snapshot, JSON.stringify(data, null, 2) + '\n');
  console.log(`Saved ${data.weeks.length} weeks through ${data.asOf}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await update().catch(err => {
    console.error('Activity refresh failed.', err.message);
    process.exitCode = 1;
  });
}
