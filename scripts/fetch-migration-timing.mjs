#!/usr/bin/env node
/**
 * Work out when a bird group arrives in and leaves each U.S. state, from
 * day-of-year eBird record counts served by GBIF, and write
 * data/migration/<group>/<state>.json.
 *
 * Source: EOD – eBird Observation Dataset (Cornell Lab of Ornithology),
 * distributed by GBIF under CC BY 4.0. No API key required.
 *
 *   node scripts/fetch-migration-timing.mjs hummingbirds            # all 50 states
 *   node scripts/fetch-migration-timing.mjs hummingbirds ohio texas # some states
 *   node scripts/fetch-migration-timing.mjs orioles                 # another group
 *   node scripts/fetch-migration-timing.mjs hummingbirds --cache /tmp/gbif   # keep raw responses
 *
 * Method (PSEO_EXPANSION_PLAN.md section 2.3, with one correction, see ARRIVAL):
 *
 * 1. For each year, day by day: species records ÷ all bird records in the state
 *    = `share`. This removes the weekend and May birding-effort peaks. Shares are
 *    smoothed with a centred 7-day mean.
 * 2. WINTER FLOOR: mean share over December 1 – February 10. It is subtracted
 *    before any date is read, so a few wintering birds cannot look like migrants.
 * 3. ARRIVAL: daily share measures how many birds are present, not how many
 *    arrived that day. Accumulating it over the whole year, as the plan first
 *    proposed, counts the whole summer population and puts Ohio's "10%" date at
 *    the end of May. So arrival is read off the rise itself: the first day the
 *    smoothed share reaches 1% (first arrivals) or 10% (typical arrival) of the
 *    highest spring level and stays there for a week.
 * 4. PEAK: the maximum of the 7-day mean over the year.
 * 5. DEPARTURE: the day by which 90% (departure under way) and 99% (nearly gone)
 *    of the year's floor-corrected share has accumulated.
 * 6. Each date is computed per year, then reported as the median and range of the
 *    years. Dates use a 365-day calendar (29 February is folded into the 28th).
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const API = "https://api.gbif.org/v1";
const EOD_DATASET_KEY = "4fa7b334-ce0d-4e88-aaae-2e0c138d049e";
const UA = "bird-occurrence-import/1.0";
const YEARS = [2021, 2022, 2023, 2024, 2025];

/** Data gates (plan section 2.4). */
const GATES = {
  minRecordsTotal: 300,
  minRecordsPerYear: 30,
  /** A species below this share of the group's records in a state is a stray there, not "the state's" bird. */
  minShareOfGroup: 0.03,
  /** Winter level ÷ spring level at which wintering birds alone would trip the 10% arrival line. */
  yearRoundWinterRatio: 0.1,
  /** First-arrival (1%) dates are only reported when the winter level is below this. */
  firstArrivalMaxWinterRatio: 0.01,
};

