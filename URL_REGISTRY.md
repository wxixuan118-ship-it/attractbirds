# AttractBirds.app URL Registry

The executable source of truth is `lib/url-registry.ts`. Navigation, canonical URLs, structured data, sitemap generation, and redirects must consume that registry instead of defining paths independently.

## Canonical families

| Content family | Canonical pattern |
| --- | --- |
| How-to hub | `/how-to-attract` |
| How-to guides | `/how-to-attract/{intent}` |
| Species attraction guides | `/how-to-attract/{bird-slug}` |
| Bird encyclopedia | `/birds/{bird}` |
| Locations | `/birds-by-location/{state}` and `/birds-by-location/{state}/{location-or-bird}` |
| Seasonal birds | `/seasonal-birds/{season}` and `/seasonal-birds/{season}/{bird-or-state}` |
| Plants | `/plants/{plant}`, `/plants/for/{bird}`, `/plants/{state}/native-plants` |
| Feeders | `/feeders/{guide}`, `/feeders/for/{target}`, `/feeders/compare/{comparison}` |
| Tools | `/tools/{tool}` |
| Migration hub | `/migration` |
| Migration by bird group | `/migration/{group}` (so far `hummingbirds` and `orioles`) |
| Migration by state | `/migration/{group}/{state}` |
| Birdhouse sizes | `/birdhouses` |
| Birdhouse for one bird | `/birdhouses/{bird}` |
| Can birds eat a food | `/bird-food/{food}` |
| Can one bird eat a food | `/bird-food/{food}/{bird}` |
| Image credits | `/image-credits` (`noindex`, not in the sitemap) |

## Migration family

One state and one bird group make one page. It answers arrival, departure, and when to put feeders out and take them in; these questions never get URLs of their own.

A state page exists only when all of this holds, checked in `lib/indexing.ts`:

1. `data/migration/{group}/{state}.json` has a main spring migrant with at least 300 records over five years, at least 30 in each year, and a winter level below 10% of the spring level.
2. `data/migration-content/{group}/{state}.ts` holds written, cited copy for that state.
3. The state is on `MIGRATION_PUBLISH_LIST`, which is edited by hand after `node scripts/quality-gate.mjs --prefix /migration` has passed on the built pages.

Every other state returns 404, gets no link, and stays a row in the table on `/migration/{group}`.

Published for `hummingbirds`: Alabama, Arizona, Colorado, Georgia, Illinois, Kentucky, Michigan, Minnesota, Missouri, New York, North Carolina, Ohio, Oregon, Pennsylvania, South Carolina, Tennessee, Texas, Virginia, Washington, Wisconsin.

Copy may only link to live pages. `worker/index.ts` removes anchors to retired paths together with their text, so the page component throws when copy links to a path in `lib/retired-paths.ts`.

## How-to 301 map

| Previous URL | Canonical URL |
| --- | --- |
| `/how-to-attract-birds` | `/how-to-attract` |
| `/how-to-attract-birds-to-your-yard` | `/how-to-attract/birds-to-your-yard` |
| `/how-to-attract-birds-to-feeder` | `/how-to-attract/birds-to-a-feeder` |
| `/new-bird-feeder-tips` | `/how-to-attract/birds-to-a-new-feeder` |
| `/attract-birds-to-bird-bath` | `/how-to-attract/birds-to-a-bird-bath` |
| `/attract-birds-without-feeder` | `/how-to-attract/birds-without-a-feeder` |
| `/attract-birds-with-sounds` | `/how-to-attract/birds-with-sounds` |
| `/attract-birds-to-your-hand` | `/how-to-attract/birds-to-your-hand` |
| `/attract-birds-in-winter` | `/how-to-attract/birds-in-winter` |
| `/attract-birds-to-balcony` | `/how-to-attract/birds-to-a-balcony` |
| `/attract-birds-to-birdhouse` | `/how-to-attract/birds-to-a-birdhouse` |
| `/birds-that-eat-yard-pests` | `/how-to-attract/birds-that-eat-yard-pests` |

Old URLs must never appear in navigation, internal links, canonical tags, structured data, or the sitemap. They exist only as redirect keys.

## Birdhouse and bird-food families

Like the migration pages, each URL exists only when its copy file exists **and** its slug is on a hand-edited list in `lib/indexing.ts`. Everything else returns 404 and is never linked.

| Family | Copy | Data | List |
| --- | --- | --- | --- |
| `/birdhouses/{bird}` | `data/articles/birdhouses/{bird}.ts` | `data/nest-boxes.ts` (U.S. Fish & Wildlife Service table, public domain) | `BIRDHOUSE_PUBLISH_LIST` |
| `/bird-food/{food}` | `data/articles/foods/{food}.ts` | verdict in the copy file | `FOOD_PUBLISH_LIST` |
| `/bird-food/{food}/{bird}` | `data/articles/bird-foods/{food}-{bird}.ts` | verdict in the copy file | `FOOD_FOR_BIRD_PUBLISH_LIST`; the food page must be published too |

To add a page: write the copy file, run `node scripts/index-articles.mjs`, add the slug to its list, build, and run `node scripts/quality-gate.mjs --prefix /birdhouses,/bird-food/`. Take it off the list if it fails.

Every food verdict has `reviewedAt: null` until the site owner has checked it against its sources.
