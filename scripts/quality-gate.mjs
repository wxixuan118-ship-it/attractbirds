#!/usr/bin/env node
/**
 * Publish gate for programmatic pages (PSEO_EXPANSION_PLAN.md section 1).
 *
 *   npm run build
 *   node scripts/quality-gate.mjs /migration/hummingbirds/ohio …   # these URLs
 *   node scripts/quality-gate.mjs --prefix /migration,/bird-food/  # every sitemap URL below these paths
 *                                                                 # (a trailing slash leaves the path itself out)
 *   node scripts/quality-gate.mjs --prefix /migration --json gate.json --html dir
 *
 * Renders pages from the built worker (dist/) and requires, for every URL given:
 *   1. on-page audit score ≥ 95 (the onpage-audit skill; needs python3 with requests and beautifulsoup4,
 *      set PYTHON to use a virtualenv and ONPAGE_AUDIT to point at another copy of the script)
 *   2. ≥ 900 words of prose. Navigation, captions, tables and references do not count
 *   3. ≥ 2 images, each with alt text, width and height, and a credit with a licence in its caption
 *   4. BreadcrumbList + Article + FAQPage JSON-LD that matches the visible page
 *   5. a References section with ≥ 3 linked entries, each with a retrieval date
 *   6. body overlap ≤ 5 % with every other page, both in this batch and already published:
 *      share of the shorter page's 6-word runs also found on the other page, raw and
 *      with state names, bird names, food names and numbers masked. Tables count as body here
 * and, for its place in the site (plan sections 11.3, 12.4 and 13):
 *   7. a visible breadcrumb equal to the BreadcrumbList JSON-LD, one step per URL segment
 *   8. a link to the parent page in the first paragraph, and the parent links back down
 *   9. ≥ 3 other pages linking to it from their body copy, the parent or pillar among them.
 *      Header, footer, breadcrumbs and related-link blocks are <nav> and do not count
 *  10. links in the main region only to published pages, ≤ 6 per related block, and no
 *      anchor text used for two different pages
 *  11. ≤ 3 clicks from the home page
 *
 * Exits 1 when any page fails. The thresholds are the plan's; do not lower them
 * to let a page through. Rewrite the page or leave it out of lib/indexing.ts.
 */
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { register } from "tsx/esm/api";

// The word lists are TypeScript; Node only strips types by itself from 22.18 on.
register();

const GATE = { audit: 95, words: 900, images: 2, references: 3, overlap: 0.05, inbound: 3, depth: 3, related: 6 };
const REQUIRED_SCHEMA = ["BreadcrumbList", "Article", "FAQPage"];
const ORIGIN = "https://attractbirds.app";

// ─── Rendering ─────────────────────────────────────────────────