const GROUPS = {
  hummingbirds: {
    taxon: { familyKey: "5289" }, // Trochilidae
    species: {
      5228514: { slug: "ruby-throated-hummingbird", commonName: "Ruby-throated Hummingbird", scientificName: "Archilochus colubris" },
      5228513: { slug: "black-chinned-hummingbird", commonName: "Black-chinned Hummingbird", scientificName: "Archilochus alexandri" },
      2476855: { slug: "rufous-hummingbird", commonName: "Rufous Hummingbird", scientificName: "Selasphorus rufus" },
      2476844: { slug: "broad-tailed-hummingbird", commonName: "Broad-tailed Hummingbird", scientificName: "Selasphorus platycercus" },
      7597244: { slug: "calliope-hummingbird", commonName: "Calliope Hummingbird", scientificName: "Selasphorus calliope" },
      2476674: { slug: "annas-hummingbird", commonName: "Anna's Hummingbird", scientificName: "Calypte anna" },
      2476852: { slug: "allens-hummingbird", commonName: "Allen's Hummingbird", scientificName: "Selasphorus sasin" },
      2476675: { slug: "costas-hummingbird", commonName: "Costa's Hummingbird", scientificName: "Calypte costae" },
      5228542: { slug: "broad-billed-hummingbird", commonName: "Broad-billed Hummingbird", scientificName: "Cynanthus latirostris" },
      2476108: { slug: "rivolis-hummingbird", commonName: "Rivoli's Hummingbird", scientificName: "Eugenes fulgens" },
      2476748: { slug: "blue-throated-mountain-gem", commonName: "Blue-throated Mountain-gem", scientificName: "Lampornis clemenciae" },
      2476483: { slug: "buff-bellied-hummingbird", commonName: "Buff-bellied Hummingbird", scientificName: "Amazilia yucatanensis" },
    },
    /**
     * Sub-state areas used on the state pages to show differences inside a state.
     * Computed exactly like the state itself, against that area's own baseline.
     */
    areas: {
      texas: { species: 5228514, parts: [{ key: "south", label: "South of 30°N (Houston, San Antonio, the coast)", lat: "25.5,30" }, { key: "north", label: "North of 32°N (Dallas–Fort Worth, Tyler)", lat: "32,36.6" }] },
      georgia: { species: 5228514, parts: [{ key: "south", label: "South of 32.5°N (Coastal Plain)", lat: "30.3,32.5" }, { key: "north", label: "North of 34°N (north Georgia)", lat: "34,35.1" }] },
      tennessee: { species: 5228514, parts: [{ key: "west", label: "West of 87.5°W (Memphis side)", lng: "-90.4,-87.5" }, { key: "east", label: "East of 84.5°W (Knoxville and the mountains)", lng: "-84.5,-81.6" }] },
      ohio: { species: 5228514, parts: [{ key: "south", label: "South of 39.5°N (Cincinnati, the Ohio River)", lat: "38.3,39.5" }, { key: "north", label: "North of 41°N (Cleveland, Toledo, Lake Erie)", lat: "41,42.4" }] },
      michigan: { species: 5228514, parts: [{ key: "south", label: "South of 43°N (Detroit, Ann Arbor, Kalamazoo)", lat: "41.6,43" }, { key: "upper", label: "North of 45.8°N (Upper Peninsula)", lat: "45.8,48.4" }] },
      "new-york": { species: 5228514, parts: [{ key: "south", label: "South of 41.3°N (Long Island, New York City, lower Hudson)", lat: "40.4,41.3" }, { key: "north", label: "North of 43.5°N (Adirondacks, St. Lawrence)", lat: "43.5,45.1" }] },
      colorado: { species: 2476844, parts: [{ key: "west", label: "West of 106.5°W (Western Slope)", lng: "-109.1,-106.5" }, { key: "east", label: "East of 105.5°W (Front Range and foothills)", lng: "-105.5,-102" }] },
      arizona: { species: 5228513, parts: [{ key: "south", label: "South of 32.6°N (Tucson and the southeast)", lat: "31.3,32.6" }, { key: "north", label: "North of 34.2°N (Prescott, Flagstaff, the Rim)", lat: "34.2,37.1" }] },
      washington: { species: 2476855, parts: [{ key: "west", label: "West of 122°W (Puget Sound and the coast)", lng: "-124.9,-122" }, { key: "east", label: "East of 121°W (east of the Cascades)", lng: "-121,-116.9" }] },
      "south-carolina": { species: 5228514, parts: [{ key: "coast", label: "South of 33.3°N (Charleston, the Lowcountry)", lat: "32,33.3" }, { key: "upstate", label: "North of 34.5°N (Greenville, the Upstate)", lat: "34.5,35.3" }] },
      virginia: { species: 5228514, parts: [{ key: "tidewater", label: "East of 77°W (Tidewater, Eastern Shore)", lng: "-77,-75.1" }, { key: "west", label: "West of 79.5°W (Blue Ridge and southwest)", lng: "-83.8,-79.5" }] },
      missouri: { species: 5228514, parts: [{ key: "south", label: "South of 37.5°N (Ozarks, Bootheel)", lat: "35.9,37.5" }, { key: "north", label: "North of 39°N (Kansas City, Columbia, north)", lat: "39,40.7" }] },
      pennsylvania: { species: 5228514, parts: [{ key: "southeast", label: "South of 40.5°N and east of 77°W (Philadelphia, Lancaster)", lat: "39.7,40.5", lng: "-77,-74.7" }, { key: "north", label: "North of 41.3°N (Erie, the northern tier, the Poconos)", lat: "41.3,42.4" }] },
      "north-carolina": { species: 5228514, parts: [{ key: "coast", label: "East of 78°W (Wilmington, the Outer Banks)", lng: "-78,-75.4" }, { key: "mountains", label: "West of 82°W (Asheville and the mountains)", lng: "-84.4,-82" }] },
      alabama: { species: 5228514, parts: [{ key: "south", label: "South of 31.5°N (Mobile, Dothan)", lat: "30.1,31.5" }, { key: "north", label: "North of 34°N (Huntsville, the Tennessee Valley)", lat: "34,35.1" }] },
      kentucky: { species: 5228514, parts: [{ key: "west", label: "West of 87°W (Paducah, Owensboro)", lng: "-89.6,-87" }, { key: "east", label: "East of 85°W (Lexington, Covington, the mountains)", lng: "-85,-81.9" }] },
      illinois: { species: 5228514, parts: [{ key: "south", label: "South of 39°N (Carbondale, the Shawnee Hills)", lat: "36.9,39" }, { key: "north", label: "North of 41.5°N (Chicago, Rockford)", lat: "41.5,42.6" }] },
      wisconsin: { species: 5228514, parts: [{ key: "south", label: "South of 43.5°N (Milwaukee, Madison)", lat: "42.4,43.5" }, { key: "north", label: "North of 45.5°N (Lake Superior, the Northwoods)", lat: "45.5,47.2" }] },
      oregon: { species: 2476855, parts: [{ key: "west", label: "West of 122°W (the coast and the Willamette Valley)", lng: "-124.7,-122" }, { key: "east", label: "East of 121.5°W (Bend, the Blue Mountains)", lng: "-121.5,-116.4" }] },
      minnesota: { species: 5228514, parts: [{ key: "south", label: "South of 45.2°N (Twin Cities and south)", lat: "43.4,45.2" }, { key: "north", label: "North of 46.7°N (Duluth and the north woods)", lat: "46.7,49.4" }] },
    },
  },
  orioles: {
    taxon: { genusKey: "2484282" }, // Icterus, the American orioles
    species: {
      2484340: { slug: "baltimore-oriole", commonName: "Baltimore Oriole", scientificName: "Icterus galbula" },
      5229935: { slug: "orchard-oriole", commonName: "Orchard Oriole", scientificName: "Icterus spurius" },
      5229864: { slug: "bullocks-oriole", commonName: "Bullock's Oriole", scientificName: "Icterus bullockii" },
      5229882: { slug: "hooded-oriole", commonName: "Hooded Oriole", scientificName: "Icterus cucullatus" },
      5229930: { slug: "scotts-oriole", commonName: "Scott's Oriole", scientificName: "Icterus parisorum" },
      5229893: { slug: "altamira-oriole", commonName: "Altamira Oriole", scientificName: "Icterus gularis" },
      5229903: { slug: "audubons-oriole", commonName: "Audubon's Oriole", scientificName: "Icterus graduacauda" },
      5229910: { slug: "spot-breasted-oriole", commonName: "Spot-breasted Oriole", scientificName: "Icterus pectoralis" },
    },
    areas: {},
  },
};

