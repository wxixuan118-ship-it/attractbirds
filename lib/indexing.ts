/**
 * Single source of truth for which programmatic pages exist and are indexable.
 *
 * Rule: a page we do not want indexed is not generated. Every route below either
 * renders with `index, follow` and is listed in the sitemap, redirects (retired
 * URLs), or returns 404 and receives no internal links. Page metadata, generateStaticParams, internal
 * links, and app/sitemap.xml all read from here so they can never disagree.
 *
 * Production has no database, so decisions use only static data: the GSC
 * whitelist (data/gsc-location-pages.ts) and committed eBird occurrence files.
 */
import { STATE_BY_SLUG, US_STATES_DATA, type USState } from "../data/us-states-data";
import { birdWhitelist } from "../data/bird-whitelist";
import { pilotBirds } from "../data/pilot-birds";
import { birdCatalog } from "../data/bird-catalog";
import { birdEditorial } from "../data/editorial/birds";
import { GSC_LOCATION_PAGES } from "../data/gsc-location-pages";
import { BIRD_GROUP_BY_SLUG } from "../data/bird-groups";
import { classifyPresence, getStateOccurrences, OCCURRENCE_STATES } from "./occurrence-data";
import { getStateMigration, mainMigrant, MIGRATION_GROUPS, type MigrationGroup } from "./migration-data";
import { getMigrationContent } from "../data/migration-content";
import { birdFoodArticles, birdhouseArticles, foodArticles } from "../data/articles";
import { NEST_BOX_BY_SLUG } from "../data/nest-boxes";
import { getBirdSnapshot, isBirdIndexEligible } from "./bird-repository";

/** Bird slugs that once had State × bird pages; those URLs now redirect (see retiredLocationRedirect). */
export const LOCATION_BIRD_SLUGS = new Set<string>([...pilotBirds.map((b) => b.slug), ...birdWhitelist.map((b) => b.slug)]);

/** City pages that earned impressions before all state sub-pages were retired. */
const RETIRED_CITY_PATHS = new Set(GSC_LOCATION_PAGES.map(([path]) => path).filter((path) => !LOCATION_BIRD_SLUGS.has(path.split("/")[3])));

/** Birds whose retired State × bird pages earned impressions; their profiles stay published. */
const GSC_BIRD_SLUGS = new Set(GSC_LOCATION_PAGES.map(([path]) => path.split("/")[3]).filter((slug) => LOCATION_BIRD_SLUGS.has(slug)));

/** Bird has real eBird records in the state and is not rare there. */
function hasOccurrenceEvidence(stateSlug: string, birdSlug: string): boolean {
  const data = getStateOccurrences(stateSlug);
  const occ = data?.birds.find((b) => b.slug === birdSlug);
  if (!data || !occ || occ.total === 0) return false;
  return classifyPresence(occ, data.totalRecords).abundance !== "rare";
}

// ─── Retired sub-pages ─────────────────────────────────────────

type Redirect = { destination: string; permanent: boolean };

/**
 * Site structure from 2026-10-08: 50 state pages and 4 season pages link straight
 * to bird profiles, with nothing below them. Every former sub-page redirects:
 * - /birds-by-location/[state]/[bird] → /birds/[bird] (temporarily to the state
 *   page while a bird has no profile yet)
 * - /birds-by-location/[state]/[group] and the GSC city pages → the state page
 */
export function retiredLocationRedirect(stateSlug: string, slug: string): Redirect | null {
  if (!STATE_BY_SLUG[stateSlug]) return null;
  const statePage = `/birds-by-location/${stateSlug}`;
  if (LOCATION_BIRD_SLUGS.has(slug)) {
    return isBirdProfilePublished(slug) ? { destination: `/birds/${slug}`, permanent: true } : { destination: statePage, permanent: false };
  }
  if (BIRD_GROUP_BY_SLUG[slug] || RETIRED_CITY_PATHS.has(`${statePage}/${slug}`)) return { destination: statePage, permanent: true };
  return null;
}

