import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
const { default: worker } = await import(workerUrl.href);
const source = await readFile(new URL("../lib/retired-paths.ts", import.meta.url), "utf8");
const retired = [...source.matchAll(/^ {2}"(\/[^"]+)",?$/gm)].map((match) => match[1]);

async function render(path) {
  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("all 121 retired URLs return real 404 responses", async () => {
  assert.equal(retired.length, 121);
  for (const path of retired) {
    const response = await render(path);
    assert.equal(response.status, 404, path);
  }
  // Retired in October 2026, brought back in December with the hummingbird migration pages.
  for (const path of ["/tools/hummingbird-nectar-calculator", "/feeders/hummingbird-feeder"]) assert.equal((await render(path)).status, 200, path);
  // The section home pages came back in December 2026 with the rebuilt navigation.
  for (const path of ["/plants", "/feeders", "/birds-by-location", "/seasonal-birds", "/tools"]) assert.equal((await render(path)).status, 200, path);
  assert.equal((await render("/birds")).status, 200);
  assert.equal((await render("/birds-by-location/california")).status, 200);
});

const ORIGIN = "https://attractbirds.app";

/**
 * Internal paths a page refers to, from its anchors, its RSC payload and its JSON-LD. The payload matters: the worker
 * removes retired anchors from the HTML only, so a link it has to remove comes back when React hydrates the page.
 */
function internalPaths(html) {
  const text = html.replaceAll('\\"', '"').replaceAll("\\/", "/");
  const hrefs = [
    ...[...text.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1]),
    ...[...text.matchAll(/"href":"([^"]+)"/g)].map((m) => m[1]),
    ...[...text.matchAll(/"(?:item|url|@id)":"(https:\/\/attractbirds\.app[^"]*)"/g)].map((m) => m[1]),
  ];
  return new Set(hrefs.map((href) => new URL(href, ORIGIN)).filter((url) => url.origin === ORIGIN && !/\.[a-z0-9]+$/i.test(url.pathname)).map((url) => url.pathname));
}

test("no published page refers to a retired or missing page, in HTML, RSC payload or JSON-LD", async () => {
  const sitemap = await (await render("/sitemap.xml")).text();
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.ok(pages.length > 250);
  for (const path of retired) assert.ok(!pages.includes(path), path);

  const problems = [];
  const status = new Map();
  for (const page of pages) {
    const response = await render(page);
    status.set(page, response.status);
    for (const target of internalPaths(await response.text())) {
      if (!status.has(target)) status.set(target, pages.includes(target) ? 200 : (await render(target)).status);
      if (status.get(target) !== 200) problems.push(`${page} → ${target} (${status.get(target)})`);
    }
  }
  assert.deepEqual([...status].filter(([path, code]) => pages.includes(path) && code !== 200), []);
  assert.deepEqual(problems, []);
});

test("every page carries the same navigation, rendered on the server", async () => {
  for (const path of ["/", "/plants", "/birds-by-location/california"]) {
    const html = await (await render(path)).text();
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    for (const href of ["/birds", "/birds-by-location", "/seasonal-birds", "/migration", "/bird-food", "/feeders", "/tools", "/plants", "/birdhouses", "/how-to-attract"]) {
      assert.ok(header.includes(`href="${href}"`), `${path}: ${href}`);
    }
  }
});

test("internal links do not use next/link, whose clicks fail in the vinext production build", async () => {
  const files = (await readdir(new URL("../app", import.meta.url), { recursive: true })).filter((file) => file.endsWith(".tsx"));
  for (const file of files) {
    const source = await readFile(new URL(`../app/${file.split("/").map(encodeURIComponent).join("/")}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /from "next\/link"/, file);
  }
});
