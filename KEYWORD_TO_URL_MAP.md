# Keyword-to-URL Map

## Canonical decisions

| Keyword cluster | Canonical URL | Template | Status | Notes |
|---|---|---|---|---|
| how to attract birds | `/` | Pillar guide (home) | Index | The home page is the five-step pillar for the head term and links Birds, Birds by State, Feeder Tools, Plants, Food and Guides |
| bird attraction guides | `/how-to-attract` | Guide index | Index | Index of situation and species guides; deliberately not titled "how to attract birds" so it does not compete with the home page |
| how to attract birds to a feeder | `/how-to-attract/birds-to-a-feeder` | Intent guide | Index | All grammatical variants consolidate here |
| how to attract birds to a new feeder | `/how-to-attract/birds-to-a-new-feeder` | Problem guide | Index | Separate new-feeder intent |
| oriole bird | `/birds/oriole` | Bird collection | Index | Disambiguates the group and links species pages |
| Baltimore Oriole | `/birds/baltimore-oriole` | Bird species | Index | Reviewed species data |
| Orchard Oriole | `/birds/orchard-oriole` | Bird species | Index | Taxonomic profile; expand after editorial review |
| bird of paradise plant | `/plants/bird-of-paradise` | Plant profile | Index | Explicitly distinguishes ornamental value from North American native-habitat value |
| bird feeder / feeder bird feeder | `/feeders` | Feeder hub | Index | Do not create `/bird-feeders`; it would compete with the established hub |
| bird food | `/bird-food` | Food hub | Index | Links reviewed food–feeder and bird–feeder pages |
| hummingbird feeder | `/feeders/hummingbird-feeder` | Feeder type | Index | Existing canonical route; no shorter duplicate |
| jungle bird | none yet | Bird collection | Hold | Intent is ambiguous and global; requires scoped taxonomy and geography before publishing |
| killdeer bird | `/birds/killdeer` | Bird species | Index | Reviewed identification, habitat, diet, nesting, and non-feeder guidance |
| bird migration dates | `/migration` | Migration hub | Index | Method and limits; links the group pages |
| when do hummingbirds arrive / hummingbird migration dates by state | `/migration/hummingbirds` | Migration group | Index | 50-state table and map; nectar recipe, cleaning and the two-week margins live only here |
| when do hummingbirds arrive in {state} | `/migration/hummingbirds/{state}` | Migration state | Index | Twenty states so far, see `URL_REGISTRY.md`. Also owns "when do hummingbirds leave {state}", "when to put out hummingbird feeders in {state}" and "when to take down hummingbird feeders in {state}": do not create separate pages |
| when do orioles arrive / oriole migration dates | `/migration/orioles` | Migration group | Index | 50-state table and map; oranges, nectar, jelly and cleaning are explained here once |
| when do orioles arrive in {state} | `/migration/orioles/{state}` | Migration state | Index | Twenty states. Also owns "when do orioles leave {state}" |
| birdhouse hole size chart / birdhouse dimensions | `/birdhouses` | Birdhouse hub | Index | Size table and general build advice. "How to attract birds to a birdhouse" stays with `/how-to-attract/birds-to-a-birdhouse` |
| {bird} house dimensions / {bird} house plans | `/birdhouses/{bird}` | Birdhouse | Index | One bird, scale drawing and cut list |
| can birds eat {food} | `/bird-food/{food}` | Food question | Index | Verdict, preparation, evidence level |
| can {bird} eat {food} | `/bird-food/{food}/{bird}` | Food question | Index | Only where there is sourced material about that bird |
| how to attract hummingbirds | `/how-to-attract/ruby-throated-hummingbird` | Species guide | Index | Planting and feeder setup; migration pages link to it and do not target this phrase |

## Rules for the 99,715-keyword export

The full export should be classified before any new route is generated. Required columns:

`keyword`, `volume`, `intent`, `entity_type`, `entity_id`, `template`, `canonical_url`, `existing_url`, `action`, `evidence_status`, `content_status`, `index_status`, `parent_hub`, `notes`.

Allowed actions are `map_existing`, `create`, `merge`, `redirect`, `hold`, and `reject`. A keyword does not earn a page merely because it has volume.

### Classification order

1. Normalize case, punctuation, plurals, common misspellings, and year modifiers.
2. Resolve exact bird, plant, feeder, food, problem, location, seasonal, or guide entities.
3. Detect mixed or ambiguous entities such as “bird of paradise.”
4. Map synonyms to one canonical URL.
5. Compare with current routes to prevent cannibalization.
6. Require evidence and content-depth gates before `create` becomes indexable.

### Index gate

An indexable URL needs a resolved entity or clearly defined collection, unique search intent, authoritative sources, non-duplicative body content, useful internal links, canonical metadata, and a human review decision. Ambiguous/global clusters such as “jungle birds” remain on hold until they can deliver a defensible scope rather than a thin list.
