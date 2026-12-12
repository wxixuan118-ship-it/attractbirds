#!/usr/bin/env node
/**
 * Openly licensed iNaturalist photos taken in a given state, for pages where a
 * local photo says more than a stock one.
 *
 *   node scripts/fetch-inat-images.mjs --candidates ohio-hummingbird   # list choices, download previews
 *   node scripts/fetch-inat-images.mjs                                 # fetch every pick not yet on disk
 *
 * Only cc0 / cc-by / cc-by-sa photos (iNaturalist's default CC BY-NC is not
 * allowed on a commercial site) on research-grade observations. A person looks
 * at the candidates and writes the chosen observation and photo id into PICKS;
 * the script never chooses by itself.
 *
 * Output: public/images/inat/<key>.webp and data/inat-images.json, the same
 * shape as data/topic-images.json plus provider, observationUrl, retrievedAt
 * and sha256.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const API = "https://api.inaturalist.org/v1";
const UA = "bird-photo-import/1.0";
const LICENSES = {
  cc0: { license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  "cc-by": { license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
  "cc-by-sa": { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
};
const MIN_WIDTH = 1280;

/** key → what to look for, and (once a person has chosen) which photo. */
const PICKS = {
  "texas-hummingbird": { taxon: "Archilochus colubris", place: "Texas", observation: 245863971, photo: 438810006 },
  "georgia-hummingbird": { taxon: "Archilochus colubris", place: "Georgia", observation: 310307652, photo: 560030610 },
  "tennessee-hummingbird": { taxon: "Archilochus colubris", place: "Tennessee", observation: 212447247, photo: 375432044 },
  "missouri-hummingbird": { taxon: "Archilochus colubris", place: "Missouri", observation: 44809410, photo: 71033627 },
  "ohio-hummingbird": { taxon: "Archilochus colubris", place: "Ohio", observation: 374156847, photo: 683852804 },
  "michigan-hummingbird": { taxon: "Archilochus colubris", place: "Michigan", observation: 135185221, photo: 230533038 },
  "new-york-hummingbird": { taxon: "Archilochus colubris", place: "New York", observation: 135441260, photo: 231000388 },
  "colorado-hummingbird": { taxon: "Selasphorus platycercus", place: "Colorado", observation: 64045775, photo: 102896363 },
  "arizona-hummingbird": { taxon: "Archilochus alexandri", place: "Arizona", observation: 241978666, photo: 431330958 },
  "washington-hummingbird": { taxon: "Selasphorus rufus", place: "Washington", observation: 125663871, photo: 213125842 },
  "pennsylvania-hummingbird": { taxon: "Archilochus colubris", place: "Pennsylvania", observation: 36862395, photo: 58340674 },
  "north-carolina-hummingbird": { taxon: "Archilochus colubris", place: "North Carolina", observation: 90700215, photo: 149922523 },
  "virginia-hummingbird": { taxon: "Archilochus colubris", place: "Virginia", observation: 394005311, photo: 722259802 },
  "south-carolina-hummingbird": { taxon: "Archilochus colubris", place: "South Carolina", observation: 366898046, photo: 669978626 },
  "alabama-hummingbird": { taxon: "Archilochus colubris", place: "Alabama", observation: 403736981, photo: 741329813 },
  "kentucky-hummingbird": { taxon: "Archilochus colubris", place: "Kentucky", observation: 304733685, photo: 549383496 },
  "illinois-hummingbird": { taxon: "Archilochus colubris", place: "Illinois", observation: 285595759, photo: 513351837 },
  "wisconsin-hummingbird": { taxon: "Archilochus colubris", place: "Wisconsin", observation: 279451450, photo: 501819548 },
  "minnesota-hummingbird": { taxon: "Archilochus colubris", place: "Minnesota", observation: 402638509, photo: 739177791 },
  "oregon-hummingbird": { taxon: "Selasphorus rufus", place: "Oregon", observation: 151640593, photo: 261667213 },
  "california-oriole": { taxon: "Icterus cucullatus", place: "California", observation: 219881706, photo: 389234740 },
  "arizona-oriole": { taxon: "Icterus cucullatus", place: "Arizona", observation: 335227778, photo: 608947623 },
  "texas-oriole": { taxon: "Icterus spurius", place: "Texas", observation: 348198887, photo: 634997540 },
  "georgia-oriole": { taxon: "Icterus spurius", place: "Georgia", observation: 196723100, photo: 346294962 },
  "tennessee-oriole": { taxon: "Icterus spurius", place: "Tennessee", observation: 122252720, photo: 206967394 },
  "north-carolina-oriole": { taxon: "Icterus spurius", place: "North Carolina", observation: 25020281, photo: 38713052 },
  "virginia-oriole": { taxon: "Icterus spurius", place: "Virginia", observation: 213532025, photo: 377373961 },
  "colorado-oriole": { taxon: "Icterus bullockii", place: "Colorado", observation: 374399047, photo: 684322804 },
  "washington-oriole": { taxon: "Icterus bullockii", place: "Washington", observation: 363492125, photo: 663520900 },
  "missouri-oriole": { taxon: "Icterus galbula", place: "Missouri", observation: 368219999, photo: 672517545 },
  "indiana-oriole": { taxon: "Icterus galbula", place: "Indiana", observation: 45424589, photo: 72026462 },
  "ohio-oriole": { taxon: "Icterus galbula", place: "Ohio", observation: 193252012, photo: 339455790 },
  "pennsylvania-oriole": { taxon: "Icterus galbula", place: "Pennsylvania", observation: 360278800, photo: 658151181 },
  "new-york-oriole": { taxon: "Icterus galbula", place: "New York", observation: 78943025, photo: 129234573 },
  "massachusetts-oriole": { taxon: "Icterus galbula", place: "Massachusetts", observation: 45778973, photo: 72604700 },
  "michigan-oriole": { taxon: "Icterus galbula", place: "Michigan", observation: 77703137, photo: 127100715 },
  "illinois-oriole": { taxon: "Icterus galbula", place: "Illinois", observation: 352036176, photo: 642397637 },
  "wisconsin-oriole": { taxon: "Icterus galbula", place: "Wisconsin", observation: 220596961, photo: 390582242 },
  "minnesota-oriole": { taxon: "Icterus galbula", place: "Minnesota", observation: 25870064, photo: 40120007 },
  "iowa-oriole": { taxon: "Icterus galbula", place: "Iowa", observation: 24635780, photo: 38092765 },
  "box-eastern-bluebird": { taxon: "Sialia sialis", observation: 44011233, photo: 69785844 },
  "box-mountain-bluebird": { taxon: "Sialia currucoides", observation: 119368716, photo: 201776048 },
  "box-house-wren": { taxon: "Troglodytes aedon", observation: 77099854, photo: 126078030 },
  "box-white-breasted-nuthatch": { taxon: "Sitta carolinensis", observation: 122408554, photo: 207241898 },
  "box-tree-swallow": { taxon: "Tachycineta bicolor", observation: 238636022, photo: 424877307 },
  "box-violet-green-swallow": { taxon: "Tachycineta thalassina", observation: 226573987, photo: 401843923 },
  "box-purple-martin": { taxon: "Progne subis", observation: 84640362, photo: 139130336 },
  "box-great-crested-flycatcher": { taxon: "Myiarchus crinitus", observation: 119890937, photo: 202717991 },
  "box-ash-throated-flycatcher": { taxon: "Myiarchus cinerascens", observation: 212098449, photo: 374838873 },
  "box-prothonotary-warbler": { taxon: "Protonotaria citrea", observation: 193252009, photo: 339455750 },
  "box-eastern-screech-owl": { taxon: "Megascops asio", observation: 240449100, photo: 428385443 },
  "box-barn-owl": { taxon: "Tyto alba", observation: 98065249, photo: 163185333 },
  "box-american-kestrel": { taxon: "Falco sparverius", observation: 256643321, photo: 460199726 },
  "box-wood-duck": { taxon: "Aix sponsa", observation: 110045418, photo: 185575703 },
  "box-bewicks-wren": { taxon: "Thryomanes bewickii", observation: 151961786, photo: 262276472 },
  "box-carolina-wren": { taxon: "Thryothorus ludovicianus", observation: 253454917, photo: 453822471 },
  "box-black-capped-chickadee": { taxon: "Poecile atricapillus", observation: 193337554, photo: 339619545 },
  "box-tufted-titmouse": { taxon: "Baeolophus bicolor", observation: 8910462, photo: 11998344 },
  "box-downy-woodpecker": { taxon: "Dryobates pubescens", observation: 255750774, photo: 458395355 },
  "box-northern-flicker": { taxon: "Colaptes auratus", observation: 383939455, photo: 702759559 },
  "broad-tailed-male": { taxon: "Selasphorus platycercus", place: "Colorado", observation: 51025968, photo: 81049734 },
};