// Orioles: the same parts of each state as for hummingbirds, followed for that state's main oriole.
const ORIOLE_AREAS = {
  2484340: ["missouri", "ohio", "pennsylvania", "new-york", "michigan", "illinois", "wisconsin", "minnesota"],
  5229935: ["texas", "georgia", "tennessee", "north-carolina", "virginia"],
  5229864: ["colorado", "washington"],
  5229882: ["arizona"],
};
for (const [species, stateSlugs] of Object.entries(ORIOLE_AREAS)) {
  for (const slug of stateSlugs) GROUPS.orioles.areas[slug] = { species: Number(species), parts: GROUPS.hummingbirds.areas[slug].parts };
}
Object.assign(GROUPS.orioles.areas, {
  california: { species: 5229882, parts: [{ key: "south", label: "South of 34.6°N (Los Angeles, San Diego)", lat: "32.5,34.6" }, { key: "north", label: "North of 37°N (the Bay Area, Sacramento)", lat: "37,42.1" }] },
  indiana: { species: 2484340, parts: [{ key: "south", label: "South of 39°N (Evansville, the Ohio River)", lat: "37.7,39" }, { key: "north", label: "North of 41°N (South Bend, Fort Wayne, the Dunes)", lat: "41,41.8" }] },
  iowa: { species: 2484340, parts: [{ key: "south", label: "South of 41.7°N (Des Moines, Iowa City)", lat: "40.3,41.7" }, { key: "north", label: "North of 42.5°N (Dubuque, Decorah, Mason City)", lat: "42.5,43.6" }] },
  massachusetts: { species: 2484340, parts: [{ key: "east", label: "East of 71.3°W (Boston, the Cape and Islands)", lng: "-71.3,-69.8" }, { key: "west", label: "West of 72.5°W (the Pioneer Valley and Berkshires)", lng: "-73.6,-72.5" }] },
});

