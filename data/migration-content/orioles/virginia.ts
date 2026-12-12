import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const virginia: MigrationContent = {
  state: "virginia",
  keyword: "orioles arrive in Virginia",
  title: "When Do Orioles Arrive in Virginia? Tidewater to Blue Ridge",
  description: "Orchard orioles arrive in Virginia around {arrive} on both sides of the state. See which species nests near you, when they leave and what to plant.",
  h1: "When Do Orioles Arrive in Virginia?",
  image: photo("virginia-oriole", "Male Orchard Oriole on a budding branch in late April, days after orioles arrive in Virginia", "A male Orchard Oriole at Meadowlark Botanical Gardens, Vienna, Virginia, April 26."),
  intro: [
    "By {arrive} the Orchard Orioles arrive in Virginia, and the coast and the western mountains reach that point only a day apart. Baltimore Orioles flood in at about the same season, but a few of them spent the winter here, which rules out a tidy date for that species. The bird you end up with depends less on the calendar than on your side of the Piedmont. For dates elsewhere, see [when orioles arrive across the country](/migration/orioles).",
    "This page uses {records} Orchard Oriole and {baltimore-oriole.records} Baltimore Oriole reports made from 2021 to 2025 [1], handled the same way as every species in our [migration timing pages](/migration). For the nesting map we turned to the Second Virginia Breeding Bird Atlas, surveyed from 2016 to 2020.",
  ],
  facts: [
    { label: "First Orchard Orioles", value: "{first}" },
    { label: "Orchard Orioles settled", value: "{arrive}" },
    { label: "Mostly finished", value: "{leaving}" },
    { label: "Final regular reports", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Which oriole nests on your side of Virginia?",
      paragraphs: [
        "East of the mountains the odds favor the Orchard Oriole. The atlas rates it most abundant on the Coastal Plain, above all along the big rivers, and fairly numerous across the Piedmont. It thins out on high wooded ridges. Despite the name, it often nests in tall trees beside creeks [2].",
        "West of the Piedmont the advantage passes to the Baltimore Oriole, whose stronghold is the Mountains and Valleys region, with a good foothold in the northwestern Piedmont counties. The atlas authors found it had become less likely around Richmond, Northern Virginia and Hampton Roads since the 1980s [3].",
        "In round numbers they estimate 322,000 Orchard Orioles and 176,000 Baltimores in the state, with wide margins on both [2][3]. So if you live in Norfolk or Williamsburg and have been waiting for an orange oriole to nest, look again at the small dark one.",
      ],
      curve: {
        title: "When both orioles arrive in Virginia, and when they go",
        alt: "Line chart of when orioles arrive in Virginia: Orchard Oriole from mid-April with a steep July decline, Baltimore Oriole peaking in May with a second rise in August and low winter numbers",
        caption: "Reports of each oriole per 1,000 bird reports in Virginia, smoothed across seven days; mean of five years.",
        species: ["orchard-oriole", "baltimore-oriole"],
      },
    },
    {
      heading: "No head start for Tidewater",
      paragraphs: [
        "You might expect the first orioles to arrive in Virginia along the warm coast. The reports do not show it. Orchard Orioles are settled east of 77°W on {tidewater.arrive} and west of 79.5°W on {west.arrive}. The two dates are a day apart, and the mountains are the earlier of the two, though that margin is too thin to mean much.",
        "July tells them apart. The Blue Ridge and the southwest pass the point where nine tenths of reports are in on {west.leaving}. The tidal counties take until {tidewater.leaving}.",
      ],
      table: {
        caption: "Orchard Oriole by region of Virginia",
        rowHeader: "Region",
        columns: [["First birds", "first"], ["Settled", "arrive"], ["Mostly finished", "leaving"], ["Reports used", "records"]],
        noteHeader: "Reading it",
        rows: [
          { label: "Tidewater and Eastern Shore", scope: "tidewater", note: "Slightly earlier scouts, a longer summer" },
          { label: "Blue Ridge and southwest", scope: "west", note: "Nearly three weeks sooner to finish" },
        ],
      },
    },
    {
      heading: "A short nesting season, then out",
      paragraphs: [
        "Orchard Orioles lose no time. Atlas volunteers saw the first nest building at the end of April and fledglings between May 22 and July 21 [2]. Adults were still feeding young in the first days of August in some places, but by then most of the population had stopped being seen. The species falls from {share06} per 1,000 reports in June to {share07} in July and {share08} in August.",
        "Baltimore Orioles keep a parallel schedule. The earliest nest material was carried on April 17, and newly fledged young were seen through July 30 [3]. What differs is the encore. Their share of Virginia reports dips to {baltimore-oriole.share07} per 1,000 in July and then more than doubles, to {baltimore-oriole.share08}, in August.",
      ],
    },
    {
      heading: "Virginia at the northern edge of oriole winter",
      paragraphs: [
        "Around one in every thousand January bird reports here is a Baltimore Oriole. The species is far scarcer than in May, when it makes {baltimore-oriole.share05} in a thousand, but it is regular enough that we withhold an arrival date.",
        "South Carolina's wildlife agency, which surveys wintering orioles every February, reported in 2020 that the coastal states from Virginia south to Florida held 98 percent of all those counted nationwide [4]. If one finds your suet in December, offer what the agency lists for winter birds: grape jelly first, then suet, sliced grapes, mealworms and sugar water [4].",
      ],
    },
    {
      heading: "Do orioles arrive in Virginia earlier every year?",
      paragraphs: [
        "It may look that way. The dates slid from {2022.arrive} in 2022 to {2024.arrive} in 2024. Then 2025 went back to {2025.arrive}. Five springs cannot show a trend, only a normal range: {arrive.earliest} to {arrive.latest}.",
      ],
      table: {
        caption: "Virginia's Orchard Orioles, spring by spring",
        rowHeader: "Spring of",
        columns: [["First birds", "first"], ["Settled", "arrive"], ["Mostly finished", "leaving"], ["Final reports", "gone"]],
        noteHeader: "Compared with the median",
        rows: [
          { label: "2021", scope: "2021", note: "A day behind in spring, over a week behind in July" },
          { label: "2022", scope: "2022", note: "Two days behind, the latest of the set" },
          { label: "2023", scope: "2023", note: "A day ahead, and first to finish" },
          { label: "2024", scope: "2024", note: "Two days ahead, the earliest of the set" },
          { label: "2025", scope: "2025", note: "Level in spring, slightly short in summer" },
        ],
      },
    },
    {
      heading: "Feeding and planting for Virginia orioles",
      paragraphs: [
        "Aim for {putOut}. A Blue Ridge naturalist's column says Orchard Orioles ignore seed but will drink at a hummingbird feeder, eat orange slices and take a little fruit jelly [5]. Give them a port they can reach from a perch, and dilute the syrup to one part sugar in six parts water [6]. The [nectar tool](/tools/hummingbird-nectar-calculator) does the arithmetic.",
        "Trees matter more than cups. Maryland's natural resources department, writing about the same birds across the Potomac, recommends these [7]:",
      ],
      list: [
        "For fruit: black cherry, blueberry, serviceberry, red mulberry, raspberry and blackberry. Orioles go for the dark ripe ones.",
        "For nests and cover: maples, sycamore, birches, black cherry and oaks.",
        "For caterpillars: leave the tent caterpillars and fall webworms alone if you can stand them. Baltimore Orioles eat both.",
      ],
      after: [
        "On a small lot, choose [Canadian serviceberry](/plants/canadian-serviceberry) or an [elderberry](/plants/american-elderberry) at the sunny edge. In the western counties the atlas finds Orchard Orioles more often around farmland, shrubs and grassland than on forested ridges [2], so a rough corner left unmown is worth more than it looks.",
        "Maryland's advice on hygiene is simple too: swap fruit and jelly every two days and wash the feeder [7]. Pack up around {takeDown}, unless you are hoping for a winter Baltimore.",
      ],
    },
    {
      heading: "Where Virginia stands between South and North",
      paragraphs: [
        "Virginia sits where the balance tips. Cross into Maryland or West Virginia and the Baltimore Oriole becomes the most reported species.",
      ],
      table: {
        caption: "States touching Virginia",
        rowHeader: "State",
        columns: [["Settled", "arrive"], ["Final reports", "gone"]],
        noteHeader: "Main oriole",
        rows: [
          { label: "North Carolina", scope: "@north-carolina", note: "Orchard, five days ahead" },
          { label: "Tennessee", scope: "@tennessee", note: "Orchard, six days ahead" },
          { label: "Kentucky", scope: "@kentucky", note: "Baltimore, a day later" },
          { label: "West Virginia", scope: "@west-virginia", note: "Baltimore, four days later" },
          { label: "Maryland", scope: "@maryland", note: "Baltimore, five days later" },
        ],
      },
    },
  ],
  faqHeading: "Virginia orioles: short answers",
  faq: [
    { question: "Are orioles declining in Virginia?", answer: "Not in a way the surveys can confirm. The atlas reports no statistically significant change for either species since 1966, and neither is listed as a conservation concern in the state [2][3]." },
    { question: "Why is my oriole nest so shallow?", answer: "It likely belongs to an Orchard Oriole. Audubon describes that nest as a hanging basket, less deep than those of some other orioles and woven from grass [8]. A Baltimore Oriole builds a deep pouch." },
    { question: "When do Baltimore Orioles come back to Virginia?", answer: "Numbers climb through the second half of April and are highest in May [1]. Atlas volunteers saw one gathering nest material by April 17 [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Second Virginia Breeding Bird Atlas: Orchard Oriole", url: "https://vabirdatlas.org/species/orchard-oriole/", accessed: READ },
    { id: 3, label: "Second Virginia Breeding Bird Atlas: Baltimore Oriole", url: "https://vabirdatlas.org/species/baltimore-oriole/", accessed: READ },
    { id: 4, label: "South Carolina Department of Natural Resources: South Carolina reports largest number of wintering orioles for sixth year in a row (April 2020)", url: "https://dnr.sc.gov/news/2020/apr/a24_orioles.php", accessed: READ },
    { id: 5, label: "Blue Ridge Country, Birds of the Blue Ridge: Orchard Oriole (Angela Minor)", url: "https://blueridgecountry.com/blogging/birds-of-the-blue-ridge/birds-of-the-blue-orchard-oriole/", accessed: READ },
    { id: 6, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 7, label: "Maryland Department of Natural Resources: Native Animal Profile, Baltimore Oriole (April 2019)", url: "https://news.maryland.gov/dnr/2019/04/23/native-animal-profile-baltimore-oriole/", accessed: READ },
    { id: 8, label: "Audubon Field Guide: Orchard Oriole", url: "https://www.audubon.org/field-guide/bird/orchard-oriole", accessed: READ },
  ],
};
