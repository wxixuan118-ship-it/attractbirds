import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { checkLinks, checkPage, fingerprint, linkGraph, overlap, render, sitemapRoutes } from "../scripts/quality-gate.mjs";

const HUB = "/migration";
const GROUP = "/migration/hummingbirds";
const routes = await sitemapRoutes();
const published = routes.filter((r) => r === HUB || r.startsWith(`${HUB}/`));
const GROUPS = ["hummingbirds", "orioles"];
const statePages = published.filter((r) => r.split("/").length === 4);
const split = (route) => route.split("/").slice(2);
const pages = new Map(await Promise.all(published.map(async (r) => [r, await render(r)])));
const site = new Map();
for (const route of routes) site.set(route, (pages.get(route) ?? (await render(route))).body);

const timing = { hummingbirds: {}, orioles: {} };
for (const group of GROUPS) for (const file of await readdir(new URL(`../data/migration/${group}/`, import.meta.url))) {
  timing[group][file.replace(".json", "")] = JSON.parse(await readFile(new URL(`../data/migration/${group}/${file}`, import.meta.url), "utf8"));
}
const mainDates = (group, state) => { const data = timing[group][state]; return data.species.find((s) => s.slug === data.mainSpecies)?.dates; };

test("every published migration page passes the single-page quality gates", () => {
  for (const group of GROUPS) assert.ok(statePages.some((r) => r.startsWith(`${HUB}/${group}/`)), group);
  for (const [route, { status, body }] of pages) {
    assert.equal(status, 200, route);
    // Words, images with alt/size/credit, JSON-LD that matches the page, canonical in <head>, references.
    assert.deepEqual(checkPage(route, body).problems, [], route);
  }
});

test("every migration page has its place in the site", () => {
  const graph = linkGraph(site);
  for (const [route, { body }] of pages) assert.deepEqual(checkLinks(route, body, graph).problems, [], route);
  assert.equal(checkLinks(`${GROUP}/ohio`, pages.get(`${GROUP}/ohio`).body, graph).crumbs, "Home › Migration Dates › Hummingbirds › Ohio");
  // The sub-pillar table and the pillar list both reach every published state.
  for (const route of statePages) for (const from of [HUB, route.slice(0, route.lastIndexOf("/"))]) assert.ok(graph.inbound.get(route).includes(from), `${from} → ${route}`);
  // The check has teeth: the same page fails without its neighbours' links or its first-paragraph link.
  const alone = linkGraph(new Map([["/", site.get("/")], [`${GROUP}/ohio`, site.get(`${GROUP}/ohio`)]]));
  assert.ok(checkLinks(`${GROUP}/ohio`, pages.get(`${GROUP}/ohio`).body.replace(/<p class="lede">/, '<p class="lede">Intro.</p><p>'), alone).problems.length >= 3);
});

test("migration pages share at most 5% of their copy with any published page", () => {
  const prints = new Map();
  for (const [route, body] of site) prints.set(route, fingerprint(body));
  for (const route of published) {
    for (const [other, print] of prints) {
      if (other === route) continue;
      for (const kind of ["raw", "masked"]) assert.ok(overlap(prints.get(route)[kind], print[kind]) <= 0.05, `${kind}: ${route} and ${other}`);
    }
  }
  // The measure has teeth: a page that only swaps the state, the bird and the numbers is caught by the masked pass.
  const ohio = pages.get(`${GROUP}/ohio`).body;
  const clone = ohio.replaceAll("Ohio", "Indiana").replaceAll("Ruby-throated Hummingbird", "Baltimore Oriole").replace(/(>[^<]*)/g, (text) => text.replace(/\d+/g, (n) => String(Number(n) + 3)));
  assert.ok(overlap(fingerprint(ohio).masked, fingerprint(clone).masked) > 0.8);
});