// ─── Arguments ─────────────────────────────────────────────────

const args = process.argv.slice(2);
const cacheIndex = args.indexOf("--cache");
const cacheDir = cacheIndex >= 0 ? path.resolve(args[cacheIndex + 1]) : null;
const positional = args.filter((a, i) => !a.startsWith("--") && (cacheIndex < 0 || i !== cacheIndex + 1));
const [groupSlug, ...stateArgs] = positional;
const group = GROUPS[groupSlug];
if (!group) { console.error(`usage: fetch-migration-timing.mjs <${Object.keys(GROUPS).join("|")}> [state…] [--cache dir]`); process.exit(1); }
const { US_STATES_DATA } = await import("../data/us-states-data.ts");
const unknown = stateArgs.filter((s) => !US_STATES_DATA.some((x) => x.slug === s));
if (unknown.length) { console.error(`unknown state: ${unknown.join(", ")}`); process.exit(1); }
const states = US_STATES_DATA.filter((s) => !stateArgs.length || stateArgs.includes(s.slug)).sort((a, b) => a.slug.localeCompare(b.slug));

// ─── GBIF ──────────────────────────────────────────────────────

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let requests = 0;
let active = 0;
const waiting = [];
/** At most four requests in flight. */
async function slot(fn) {
  if (active >= 4) await new Promise((r) => waiting.push(r));
  active++;
  try { return await fn(); } finally { active--; waiting.shift()?.(); }
}

async function search(params) {
  const url = new URL(`${API}/occurrence/search`);
  for (const [k, v] of Object.entries({ datasetKey: EOD_DATASET_KEY, country: "US", limit: "0", ...params })) url.searchParams.set(k, v);
  const cacheFile = cacheDir && path.join(cacheDir, `${createHash("sha1").update(url.href).digest("hex")}.json`);
  if (cacheFile) { try { return JSON.parse(await readFile(cacheFile, "utf8")); } catch { /* not cached yet */ } }
  return slot(async () => {
    let last = "";
    for (let attempt = 0; attempt < 6; attempt++) {
      try {
        requests++;
        const res = await fetch(url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(60000) });
        if (res.ok) {
          const body = await res.json();
          if (cacheFile) { await mkdir(cacheDir, { recursive: true }); await writeFile(cacheFile, JSON.stringify(body)); }
          return body;
        }
        last = `HTTP ${res.status}`;
        if (res.status < 500 && res.status !== 429) throw Object.assign(new Error(`GBIF ${last} for ${url}`), { fatal: true });
      } catch (error) {
        if (error.fatal) throw error;
        last = String(error.message ?? error);
      }
      await sleep(2000 * 2 ** attempt);
    }
    throw new Error(`GBIF: retries exhausted (${last}) for ${url}`);
  });
}

const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** Records per day of a 365-day year (index 0 = 1 January). */
async function dailyCounts(year, params) {
  const body = await search({ ...params, year: String(year), facet: "startDayOfYear", facetLimit: "366" });
  const days = Array(365).fill(0);
  for (const c of body.facets?.[0]?.counts ?? []) {
    let d = Number(c.name);
    if (isLeap(year) && d >= 60) d--;
    if (d >= 1 && d <= 365) days[d - 1] += c.count;
  }
  return days;
}

// ─── Dates ─────────────────────────────────────────────────────

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const round = (x, n = 7) => Number(x.toFixed(n));
/** 1-based day of a 365-day year → "MM-DD". */
const monthDay = (d) => new Date(Date.UTC(2023, 0, d)).toISOString().slice(5, 10);

const FEB_10 = 41, FEB_15 = 46, JUN_15 = 166, DEC_1 = 335;

function smooth(values) {
  return values.map((_, i) => { let total = 0; for (let j = i - 3; j <= i + 3; j++) total += values[(j + 365) % 365]; return total / 7; });
}

const shareOf = (species, baseline) => species.map((n, i) => (baseline[i] > 0 ? n / baseline[i] : 0));
/** Day (1-based, within from…to) on which a smoothed series is highest. */
const highest = (level, from, to) => { let best = from; for (let d = from; d <= to; d++) if (level[d - 1] > level[best - 1]) best = d; return best; };

/**
 * "late-summer" = southbound-only visitors (e.g. Rufous in the Rockies) with next
 * to no spring; their rise is measured up to the summer peak instead. Decided once
 * per species from the mean curve, so thin years cannot flip it.
 */