// Rendered as a crawler sees it. Without any User-Agent the framework streams <title> and canonical into <body>.
const HEADERS = { accept: "text/html", "user-agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" };
let worker;
export async function render(route) {
  worker ??= (await import(new URL("../dist/server/index.js", import.meta.url).href)).default;
  const response = await worker.fetch(new Request(`http://localhost${route}`, { headers: HEADERS }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  return { status: response.status, body: await response.text() };
}

export async function sitemapRoutes() {
  const { body } = await render("/sitemap.xml");
  return [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

// ─── HTML helpers ──────────────────────────────────────────────

const VOID = new Set(["img", "input", "br", "hr", "meta", "link"]);
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (_, e) => (e[0] === "#" ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENTITIES[e.toLowerCase()] ?? " "));
const inner = (html) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, "");
/** Visible text. Block tags separate words, inline tags do not ("U<sup>1</sup>" stays attached). */
const text = (html) => decode(inner(html).replace(/<\/?(a|b|strong|em|i|span|sup|sub|small)\b[^>]*>/gi, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

/** Start and end offsets of every element whose opening tag matches. */
function elements(html, opening) {
  const found = [];
  const re = new RegExp(opening.source, "gi");
  for (let m = re.exec(html); m; m = re.exec(html)) {
    const tag = m[0].match(/^<([a-z0-9]+)/i)[1].toLowerCase();
    let end = m.index + m[0].length;
    if (!VOID.has(tag) && !m[0].endsWith("/>")) {
      const tags = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
      tags.lastIndex = end;
      let depth = 1;
      for (let t = tags.exec(html); t && depth; t = depth ? tags.exec(html) : null) { if (!t[0].endsWith("/>")) depth += t[1] ? -1 : 1; end = t.index + t[0].length; }
    }
    found.push([m.index, end]);
    re.lastIndex = end;
  }
  return found;
}
const without = (html, opening) => elements(html, opening).reverse().reduce((out, [a, b]) => `${out.slice(0, a)} ${out.slice(b)}`, html);

const main = (html) => { const clean = inner(html); const [range] = elements(clean, /<main\b[^>]*>/); return range ? clean.slice(...range) : clean; };

/**
 * Body copy: the main region without navigation, breadcrumb, forms, buttons,
 * figures' captions and credits, SVG text, citation markers and the source list.
 */
export function bodyHtml(html) {
  let body = main(html);
  for (const opening of [/<(?:nav|aside|form|button|select|svg|figcaption|footer|header)\b[^>]*>/, /<div\b[^>]*class="breadcrumb"[^>]*>/, /<sup\b[^>]*class="cite"[^>]*>/, /<section\b[^>]*id="references"[^>]*>/, /<ol\b[^>]*class="source-list"[^>]*>/]) body = without(body, opening);
  return body;
}

const words = (s) => s.toLowerCase().replace(/[’‘]/g, "'").split(/[^\p{L}\p{N}']+/u).filter(Boolean);
export const proseWords = (html) => words(text(without(bodyHtml(html), /<(?:table|dl)\b[^>]*>/))).length;

// ─── Similarity ────────────────────────────────────────────────

const { US_STATES_DATA } = await import("../data/us-states-data.ts");
const { birdCatalog } = await import("../data/bird-catalog.ts");
const birdNames = new Set(birdCatalog.flatMap((b) => { const name = b.commonName.toLowerCase(); const last = name.split(/[\s-]/).pop(); return [name, `${name}s`, name.replace(/ [^ ]+$/, ""), last, `${last}s`]; }));
const alternation = (terms) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...terms].filter((t) => t.length > 2).sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "gu");
const STATE_RE = alternation(US_STATES_DATA.map((s) => s.name.toLowerCase()));
const BIRD_RE = alternation(birdNames);
// Same reason as states and birds: a food page must not be another one with the food swapped.
const { foodArticles } = await import("../data/articles/index.ts");
const FOOD_RE = alternation(new Set(Object.values(foodArticles).flatMap(({ food }) => [food, food.replace(/(?:(?<=berr)ies|s)$/, (end) => (end === "ies" ? "y" : ""))])));
const mask = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(STATE_RE, " xstate ").replace(BIRD_RE, " xbird ").replace(FOOD_RE, " xfood ").replace(/\d[\d,.:%]*/g, " xnum ");

function runs(tokens, n = 6) {
  const set = new Set();
  for (let i = 0; i + n <= tokens.length; i++) set.add(tokens.slice(i, i + n).join(" "));
  return set;
}
export function fingerprint(html) {
  const copy = text(bodyHtml(html));
  return { raw: runs(words(copy)), masked: runs(words(mask(copy))) };
}
/** Share of the shorter page's 6-word runs that also occur on the other page. */
export function overlap(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  if (!small.size) return 0;
  let shared = 0;
  for (const run of small) if (large.has(run)) shared++;
  return shared / small.size;
}

// ─── Single-page checks ────────────────────────────────────────

const attribute = (tag, name) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? "");
const normal = (s) => words(s).join(" ");

export function checkPage(route, html) {
  const problems = [];
  const region = main(html);

  const count = proseWords(html);
  if (count < GATE.words) problems.push(`${count} words of prose`);

  // Images: <img>, or an inline <svg role="img"> chart, inside a <figure> whose caption credits it.
  let images = 0;
  for (const [a, b] of elements(region, /<figure\b[^>]*>/)) {
    const figure = region.slice(a, b);
    const picture = figure.match(/<img\b[^>]*>/)?.[0] ?? figure.match(/<svg\b[^>]*role="img"[^>]*>/)?.[0];
    if (!picture) continue;
    const missing = [];
    if (!(attribute(picture, "alt") || attribute(picture, "aria-label"))) missing.push("alt");
    if (!(Number(attribute(picture, "width")) > 0 && Number(attribute(picture, "height")) > 0)) missing.push("size");
    const caption = figure.match(/<figcaption\b[\s\S]*<\/figcaption>/)?.[0] ?? "";
    if (!/href="https?:/.test(caption) || !/CC0|CC BY|Public domain/i.test(text(caption))) missing.push("credit and licence");
    if (missing.length) problems.push(`image ${images + 1} lacks ${missing.join(", ")}`); else images++;
  }
  if ((region.match(/<img\b/g) ?? []).length > (region.match(/<figure\b/g) ?? []).length) problems.push("an <img> sits outside a credited <figure>");
  if (images < GATE.images) problems.push(`${images} complete images`);

  // Structured data
  const visible = normal(text(region));
  const head = html.slice(0, html.indexOf("</head>"));
  if (!head.includes(`rel="canonical" href="${ORIGIN}${route}"`)) problems.push("canonical missing from <head> or pointing elsewhere");
  if (!/name="robots" content="index, follow"/.test(head)) problems.push("not index, follow");
  const blocks = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { blocks.push(...[JSON.parse(json)].flat()); } catch { problems.push("JSON-LD does not parse"); }
  }
  for (const type of REQUIRED_SCHEMA) if (!blocks.some((b) => b["@type"] === type)) problems.push(`no ${type} JSON-LD`);
  for (const block of blocks) {
    if (block["@type"] === "FAQPage") for (const q of block.mainEntity) {
      if (!visible.includes(normal(q.name)) || !normal(text(without(region, /<sup\b[^>]*>/))).includes(normal(q.acceptedAnswer.text))) problems.push(`FAQ JSON-LD differs from the page: "${q.name}"`);
    }
    if (block["@type"] === "Article" && block.mainEntityOfPage !== `${ORIGIN}${route}`) problems.push("Article JSON-LD names another URL");
    if (block["@type"] === "BreadcrumbList") {
      const last = block.itemListElement.at(-1);
      if (last.item !== `${ORIGIN}${route}`) problems.push("breadcrumb does not end at this page");
      for (const item of block.itemListElement) if (!visible.includes(normal(item.name))) problems.push(`breadcrumb "${item.name}" is not visible`);
    }
  }

  if (/^\/birdhouses\/./.test(route) && !blocks.some((b) => b["@type"] === "HowTo" && b.step.length >= 3 && b.step.every((step) => visible.includes(normal(step.text).slice(0, 40))))) problems.push("no HowTo JSON-LD that matches the visible steps");

  // Rich text and references
  if (!/<(?:ul|ol)\b/.test(bodyHtml(html))) problems.push("no list in the body");
  if (!/<table\b/.test(region) && !/^\/migration$/.test(route)) problems.push("no table in the body");
  const [range] = elements(region, /<section\b[^>]*id="references"[^>]*>/);
  const entries = range ? elements(region.slice(...range), /<li\b[^>]*>/).map(([a, b]) => region.slice(range[0] + a, range[0] + b)) : [];
  const complete = entries.filter((li) => /href="https?:/.test(li) && /Retrieved [A-Z][a-z]+ \d+, \d{4}/.test(text(li)));
  if (complete.length < GATE.references || complete.length < entries.length) problems.push(`${complete.length} of ${entries.length} references have a link and a retrieval date`);
  const markers = [...new Set([...region.matchAll(/aria-label="Source (\d+):/g)].map((m) => Number(m[1])))];
  for (let id = 1; id <= entries.length; id++) if (!markers.includes(id)) problems.push(`reference ${id} is never cited`);

  return { words: count, images, references: complete.length, problems };
}

// ─── Place in the site ─────────────────────────────────────────

/** Internal links as [path, anchor text]; fragments and query strings dropped. */
function links(html) {
  return elements(html, /<a\b[^>]*>/).map(([a, b]) => html.slice(a, b)).map((a) => [attribute(a, "href"), text(a)])
    .filter(([href]) => href.startsWith("/") && !href.startsWith("//"))
    .map(([href, anchor]) => [href.replace(/[?#].*$/, "").replace(/(.)\/+$/, "$1") || "/", anchor]);
}

/** Who links to whom over all published pages. `pages` maps a route to its HTML. */
export function linkGraph(pages) {
  const all = new Map(), inbound = new Map();
  for (const [route, html] of pages) {
    all.set(route, new Set(links(inner(html)).map(([to]) => to)));
    for (const to of new Set(links(bodyHtml(html)).map(([href]) => href))) if (to !== route) inbound.set(to, [...(inbound.get(to) ?? []), route]);
  }
  const depth = new Map([["/", 0]]);
  for (const route of depth.keys()) for (const to of all.get(route) ?? []) if (pages.has(to) && !depth.has(to)) depth.set(to, depth.get(route) + 1);
  return { published: new Set(pages.keys()), all, inbound, depth };
}

/** Reachable but deliberately not indexed, so absent from the sitemap. */
const UTILITY = new Set(["/image-credits"]);

export function checkLinks(route, html, graph) {
  const problems = [];
  const region = main(html);
  const segments = route.split("/").filter(Boolean);
  const parent = segments.length > 1 ? `/${segments.slice(0, -1).join("/")}` : null;

  const [crumbRange] = elements(region, /<nav\b[^>]*aria-label="Breadcrumb"[^>]*>/);
  const crumbs = crumbRange ? region.slice(...crumbRange) : "";
  const list = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => [JSON.parse(json)].flat()).find((b) => b["@type"] === "BreadcrumbList")?.itemListElement ?? [];
  const shown = text(crumbs).split("›").map((c) => c.trim());
  if (!crumbs) problems.push("no visible breadcrumb");
  else {
    if (shown.join("|") !== list.map((i) => i.name).join("|")) problems.push(`breadcrumb shows "${shown.join(" › ")}", JSON-LD has "${list.map((i) => i.name).join(" › ")}"`);
    const targets = [...links(crumbs).map(([to]) => to), route];
    if (targets.join("|") !== list.map((i) => new URL(i.item).pathname.replace(/(.)\/$/, "$1")).join("|")) problems.push("breadcrumb links differ from JSON-LD");
  }
  if (list.length !== segments.length + 1) problems.push(`${list.length} breadcrumb steps for ${segments.length} URL segments`);

  const copy = bodyHtml(html);
  const [first] = elements(copy, /<p\b[^>]*>/);
  if (parent && !(first && links(copy.slice(...first)).some(([to]) => to === parent))) problems.push(`first paragraph does not link to ${parent}`);
  if (parent && !(graph.inbound.get(route) ?? []).includes(parent)) problems.push(`${parent} does not link to this page`);

  const inbound = (graph.inbound.get(route) ?? []).length;
  if (inbound < GATE.inbound) problems.push(`${inbound} inbound links from body copy`);
  const depth = graph.depth.get(route) ?? Infinity;
  if (depth > GATE.depth) problems.push(`${depth} clicks from home`);

  const byAnchor = new Map();
  for (const [to, anchor] of links(region)) {
    if (!graph.published.has(to) && !UTILITY.has(to)) problems.push(`links to ${to}, which is not published`);
    const key = normal(anchor);
    if (byAnchor.has(key) && byAnchor.get(key) !== to) problems.push(`"${anchor}" links to both ${byAnchor.get(key)} and ${to}`);
    byAnchor.set(key, to);
  }
  for (const [a, b] of elements(region, /<nav\b[^>]*class="[^"]*related-links[^"]*"[^>]*>/)) {
    const n = links(region.slice(a, b)).length;
    if (n > GATE.related) problems.push(`${n} links in one related block`);
  }
  return { inbound, depth, crumbs: crumbs ? shown.join(" › ") : "", problems };
}

// ─── On-page audit ─────────────────────────────────────────────

const run = promisify(execFile);
const AUDIT = process.env.ONPAGE_AUDIT ?? path.join(os.homedir(), ".claude/skills/onpage-audit/scripts/onpage_audit.py");
async function audit(route, file, keyword) {
  const out = `${file}.json`;
  // The script exits 1 below 60 points; the score is in the JSON either way.
  await run(process.env.PYTHON ?? "python3", [AUDIT, file, "-k", keyword, "--url", `${ORIGIN}${route}`, "--json", out, "--quiet-ngrams"]).catch((error) => { if (error.code !== 1) throw error; });
  const { readFile } = await import("node:fs/promises");
  const report = JSON.parse(await readFile(out, "utf8"));
  const lost = report.checks.filter((c) => c.state !== "green" && c.state !== "na").map((c) => `${c.id}: ${c.detail}`);
  return { score: report.score, lost };
}

/** The phrase each page is written for, from its content file. */
async function keywordFor(route) {
  const [, section, a, b] = route.split("/");
  const load = (file, pick = (m) => Object.values(m).find((v) => v?.keyword)) => import(file).then((m) => pick(m).keyword).catch(() => null);
  if (section === "migration") {
    if (b) return load(`../data/migration-content/${a}/${b}.ts`);
    if (a === "orioles") return load("../data/migration-content/oriole-hub.ts");
    return load("../data/migration-content/hubs.ts", (m) => (a ? m.hummingbirdHub : m.migrationHub));
  }
  if (section === "birdhouses") return load(a ? `../data/articles/birdhouses/${a}.ts` : "../data/articles/birdhouse-hub.ts");
  if (section === "bird-food" && a) return load(b ? `../data/articles/bird-foods/${a}-${b}.ts` : `../data/articles/foods/${a}.ts`);
  return null;
}

// ─── Command line ──────────────────────────────────────────────

async function cli() {
  const args = process.argv.slice(2);
  const option = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args.splice(i, 2)[1] : null; };
  const prefix = option("prefix"), jsonPath = option("json"), htmlDir = option("html"), keyword = option("keyword");
  const published = await sitemapRoutes();
  const batch = [...new Set([...args, ...(prefix?.split(",") ?? []).flatMap((p) => published.filter((r) => r === p || r.startsWith(p.endsWith("/") ? p : `${p}/`)))])];
  if (!batch.length) { console.error("usage: quality-gate.mjs <path…> | --prefix /path [--json file] [--html dir] [--keyword phrase]"); process.exit(2); }

  const dir = htmlDir ? path.resolve(htmlDir) : await mkdtemp(path.join(os.tmpdir(), "quality-gate-"));
  await mkdir(dir, { recursive: true });
  const prints = new Map();
  const pages = new Map();
  const site = new Map();
  for (const route of new Set([...batch, ...published])) {
    const { status, body } = await render(route);
    if (batch.includes(route)) pages.set(route, { status, body });
    if (status !== 200) continue;
    prints.set(route, fingerprint(body));
    if (published.includes(route)) site.set(route, body);
  }
  const graph = linkGraph(site);

  const results = [];
  for (const route of batch) {
    const { status, body } = pages.get(route);
    if (status !== 200) { results.push({ route, problems: [`HTTP ${status}`] }); continue; }
    const page = checkPage(route, body), place = checkLinks(route, body, graph);
    const result = { route, ...page, ...place, problems: [...page.problems, ...place.problems] };
    for (const kind of ["raw", "masked"]) {
      let worst = { value: 0, with: "" };
      for (const [other, print] of prints) if (other !== route) { const value = overlap(prints.get(route)[kind], print[kind]); if (value > worst.value) worst = { value, with: other }; }
      result[kind] = worst;
      if (worst.value > GATE.overlap) result.problems.push(`${kind} overlap ${(worst.value * 100).toFixed(1)}% with ${worst.with}`);
    }
    const file = path.join(dir, `${route.slice(1).replaceAll("/", "_") || "home"}.html`);
    await writeFile(file, body);
    const { score, lost } = await audit(route, file, keyword ?? (await keywordFor(route)) ?? text(body.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? route));
    Object.assign(result, { audit: score, auditLost: lost });
    if (score < GATE.audit) result.problems.push(`audit ${score}`);
    results.push(result);
  }

  const percent = (x) => `${((x?.value ?? 0) * 100).toFixed(1)}%`;
  console.log(`${"page".padEnd(40)} audit words imgs refs   raw  masked crumbs inbound clicks  result`);
  for (const r of results) {
    console.log(`${r.route.padEnd(40)} ${String(r.audit ?? "–").padStart(5)} ${String(r.words ?? "–").padStart(5)} ${String(r.images ?? "–").padStart(4)} ${String(r.references ?? "–").padStart(4)} ${percent(r.raw).padStart(6)} ${percent(r.masked).padStart(7)} ${String(r.crumbs ? r.crumbs.split("›").length : "–").padStart(6)} ${String(r.inbound ?? "–").padStart(7)} ${String(r.depth ?? "–").padStart(6)}  ${r.problems.length ? "FAIL" : "pass"}`);
    for (const p of r.problems) console.log(`    ✗ ${p}`);
  }
  console.log(`compared with ${prints.size - 1} other pages; HTML in ${dir}`);
  if (jsonPath) await writeFile(jsonPath, JSON.stringify(results, null, 1) + "\n");
  const failed = results.filter((r) => r.problems.length).length;
  console.log(failed ? `${failed} of ${results.length} pages fail the gate` : `all ${results.length} pages pass`);
  process.exit(failed ? 1 : 0);
}

if (import.meta.url === new URL(`file://${path.resolve(process.argv[1] ?? "").split("/").map(encodeURIComponent).join("/")}`).href) await cli();
