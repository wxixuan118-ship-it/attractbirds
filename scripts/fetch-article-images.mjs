#!/usr/bin/env node
/**
 * Wikimedia Commons photos for the bird-food pages.
 *
 *   node scripts/fetch-article-images.mjs --candidates food-oats   # list choices, download previews
 *   node scripts/fetch-article-images.mjs                          # fetch every pick not yet on disk
 *
 * Only public domain, CC0, CC BY and CC BY-SA files. A person looks at the
 * candidates and writes the chosen file name into PICKS.
 *
 * Output: public/images/food/<key>.webp and data/article-images.json.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const API = "https://commons.wikimedia.org/w/api.php";
const UA = "bird-photo-import/1.0";
const ALLOWED = /^(CC0|CC BY(-SA)? [1-4]\.\d( \w+)?|Public domain)$/i;

/** key → what to search for, and (once a person has chosen) which file. */
const PICKS = {
  "food-bread": { q: "sliced bread loaf", file: "File:Vegan no-knead whole wheat bread loaf, sliced, September 2010.jpg" },
  "food-oats": { q: "rolled oats", file: "File:Nahrungsmittel 2012-07-08-9502.jpg" },
  "food-rice": { q: "basmati rice", file: "File:Basmati Rice India, raw.jpg" },
  "food-popcorn": { q: "popcorn bowl", file: "File:Bowl of Popcorn (Unsplash).jpg" },
  "food-peanut-butter": { q: "peanut butter jar", file: "File:2020-03-24 20 57 22 An open jar of Skippy Creamy Peanut Butter in the Dulles section of Sterling, Loudoun County, Virginia.jpg" },
  "food-apples": { q: "sliced apple", file: "File:Sliced apple.jpg" },
  "food-grapes": { q: "grapes cluster vine", file: "File:Dark grape clusters with shrivelled berries near Algund - 2026-09-19 - DSC09994.jpg" },
  "food-bananas": { q: "bananas", file: "File:Bananas on black background 02.jpg" },
  "food-blueberries": { q: "blueberries fruit fresh", file: "File:Blueberry Picking (125267747).jpeg" },
  "food-strawberries": { q: "strawberries ripe", file: "File:Juicy, ripe strawberries are piled high in a shiny metal bowl on a wooden table.jpg" },
  "food-oranges": { q: "oranges sliced fruit", file: "File:Orange Sliced White Background.jpg" },
  "food-watermelon": { q: "watermelon slices", file: "File:Sliced Watermelon.jpg" },
  "food-raisins": { q: "raisins", file: "File:2023 Rodzynki (2).jpg" },
  "food-pumpkin-seeds": { q: "pumpkin seeds", file: "File:Pumpkin seed. img 012.jpg" },
  "food-eggshells": { q: "eggshells", file: "File:Eggshell 001.jpg" },
  "food-cheese": { q: "cheddar cheese", file: "File:Isle of Mull cheddar cheese.jpg" },
  "food-potatoes": { q: "potatoes cooked baked", file: "File:Baked potatoes cooked in an air fryer.jpg" },
  "food-cereal": { q: "breakfast cereal flakes bowl", file: "File:Fruit-and-fibre.jpg" },
  "food-chocolate": { q: "dark chocolate pieces", file: "File:Righteously Raw chocolate.jpg" },
  "food-avocado": { q: "avocado", file: "File:Avocado Hass - single and halved.jpg" },
  "ask-apples-american-robin": { q: "Turdus migratorius crabapple", file: "File:American robin eating crabapple fruits Toronto.jpg" },
  "ask-blueberries-american-robin": { q: "American robin eating berry", file: "File:American robin (52869997444).jpg" },
  "ask-grapes-american-robin": { q: "Turdus migratorius berries", file: "File:Turdus migratorius Thomas Barnes.jpg" },
  "ask-raisins-american-robin": { q: "American robin ground lawn", file: "File:American Robin (28380156288).jpg" },
  "ask-bread-american-robin": { q: "American robin worm", file: "File:American Robin with worm.jpg" },
  "ask-grapes-northern-cardinal": { q: "Cardinalis cardinalis eating fruit", file: "File:Northern cardinal (50911).jpg" },
  "ask-popcorn-northern-cardinal": { q: "northern cardinal snow", file: "File:Male Northern Cardinal (Cardinalis cardinalis) in snow.jpg" },
  "ask-pumpkin-seeds-northern-cardinal": { q: "northern cardinal eating seed feeder", file: "File:Female Northern Cardinal At Birdfeeder.jpg" },
  "ask-apples-northern-cardinal": { q: "northern cardinal female", file: "File:Female northern cardinal in Central Park (86755).jpg" },
  "ask-peanut-butter-blue-jay": { q: "blue jay peanut", file: "File:Blue Jay 4478 (5700267587).jpg" },
  "ask-eggshells-blue-jay": { q: "Cyanocitta cristata", file: "File:Bluejay (Cyanocitta cristata) (1547) - Relic38.jpg" },
  "ask-oranges-baltimore-oriole": { q: "Baltimore oriole orange feeder", file: "File:Icterus-galbula-002.jpg" },
  "ask-grapes-baltimore-oriole": { q: "Icterus galbula", file: "File:Baltimore oriole in GWC (51226).jpg" },
  "ask-raisins-eastern-bluebird": { q: "Sialia sialis berries", file: "File:Eastern Bluebird-27527.jpg" },
  "ask-blueberries-eastern-bluebird": { q: "eastern bluebird", file: "File:Sialia sialis (31522).jpg" },
  "ask-oats-mourning-dove": { q: "mourning dove ground feeding", file: "File:Mourning Dove Male Seedskadee NWR (16950935194).jpg" },
  "ask-rice-mourning-dove": { q: "Zenaida macroura", file: "File:Mourning dove perched (61179).jpg" },
  "ask-peanut-butter-black-capped-chickadee": { q: "black-capped chickadee feeder", file: "File:Black-capped Chickadee at Suet Feeder 5717 (6316027488).jpg" },
  "ask-peanut-butter-downy-woodpecker": { q: "downy woodpecker suet", file: "File:Downy woodpecker at a suet feeder (52703101944).jpg" },
  "ask-bananas-ruby-throated-hummingbird": { q: "ruby-throated hummingbird feeder flower", file: "File:93cs3812 (12837783764).jpg" },
};