function patternOf(level) {
  const peak = highest(level, 1, 365);
  return level[highest(level, FEB_15, JUN_15) - 1] < 0.15 * level[peak - 1] && peak > JUN_15 ? "late-summer" : "spring";
}

/** Dates (1-based days) for one year of one species. */
function yearTiming(species, baseline, pattern) {
  const share = shareOf(species, baseline);
  const level = smooth(share);
  const floor = (sum(share.slice(0, FEB_10)) + sum(share.slice(DEC_1 - 1))) / (FEB_10 + 365 - DEC_1 + 1);
  const peak = highest(level, 1, 365);
  const top = pattern === "late-summer" ? peak : highest(level, FEB_15, JUN_15);
  const rise = level[top - 1] - floor;
  const winterRatio = level[top - 1] > 0 ? floor / level[top - 1] : 1;
  const reach = (fraction) => {
    for (let d = 32; d <= top; d++) {
      let held = true;
      for (let k = 0; k < 7 && held; k++) held = level[Math.min(364, d - 1 + k)] >= floor + fraction * rise;
      if (held) return d;
    }
    return top;
  };
  const net = share.map((s) => s - floor);
  const total = sum(net);
  const accumulated = (fraction) => {
    let acc = 0;
    for (let d = 1; d <= 365; d++) { acc += net[d - 1]; if (d > top && acc >= fraction * total) return d; }
    return 365;
  };
  return { winterRatio, first: reach(0.01), arrival: reach(0.1), peak, leaving: accumulated(0.9), gone: accumulated(0.99) };
}

function spread(days) {
  return { median: monthDay(Math.round(median(days))), earliest: monthDay(Math.min(...days)), latest: monthDay(Math.max(...days)) };
}

/** Timing of one species in one area over all years; `baselines` are the area's all-species counts. */
function summarize(countsByYear, baselines) {
  const records = countsByYear.map(sum);
  const total = sum(records);
  const enough = total >= GATES.minRecordsTotal && Math.min(...records) >= GATES.minRecordsPerYear;
  if (!enough) return { status: "insufficient-data", total, recordsPerYear: records };
  const levels = countsByYear.map((c, i) => smooth(shareOf(c, baselines[i])));
  const daily = Array.from({ length: 365 }, (_, i) => round(sum(levels.map((l) => l[i])) / levels.length));
  const pattern = patternOf(daily);
  const years = countsByYear.map((c, i) => yearTiming(c, baselines[i], pattern));
  const winterRatio = median(years.map((y) => y.winterRatio));
  const status = winterRatio >= GATES.yearRoundWinterRatio ? "year-round" : "migratory";
  if (status === "year-round") return { status, total, recordsPerYear: records, winterRatio: round(winterRatio, 3), daily };
  const firstKnown = winterRatio < GATES.firstArrivalMaxWinterRatio;
  const arrival = median(years.map((y) => y.arrival));
  const gone = median(years.map((y) => y.gone));
  return {
    status, pattern, total, recordsPerYear: records, winterRatio: round(winterRatio, 3),
    dates: {
      firstArrivals: firstKnown ? spread(years.map((y) => y.first)) : null,
      typicalArrival: spread(years.map((y) => y.arrival)),
      peak: spread(years.map((y) => y.peak)),
      departureUnderway: spread(years.map((y) => y.leaving)),
      nearlyGone: spread(years.map((y) => y.gone)),
    },
    feeder: { putOut: monthDay(Math.max(1, Math.round(arrival) - 14)), takeDown: monthDay(Math.min(365, Math.round(gone) + 14)) },
    byYear: years.map((y, i) => ({
      year: YEARS[i], records: records[i], ...(firstKnown ? { firstArrivals: monthDay(y.first) } : {}),
      typicalArrival: monthDay(y.arrival), peak: monthDay(y.peak), departureUnderway: monthDay(y.leaving), nearlyGone: monthDay(y.gone),
    })),
    daily,
  };
}

// ─── Run ───────────────────────────────────────────────────────

const outDir = path.resolve("data/migration", groupSlug);
await mkdir(outDir, { recursive: true });
const yearRange = `${YEARS[0]},${YEARS[YEARS.length - 1]}`;

