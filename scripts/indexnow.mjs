#!/usr/bin/env node
/**
 * Submit the live sitemap to IndexNow (Bing, Yandex, Naver, Seznam, Yep).
 * Run after a deploy has gone live; the URL list is read from production.
 *
 *   npm run indexnow                          every URL in the sitemap
 *   npm run indexnow -- --since 2026-12-20    only URLs with <lastmod> on or after the date
 *   npm run indexnow -- --dry-run             list the URLs, submit nothing
 *
 * The key is public by design: IndexNow checks it against public/<key>.txt.
 */
const ORIGIN = "https://attractbirds.app";
const KEY = "ff4e98d8e03bce1c98a52398f2374107";
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000; // per request, set by the protocol

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function getText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) fail(`${url} returned ${response.status}`);
  return response.text();
}

const args = process.argv.slice(2);
let dryRun = false;
let since;
while (args.length) {
  const arg = args.shift();
  if (arg === "--dry-run") dryRun = true;
  else if (arg === "--since") {
    since = args.shift();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(since ?? "")) fail("--since needs a date: YYYY-MM-DD");
  } else fail(`Unknown argument: ${arg}`);
}

const sitemap = await getText(`${ORIGIN}/sitemap.xml`);
const urlList = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter(([, , lastmod]) => !since || (lastmod && lastmod.slice(0, 10) >= since))
  .map(([, loc]) => loc.replaceAll("&amp;", "&"));

if (!urlList.length) {
  if (since) {
    console.log(`No URLs changed since ${since}.`);
    process.exit(0);
  }
  fail("The sitemap has no URLs.");
}
if (dryRun) {
  console.log(urlList.join("\n"));
  console.log(`\n${urlList.length} URLs. Dry run: nothing submitted.`);
  process.exit(0);
}

// IndexNow accepts a submission before it checks the key, so a missing key file would fail silently.
if ((await getText(KEY_LOCATION)).trim() !== KEY) fail(`${KEY_LOCATION} does not contain the key. Is it deployed?`);

for (let start = 0; start < urlList.length; start += MAX_URLS) {
  const batch = urlList.slice(start, start + MAX_URLS);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(ORIGIN).host, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
    signal: AbortSignal.timeout(30_000),
  });
  // 200: accepted. 202: accepted, key validation pending.
  if (response.status !== 200 && response.status !== 202) fail(`IndexNow returned ${response.status}: ${await response.text()}`);
  console.log(`Submitted ${batch.length} URLs: HTTP ${response.status}`);
}
