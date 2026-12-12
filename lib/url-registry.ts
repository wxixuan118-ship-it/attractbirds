export const SITE = { brand: "AttractBirds.app", origin: "https://attractbirds.app" } as const;

export const URL_REGISTRY = {
  home: "/",
  birds: { hub: "/birds", detail: (slug: string) => `/birds/${slug}`, oriole: "/birds/oriole" },
  locations: { hub: "/birds-by-location", state: (state: string) => `/birds-by-location/${state}` },
  seasonal: { hub: "/seasonal-birds", season: (season: string) => `/seasonal-birds/${season}` },
  migration: { hub: "/migration", group: (group: string) => `/migration/${group}`, state: (group: string, state: string) => `/migration/${group}/${state}` },
  plants: { hub: "/plants", detail: (slug: string) => `/plants/${slug}`, forBird: (slug: string) => `/plants/for/${slug}` },
  feeders: { hub: "/feeders", detail: (slug: string) => `/feeders/${slug}`, forTarget: (target: string) => `/feeders/for/${target}`, comparison: (slug: string) => `/feeders/compare/${slug}` },
  birdFood: "/bird-food",
  foods: { detail: (food: string) => `/bird-food/${food}`, forBird: (food: string, bird: string) => `/bird-food/${food}/${bird}` },
  birdhouses: { hub: "/birdhouses", detail: (bird: string) => `/birdhouses/${bird}` },
  birdProblems: { noBirdsAtFeeder: "/bird-problems/no-birds-at-feeder" },
  tools: { hub: "/tools", feederCalculator: "/tools/bird-feeder-calculator", nectarCalculator: "/tools/hummingbird-nectar-calculator", birdFinder: "/tools/backyard-bird-finder" },
  imageCredits: "/image-credits",
  embed: { feederCalculator: "/embed/bird-feeder-calculator" },
  howTo: { hub: "/how-to-attract", guide: (slug: string) => `/how-to-attract/${slug}`, species: (birdSlug: string) => `/how-to-attract/${birdSlug}` },
} as const;

export const HOW_TO_URLS = [
  { legacy: "/how-to-attract-birds-to-your-yard", slug: "birds-to-your-yard" },
  { legacy: "/how-to-attract-birds-to-feeder", slug: "birds-to-a-feeder" },
  { legacy: "/new-bird-feeder-tips", slug: "birds-to-a-new-feeder" },
  { legacy: "/attract-birds-to-bird-bath", slug: "birds-to-a-bird-bath" },
  { legacy: "/attract-birds-without-feeder", slug: "birds-without-a-feeder" },
  { legacy: "/attract-birds-with-sounds", slug: "birds-with-sounds" },
  { legacy: "/attract-birds-to-your-hand", slug: "birds-to-your-hand" },
  { legacy: "/attract-birds-in-winter", slug: "birds-in-winter" },
  { legacy: "/attract-birds-to-balcony", slug: "birds-to-a-balcony" },
  { legacy: "/attract-birds-to-birdhouse", slug: "birds-to-a-birdhouse" },
  { legacy: "/birds-that-eat-yard-pests", slug: "birds-that-eat-yard-pests" },
] as const;

export const HOW_TO_REDIRECTS: Readonly<Record<string, string>> = Object.freeze({
  "/how-to-attract-birds": URL_REGISTRY.howTo.hub,
  ...Object.fromEntries(HOW_TO_URLS.map(({ legacy, slug }) => [legacy, URL_REGISTRY.howTo.guide(slug)])),
});

export const HOW_TO_CANONICAL_BY_LEGACY_SLUG: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(HOW_TO_URLS.map(({ legacy, slug }) => [legacy.slice(1), slug])),
);

export function canonicalizeUrl(path: string) { return HOW_TO_REDIRECTS[path] ?? path; }