async function runState(state) {
  const place = { stateProvince: state.name };
  const facet = await search({ ...place, ...group.taxon, year: yearRange, facet: "speciesKey", facetLimit: "50" });
  const groupTotal = facet.count;
  const found = facet.facets?.[0]?.counts ?? [];
  const candidates = found.filter((c) => c.count >= GATES.minShareOfGroup * groupTotal && c.count >= GATES.minRecordsTotal);
  for (const c of candidates) if (!group.species[c.name]) throw new Error(`${state.name}: add species key ${c.name} (${c.count} records) to GROUPS.${groupSlug}`);

  const baselines = await Promise.all(YEARS.map((y) => dailyCounts(y, place)));
  const species = [];
  for (const c of candidates) {
    const counts = await Promise.all(YEARS.map((y) => dailyCounts(y, { ...place, taxonKey: c.name })));
    species.push({ ...group.species[c.name], gbifTaxonKey: Number(c.name), shareOfGroup: round(c.count / groupTotal, 3), ...summarize(counts, baselines) });
  }

  const areas = [];
  const areaConfig = group.areas[state.slug];
  for (const part of areaConfig?.parts ?? []) {
    const box = { ...place, ...(part.lat ? { decimalLatitude: part.lat } : {}), ...(part.lng ? { decimalLongitude: part.lng } : {}) };
    const [areaBase, counts] = await Promise.all([
      Promise.all(YEARS.map((y) => dailyCounts(y, box))),
      Promise.all(YEARS.map((y) => dailyCounts(y, { ...box, taxonKey: String(areaConfig.species) }))),
    ]);
    const { daily, byYear, ...timing } = summarize(counts, areaBase);
    void daily; void byYear;
    areas.push({ key: part.key, label: part.label, species: group.species[areaConfig.species].slug, ...timing });
  }

  const main = species.find((s) => s.status === "migratory" && s.pattern === "spring") ?? null;
  const out = {
    group: groupSlug,
    state: state.slug,
    stateName: state.name,
    source: {
      name: "EOD – eBird Observation Dataset",
      publisher: "Cornell Lab of Ornithology",
      distributor: "GBIF.org",
      datasetKey: EOD_DATASET_KEY,
      url: `https://www.gbif.org/dataset/${EOD_DATASET_KEY}`,
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      query: `occurrence/search?datasetKey=${EOD_DATASET_KEY}&country=US&stateProvince=${encodeURIComponent(state.name)}&taxonKey={gbifTaxonKey}&year={year}&facet=startDayOfYear&facetLimit=366`,
    },
    years: yearRange,
    retrievedAt: new Date().toISOString().slice(0, 10),
    gates: GATES,
    totalRecords: sum(baselines.map(sum)),
    totalByYear: baselines.map(sum),
    groupRecords: groupTotal,
    /** The spring migrant with the most records; null when no species has a datable arrival. */
    mainSpecies: main?.slug ?? null,
    species,
    ...(areas.length ? { areas } : {}),
  };
  // Keep number arrays on one line: 365 values per species are unreadable one per row.
  const json = JSON.stringify(out, null, 1).replace(/\[\s+(-?[\d.e-]+(?:,\s+-?[\d.e-]+)*)\s+\]/g, (_, body) => `[${body.replace(/\s+/g, "")}]`);
  await writeFile(path.join(outDir, `${state.slug}.json`), json + "\n");
  const lines = species.map((s) => `${s.commonName} ${Math.round(s.shareOfGroup * 100)}% ${s.status}${s.dates ? ` [${s.pattern}] first ${s.dates.firstArrivals?.median ?? "–"} arrive ${s.dates.typicalArrival.median} (${s.dates.typicalArrival.earliest}…${s.dates.typicalArrival.latest}) peak ${s.dates.peak.median} leaving ${s.dates.departureUnderway.median} gone ${s.dates.nearlyGone.median}` : ""} winter ${s.winterRatio ?? "–"}`);
  const areaLines = areas.map((a) => `  area ${a.key}: n=${a.total} ${a.status} arrive ${a.dates?.typicalArrival.median} gone ${a.dates?.nearlyGone.median}`);
  console.error([`${state.name} (${groupTotal.toLocaleString()} ${groupSlug} records)`, ...lines.map((l) => `  ${l}`), ...areaLines].join("\n"));
}

const queue = [...states];
const failed = [];
await Promise.all(Array.from({ length: 3 }, async () => {
  for (let state = queue.shift(); state; state = queue.shift()) {
    try { await runState(state); } catch (error) { failed.push(`${state.slug}: ${error.message}`); }
  }
}));
console.error(`${states.length - failed.length}/${states.length} states written to ${path.relative(process.cwd(), outDir)} with ${requests} requests`);
if (failed.length) { console.error(`FAILED\n${failed.join("\n")}`); process.exit(1); }