/** /seasonal-birds/[season]/[bird] → /birds/[bird]; season pages list each state's birds instead. */
export function retiredSeasonalRedirect(birdSlug: string): Redirect | null {
  if (!pilotBirds.some((b) => b.slug === birdSlug) || !isBirdProfilePublished(birdSlug)) return null;
  return { destination: `/birds/${birdSlug}`, permanent: true };
}

/** States where the bird is regularly recorded in eBird data. */
export function getStatesWithBird(birdSlug: string): USState[] {
  return US_STATES_DATA.filter((s) => hasOccurrenceEvidence(s.slug, birdSlug));
}

// ─── Bird profiles ─────────────────────────────────────────────

/**
 * U.S. backyard and feeder species outside the 100-bird whitelist that are worth
 * a profile. Everything else in the 1,000-species AOS catalog (seabirds,
 * Neotropical and Old World species) is not generated.
 */
const BACKYARD_EXTRAS = [
  "eastern-screech-owl", "western-screech-owl", "great-horned-owl", "killdeer", "chimney-swift",
  "gambels-quail", "california-quail", "northern-bobwhite", "inca-dove", "eurasian-collared-dove", "rock-pigeon",
  "red-shouldered-hawk", "sharp-shinned-hawk", "allens-hummingbird", "broad-billed-hummingbird",
  "black-billed-cuckoo", "yellow-billed-cuckoo",
];

const CATALOG_SLUGS = new Set(birdCatalog.map((b) => b.slug));
const PROFILE_CANDIDATES = new Set([...LOCATION_BIRD_SLUGS, ...Object.keys(birdEditorial), ...BACKYARD_EXTRAS].filter((slug) => CATALOG_SLUGS.has(slug)));

function hasAnyStateEvidence(slug: string): boolean {
  return OCCURRENCE_STATES.some((state) => hasOccurrenceEvidence(state, slug));
}

let profileSet: Set<string> | undefined;

/** Published (and indexable) /birds/[slug] profiles. */
export function getPublishedBirdSlugs(): Set<string> {
  if (profileSet) return profileSet;
  profileSet = new Set(
    [...PROFILE_CANDIDATES].filter((slug) => {
      if (birdEditorial[slug]) return true;
      const snapshot = getBirdSnapshot(slug);
      return (snapshot && isBirdIndexEligible(snapshot)) || hasAnyStateEvidence(slug) || GSC_BIRD_SLUGS.has(slug);
    }),
  );
  return profileSet;
}

export function isBirdProfilePublished(slug: string): boolean {
  return getPublishedBirdSlugs().has(slug);
}

// ─── Migration dates ───────────────────────────────────────────

/**
 * States whose /migration/[group]/[state] page passed all six gates of
 * scripts/quality-gate.mjs (PSEO_EXPANSION_PLAN.md section 1). A state is added
 * here by hand after the gate has run on the built page; every other state stays
 * a row in the table on /migration/[group], returns 404 and gets no link.
 */
const MIGRATION_PUBLISH_LIST: Record<MigrationGroup, readonly string[]> = {
  hummingbirds: ["alabama", "arizona", "colorado", "georgia", "illinois", "kentucky", "michigan", "minnesota", "missouri", "new-york", "north-carolina", "ohio", "oregon", "pennsylvania", "south-carolina", "tennessee", "texas", "virginia", "washington", "wisconsin"],
  orioles: ["arizona", "california", "colorado", "georgia", "illinois", "indiana", "iowa", "massachusetts", "michigan", "minnesota", "missouri", "new-york", "north-carolina", "ohio", "pennsylvania", "tennessee", "texas", "virginia", "washington", "wisconsin"],
};

/** Data gates (plan section 2.4), repeated here so a data refresh cannot keep a page that no longer qualifies. */
const MIN_MIGRATION_RECORDS = 300;
const MIN_MIGRATION_RECORDS_PER_YEAR = 30;
const MAX_WINTER_RATIO = 0.1;

export function isMigrationStatePublished(group: MigrationGroup, stateSlug: string): boolean {
  if (!MIGRATION_PUBLISH_LIST[group].includes(stateSlug) || !getMigrationContent(group, stateSlug)) return false;
  const data = getStateMigration(group, stateSlug);
  const main = data && mainMigrant(data);
  return Boolean(main && main.status === "migratory" && main.total >= MIN_MIGRATION_RECORDS && Math.min(...main.recordsPerYear) >= MIN_MIGRATION_RECORDS_PER_YEAR && (main.winterRatio ?? 1) < MAX_WINTER_RATIO);
}