const args = process.argv.slice(2);
const metaPath = path.resolve("data/article-images.json");
const outDir = path.resolve("public/images/food");
const plain = (html = "") => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();

async function get(url, read, attempts = 6) {
  let last = "";
  for (let attempt = 0; attempt < attempts; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 2500 * attempt));
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(90000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await read(res);
    } catch (error) { last = String(error.message ?? error); }
  }
  throw new Error(`${url}: ${last}`);
}

async function query(params) {
  const url = new URL(API);
  for (const [k, v] of Object.entries({ action: "query", format: "json", formatversion: 2, prop: "imageinfo", iiprop: "url|size|extmetadata|mime", iiurlwidth: params.width, ...params.search })) url.searchParams.set(k, String(v));
  const data = await get(url, (r) => r.json());
  return (data.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0)).filter((p) => p.imageinfo).map((p) => {
    const i = p.imageinfo[0], m = i.extmetadata ?? {};
    return { title: p.title, width: i.width, height: i.height, mime: i.mime, thumb: i.thumburl, page: i.descriptionurl, credit: plain(m.Artist?.value), license: plain(m.LicenseShortName?.value), licenseUrl: m.LicenseUrl?.value ?? "", desc: plain(m.ImageDescription?.value) };
  });
}

async function listCandidates(key) {
  const found = await query({ width: 320, search: { generator: "search", gsrnamespace: 6, gsrlimit: 50, gsrsearch: `${PICKS[key].q} filetype:bitmap` } });
  const dir = await mkdtemp(path.join(os.tmpdir(), `commons-${key}-`));
  let n = 0;
  for (const c of found) {
    if (n >= 12 || c.mime !== "image/jpeg" || c.width < 1280 || c.width < c.height || !ALLOWED.test(c.license) || !c.credit) continue;
    n++;
    await get(c.thumb, async (r) => writeFile(path.join(dir, `${String(n).padStart(2, "0")}.jpg`), Buffer.from(await r.arrayBuffer())));
    console.log(`${n}. ${c.title} ${c.width}x${c.height} ${c.license} | ${c.credit.slice(0, 50)} | ${c.desc.slice(0, 90)}`);
  }
  console.log(`${n} previews in ${dir}`);
}

async function fetchPick(key, pick) {
  const [c] = await query({ width: 1280, search: { titles: pick.file } });
  if (!c) throw new Error(`${key}: ${pick.file} not found`);
  if (!ALLOWED.test(c.license)) throw new Error(`${key}: licence "${c.license}" is not allowed`);
  const tmp = path.join(await mkdtemp(path.join(os.tmpdir(), "commons-")), "photo.jpg");
  await get(c.thumb, async (r) => writeFile(tmp, Buffer.from(await r.arrayBuffer())));
  const webp = path.join(outDir, `${key}.webp`);
  execFileSync("cwebp", ["-quiet", "-q", "80", "-metadata", "none", "-resize", "1280", "0", tmp, "-o", webp]);
  return {
    src: `/images/food/${key}.webp`, width: 1280, height: Math.round((1280 * c.height) / c.width),
    credit: pick.credit ?? c.credit, creditUrl: c.page, license: c.license, licenseUrl: c.licenseUrl || (/public domain/i.test(c.license) ? c.page : "https://creativecommons.org/licenses/"),
    title: c.title.replace(/^File:|\.\w+$/g, ""), provider: "Wikimedia Commons", retrievedAt: new Date().toISOString().slice(0, 10),
    sha256: createHash("sha256").update(await readFile(webp)).digest("hex"),
  };
}

if (args[0] === "--candidates") {
  for (const key of args.length > 1 ? args.slice(1) : Object.keys(PICKS)) { console.log(`== ${key}`); await listCandidates(key).catch((e) => console.log(`FAILED ${e.message}`)); }
} else {
  await mkdir(outDir, { recursive: true });
  let images = {};
  try { images = JSON.parse(await readFile(metaPath, "utf8")); } catch { /* first run */ }
  for (const [key, pick] of Object.entries(PICKS)) {
    if (!pick.file || (images[key]?.sha256 && !args.includes(key))) continue;
    images[key] = await fetchPick(key, pick);
    await writeFile(metaPath, JSON.stringify(images, null, 1) + "\n");
    console.log(`${key}: ${images[key].title} | ${images[key].credit} | ${images[key].license}`);
  }
}