const args = process.argv.slice(2);
const metaPath = path.resolve("data/inat-images.json");
const outDir = path.resolve("public/images/inat");

async function api(pathname, params) {
  const url = new URL(`${API}${pathname}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } }).catch(() => null);
    if (res?.ok) return res.json();
    if (res && res.status < 500 && res.status !== 429) throw new Error(`iNaturalist ${pathname}: ${res.status}`);
    await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
  }
  throw new Error(`iNaturalist ${pathname}: retries exhausted`);
}

async function download(url, file) {
  let last = "";
  for (let attempt = 0; attempt < 6; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 1500 * attempt));
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(90000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // The connection can also drop halfway through the body, so reading it is part of the attempt.
      const bytes = Buffer.from(await res.arrayBuffer());
      await writeFile(file, bytes);
      return bytes;
    } catch (error) { last = String(error.message ?? error); }
  }
  throw new Error(`${url}: ${last}`);
}

const sized = (photo, size) => photo.url.replace(/\/square\./, `/${size}.`);

async function listCandidates(key) {
  const pick = PICKS[key];
  if (!pick) throw new Error(`unknown key ${key}`);
  let place = { id: 1 }; // United States
  if (pick.place) {
    const places = await api("/places/autocomplete", { q: pick.place, per_page: 20 });
    place = places.results.find((p) => p.admin_level === 10 && p.name === pick.place && /US/.test(p.display_name));
    if (!place) throw new Error(`no US state place for ${pick.place}`);
  }
  const found = await api("/observations", { taxon_name: pick.taxon, place_id: place.id, photo_license: "cc0,cc-by,cc-by-sa", quality_grade: "research", order_by: "votes", per_page: 60 });
  const dir = await mkdtemp(path.join(os.tmpdir(), `inat-${key}-`));
  let n = 0;
  for (const obs of found.results) {
    for (const photo of obs.photos) {
      if (!LICENSES[photo.license_code] || n >= 12) continue;
      const { width, height } = photo.original_dimensions ?? {};
      if (!width || width < MIN_WIDTH || width < height) continue;
      n++;
      const file = path.join(dir, `${String(n).padStart(2, "0")}.jpg`);
      await download(sized(photo, "small"), file);
      console.log(`${n}. obs ${obs.id} photo ${photo.id} ${width}x${height} ${photo.license_code} ${obs.observed_on} ${obs.user.name || obs.user.login} | ${obs.place_guess}`);
      break;
    }
  }
  console.log(`${n} previews in ${dir}`);
}

async function fetchPick(key, pick) {
  const { results: [obs] } = await api(`/observations/${pick.observation}`, {});
  const photo = obs.photos.find((p) => p.id === pick.photo);
  if (!photo) throw new Error(`${key}: photo ${pick.photo} is not on observation ${pick.observation}`);
  const license = LICENSES[photo.license_code];
  if (!license) throw new Error(`${key}: license ${photo.license_code} is not allowed`);
  if (obs.quality_grade !== "research") throw new Error(`${key}: observation is ${obs.quality_grade}, not research grade`);
  const tmp = path.join(await mkdtemp(path.join(os.tmpdir(), "inat-")), "photo.jpg");
  await download(sized(photo, "original"), tmp);
  const webp = path.join(outDir, `${key}.webp`);
  const { width, height } = photo.original_dimensions;
  // Optional crop "x,y,w,h" in original pixels; BY-SA derivatives keep the same licence.
  const [cx, cy, cw, ch] = pick.crop ?? [0, 0, width, height];
  const outWidth = Math.min(1280, cw);
  execFileSync("cwebp", ["-quiet", "-q", "80", "-metadata", "none", "-crop", String(cx), String(cy), String(cw), String(ch), "-resize", String(outWidth), "0", tmp, "-o", webp]);
  return {
    src: `/images/inat/${key}.webp`, width: outWidth, height: Math.round((outWidth * ch) / cw),
    credit: obs.user.name || obs.user.login, creditUrl: `https://www.inaturalist.org/photos/${photo.id}`, ...license,
    title: `${obs.taxon.preferred_common_name} (${obs.taxon.name}), ${pick.place ?? "United States"}, ${obs.observed_on}`, desc: pick.crop ? "Cropped" : "",
    provider: "iNaturalist", observationUrl: `https://www.inaturalist.org/observations/${obs.id}`,
    observedOn: obs.observed_on, retrievedAt: new Date().toISOString().slice(0, 10),
    sha256: createHash("sha256").update(await readFile(webp)).digest("hex"),
  };
}

if (args[0] === "--candidates") {
  for (const key of args.length > 1 ? args.slice(1) : Object.keys(PICKS)) { console.log(`== ${key}`); await listCandidates(key); }
} else {
  await mkdir(outDir, { recursive: true });
  let images = {};
  try { images = JSON.parse(await readFile(metaPath, "utf8")); } catch { /* first run */ }
  for (const [key, pick] of Object.entries(PICKS)) {
    if (!pick.photo || (images[key]?.sha256 && !args.includes(key))) continue;
    images[key] = await fetchPick(key, pick);
    await writeFile(metaPath, JSON.stringify(images, null, 1) + "\n");
    console.log(`${key}: ${images[key].title} | ${images[key].credit} | ${images[key].license}`);
  }
}