test("titles, robots and share images are set per state and promise no forecast year", () => {
  const titles = new Set();
  for (const route of statePages) {
    const { body } = pages.get(route);
    const head = body.slice(0, body.indexOf("</head>"));
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, `${route} has its <title> in <head>`);
    assert.doesNotMatch(title, /20\d\d/, route);
    titles.add(title);
    assert.match(head, /property="og:image" content="[^"]*\/images\/inat\//, route);
    assert.doesNotMatch(body.slice(body.indexOf("<main")), /[{][a-z@0-9][^"}]*\.(?:arrive|gone|first|peak)[}]/, `${route} has no unfilled date token`);
  }
  assert.equal(titles.size, statePages.length);
});

test("photos on migration pages carry a licence that allows commercial use", async () => {
  const images = JSON.parse(await readFile(new URL("../data/inat-images.json", import.meta.url), "utf8"));
  for (const [key, image] of Object.entries(images)) {
    assert.match(image.license, /^(CC0|CC BY 4\.0|CC BY-SA 4\.0)$/, key);
    for (const field of ["credit", "creditUrl", "licenseUrl", "observationUrl", "retrievedAt", "sha256"]) assert.ok(image[field], `${key}.${field}`);
  }
  const credits = await render("/image-credits");
  assert.equal(credits.status, 200);
  for (const image of Object.values(images)) assert.ok(credits.body.includes(image.creditUrl), image.creditUrl);
  assert.match(credits.body, /name="robots" content="noindex, follow"/);
  assert.ok(!routes.includes("/image-credits"));
});

test("states outside the publish list are not generated, linked or listed, but keep a table row", async () => {
  for (const group of GROUPS) for (const state of Object.keys(timing[group])) {
    const parent = pages.get(`${HUB}/${group}`).body;
    const table = parent.slice(parent.indexOf("<table"), parent.indexOf("</table>"));
    const route = `${HUB}/${group}/${state}`;
    assert.ok(table.includes(timing[group][state].stateName), `${state} has a row`);
    if (statePages.includes(route)) { assert.ok(table.includes(`href="${route}"`), route); continue; }
    assert.equal((await render(route)).status, 404, route);
    for (const { body } of pages.values()) assert.ok(!body.includes(`href="${route}"`), route);
  }
  for (const route of ["/migration/owls", "/migration/hummingbirds/narnia", "/migration/hummingbirds/ohio/columbus"]) assert.equal((await render(route)).status, 404, route);
});

test("published states meet the data gates", () => {
  for (const route of statePages) {
    const [group, state] = split(route);
    const data = timing[group][state];
    const main = data.species.find((s) => s.slug === data.mainSpecies);
    assert.equal(main.status, "migratory", route);
    assert.ok(main.total >= 300 && Math.min(...main.recordsPerYear) >= 30, route);
    assert.ok(main.winterRatio < 0.1, route);
    assert.equal(data.source.license, "CC BY 4.0");
    assert.equal(data.years, "2021,2025");
  }
  // Wintering birds make an arrival date meaningless here.
  for (const state of ["florida", "louisiana", "california"]) assert.equal(timing.hummingbirds[state].mainSpecies, null, state);
});

test("arrival dates progress from south to north", () => {
  const arrivals = (states) => states.map((s) => mainDates("hummingbirds", s).typicalArrival.median);
  for (const line of [["mississippi", "tennessee", "kentucky", "ohio", "michigan"], ["alabama", "georgia", "north-carolina", "virginia", "new-york", "vermont"], ["arkansas", "missouri", "iowa", "minnesota"]]) {
    const dates = arrivals(line);
    assert.deepEqual(dates, [...dates].sort(), line.join(" → "));
  }
  const ohio = mainDates("hummingbirds", "ohio").typicalArrival.median;
  assert.ok(ohio >= "04-20" && ohio <= "05-10", `Ohio arrives ${ohio}`);
  const orioles = ["missouri", "ohio", "minnesota"].map((s) => mainDates("orioles", s).typicalArrival.median);
  assert.deepEqual(orioles, [...orioles].sort());
});

test("migration pages are linked from the home page, footer, state guides and bird profiles", async () => {
  assert.match((await render("/")).body, /href="\/migration"[^>]*class="home-link"/);
  assert.equal([...(await render("/birds")).body.matchAll(/<a\b[^>]*href="\/migration"[^>]*>Migration dates</g)].length, 3, "desktop menu, mobile menu and footer");
  assert.match((await render("/birds-by-location/texas")).body, /href="\/migration\/hummingbirds\/texas"/);
  assert.match((await render("/birds/ruby-throated-hummingbird")).body, /href="\/migration\/hummingbirds\/ohio"/);
  assert.match((await render("/birds/baltimore-oriole")).body, /href="\/migration\/orioles\/ohio"/);
  // Links in the copy must lead somewhere: the worker deletes anchors to retired pages, text included.
  const targets = new Set([...pages.values()].flatMap(({ body }) => [...body.slice(body.indexOf("<main")).matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map((m) => m[1])));
  for (const target of targets) assert.equal((await render(target)).status, 200, target);
});