export function getPublishedMigrationStates(group: MigrationGroup): string[] {
  return MIGRATION_PUBLISH_LIST[group].filter((state) => isMigrationStatePublished(group, state));
}

/** Every published /migration/[group]/[state] as route params. */
export function getMigrationStateParams(): { group: MigrationGroup; state: string }[] {
  return MIGRATION_GROUPS.flatMap((group) => getPublishedMigrationStates(group).map((state) => ({ group, state })));
}

// ─── Birdhouses and bird-food questions ────────────────────────

/**
 * Publish lists for the article families. As with migration pages, a slug is
 * added by hand after scripts/quality-gate.mjs has passed on the built page;
 * every other bird or food returns 404 and is never linked.
 */
const BIRDHOUSE_PUBLISH_LIST: readonly string[] = ["eastern-bluebird", "mountain-bluebird", "house-wren", "carolina-wren", "bewicks-wren", "black-capped-chickadee", "tufted-titmouse", "white-breasted-nuthatch", "tree-swallow", "violet-green-swallow", "purple-martin", "great-crested-flycatcher", "ash-throated-flycatcher", "prothonotary-warbler", "downy-woodpecker", "northern-flicker", "eastern-screech-owl", "barn-owl", "american-kestrel", "wood-duck"];
const FOOD_PUBLISH_LIST: readonly string[] = ["bread", "oats", "rice", "popcorn", "peanut-butter", "apples", "grapes", "bananas", "blueberries", "strawberries", "oranges", "watermelon", "raisins", "pumpkin-seeds", "eggshells", "cheese", "potatoes", "cereal", "chocolate", "avocado"];
/** "food/bird". */
const FOOD_FOR_BIRD_PUBLISH_LIST: readonly string[] = ["apples/american-robin", "blueberries/american-robin", "grapes/american-robin", "raisins/american-robin", "bread/american-robin", "grapes/northern-cardinal", "popcorn/northern-cardinal", "pumpkin-seeds/northern-cardinal", "apples/northern-cardinal", "peanut-butter/blue-jay", "eggshells/blue-jay", "oranges/baltimore-oriole", "grapes/baltimore-oriole", "raisins/eastern-bluebird", "blueberries/eastern-bluebird", "oats/mourning-dove", "rice/mourning-dove", "peanut-butter/black-capped-chickadee", "peanut-butter/downy-woodpecker", "bananas/ruby-throated-hummingbird"];

export function isBirdhousePublished(bird: string): boolean {
  return BIRDHOUSE_PUBLISH_LIST.includes(bird) && Boolean(birdhouseArticles[bird] && NEST_BOX_BY_SLUG[bird]);
}
export const getPublishedBirdhouses = (): string[] => BIRDHOUSE_PUBLISH_LIST.filter(isBirdhousePublished);

export function isFoodPublished(food: string): boolean {
  return FOOD_PUBLISH_LIST.includes(food) && Boolean(foodArticles[food]);
}
export const getPublishedFoods = (): string[] => FOOD_PUBLISH_LIST.filter(isFoodPublished);

/** A bird × food page also needs its food page, which is its parent. */
export function isFoodForBirdPublished(food: string, bird: string): boolean {
  return FOOD_FOR_BIRD_PUBLISH_LIST.includes(`${food}/${bird}`) && Boolean(birdFoodArticles[`${food}/${bird}`]) && isFoodPublished(food);
}
export const getPublishedFoodsForBirds = (): { food: string; bird: string }[] => FOOD_FOR_BIRD_PUBLISH_LIST.map((key) => { const [food, bird] = key.split("/"); return { food, bird }; }).filter(({ food, bird }) => isFoodForBirdPublished(food, bird));

// ─── Links ─────────────────────────────────────────────────────

/** Destination for a bird card in a state: the bird's profile, else none. */
export function birdInStateHref(_stateSlug: string, birdSlug: string): string | null {
  return isBirdProfilePublished(birdSlug) ? `/birds/${birdSlug}` : null;
}
