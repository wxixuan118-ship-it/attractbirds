import assert from "node:assert/strict";
import test from "node:test";
import { register } from "tsx/esm/api";
import { checkLinks, checkPage, fingerprint, linkGraph, overlap, render, sitemapRoutes } from "../scripts/quality-gate.mjs";

register();
const { NEST_BOXES, NEST_BOX_BY_SLUG, buildPlan, inches } = await import("../data/nest-boxes.ts");
const { birdFoodArticles, birdhouseArticles, foodArticles } = await import("../data/articles/index.ts");

const routes = await sitemapRoutes();
const family = (pattern) => routes.filter((r) => pattern.test(r));
const houses = family(/^\/birdhouses\/[^/]+$/), foods = family(/^\/bird-food\/[^/]+$/), pairs = family(/^\/bird-food\/[^/]+\/[^/]+$/);
const published = ["/birdhouses", ...houses, ...foods, ...pairs];
const site = new Map();
for (const route of routes) site.set(route, (await render(route)).body);
const articleOf = (route) => { const [, section, a, b] = route.split("/"); return section === "birdhouses" ? birdhouseArticles[a] : b ? birdFoodArticles[`${a}/${b}`] : foodArticles[a]; };

test("every published birdhouse and food page passes the single-page and link gates", () => {
  for (const list of [houses, foods, pairs]) assert.ok(list.length >= 1);
  const graph = linkGraph(site);
  for (const route of published) {
    assert.deepEqual(checkPage(route, site.get(route)).problems, [], route);
    assert.deepEqual(checkLinks(route, site.get(route), graph).problems, [], route);
  }
});

test("birdhouse and food pages share at most 5% of their copy with any published page", () => {
  const prints = new Map([...site].map(([route, body]) => [route, fingerprint(body)]));
  for (const route of published) for (const [other, print] of prints) {
    if (other !== route) for (const kind of ["raw", "masked"]) assert.ok(overlap(prints.get(route)[kind], print[kind]) <= 0.05, `${kind}: ${route} and ${other}`);
  }
});

test("pages that are not published return 404 and are never linked", async () => {
  const unwritten = ["/birdhouses/western-bluebird", "/birdhouses/ostrich", "/bird-food/plutonium", "/bird-food/chocolate/american-robin", "/bird-food/oats/ostrich", "/bird-food/oats/mourning-dove/extra"];
  for (const route of unwritten) {
    assert.equal((await render(route)).status, 404, route);
    for (const [from, body] of site) assert.ok(!body.includes(`href="${route}"`), `${from} → ${route}`);
  }
});

test("box dimensions fit the federal table and each other", () => {
  for (const box of NEST_BOXES) {
    const plan = buildPlan(box);
    assert.ok(box.entrance < Math.min(...box.floor), box.slug);
    assert.ok(plan.hole + box.entrance / 2 < plan.height, `${box.slug}: the hole stays below the roof`);
    assert.ok(plan.hole - box.entrance / 2 >= plan.floorTop, `${box.slug}: the hole stays above the floor`);
    assert.ok(plan.height >= box.boxHeight[0] && plan.height <= box.boxHeight[1], `${box.slug}: height`);
    if (box.slug === "barn-owl") assert.ok(plan.hole - box.entrance / 2 - plan.floorTop >= 6, "barn owl chicks need a wall below the hole");
    else assert.ok(plan.hole - plan.floorTop >= box.entranceHeight[0] && plan.hole - plan.floorTop <= box.entranceHeight[1], `${box.slug}: hole height`);
  }
  for (const route of houses) {
    const box = NEST_BOX_BY_SLUG[route.split("/").pop()];
    assert.ok(site.get(route).includes(`${inches(box.entrance)} in`), route);
  }
});

test("every food verdict names its evidence and its sources", () => {
  for (const route of [...foods, ...pairs]) {
    const { verdict, sources } = articleOf(route);
    assert.ok(verdict.sourceIds.length >= 1, route);
    for (const id of verdict.sourceIds) assert.ok(sources.some((s) => s.id === id), `${route}: source ${id}`);
    assert.ok(site.get(route).includes(verdict.evidence), route);
    // Null until the owner has checked the verdict; a date afterwards. Never anything else.
    assert.ok(verdict.reviewedAt === null || /^\d{4}-\d\d-\d\d$/.test(verdict.reviewedAt), route);
  }
  assert.equal(foodArticles.chocolate?.verdict.answer, "No, harmful");
  assert.equal(foodArticles.avocado?.verdict.answer, "No, harmful");
});

test("titles are unique, in <head>, and photos are licensed and listed", async () => {
  const titles = new Set(), credits = (await render("/image-credits")).body;
  for (const route of published) {
    const body = site.get(route), head = body.slice(0, body.indexOf("</head>"));
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, route);
    titles.add(title);
    const image = articleOf(route)?.image;
    if (image) { assert.match(image.license, /^(CC0|CC BY(-SA)? \d\.\d.*|Public domain)$/i, route); assert.ok(credits.includes(image.src.split("/").pop()) || credits.includes(image.creditUrl.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")), `${route}: photo is on the credits page`); }
    assert.ok(!body.includes("PLACEHOLDER") && !body.includes("TODO"), route);
  }
  assert.equal(titles.size, published.length);
});
