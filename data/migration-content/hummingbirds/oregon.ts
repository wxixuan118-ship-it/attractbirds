import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const oregon: MigrationContent = {
  state: "oregon",
  keyword: "hummingbirds arrive in Oregon",
  title: "When Do Hummingbirds Arrive in Oregon? Rufous and Anna's",
  description: "Rufous hummingbirds arrive in Oregon around {arrive}, the earliest date on our 50-state list, and east of the Cascades by {east.arrive}. Anna's stays all winter.",
  h1: "When Do Hummingbirds Arrive in Oregon?",
  image: photo("oregon-hummingbird", "Male Rufous Hummingbird with spread wings among willow catkins on March 18, three weeks after Rufous hummingbirds arrive in Oregon", "A male among willow catkins, March 18."),
  intro: [
    "Migrant hummingbirds arrive in Oregon before February is out. Rufous Hummingbirds pass the typical mark on {arrive}, the earliest of any state in our [national hummingbird arrival dates](/migration/hummingbirds), although Bend and the rest of the dry side wait until {east.arrive}. The Anna's at your window has been there since last year.",
    "The calculation uses {records} Rufous reports from 2021 to 2025 [1]. Anna's reports, five times as many, are set aside, because a bird that winters cannot be given an arrival under [our rules for migration dates](/migration).",
  ],
  facts: [
    { label: "Rufous, Portland and the coast", value: "{west.arrive}" },
    { label: "Rufous, Bend and the east", value: "{east.arrive}" },
    { label: "Last Rufous", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Why hummingbirds arrive in Oregon in February",
      paragraphs: [
        "The Rufous is on its way to the far north and starts early. Audubon notes that the migrants come up the Pacific side and reach Oregon by the end of February, bound for breeding grounds as distant as coastal Alaska [2]. First arrivals in the records are regular from {first}.",
        "The Cascades then split the state. Inland the species needs another {days west.arrive east.arrive} days, because spring east of the mountains comes later and the main stream of birds hugs the coast. The state wildlife department calls the Rufous a common migrant and breeder over most of western Oregon, above all in forest [3].",
      ],
      table: {
        caption: "Rufous Hummingbird on each side of Oregon's Cascades",
        rowHeader: "Side of the mountains",
        columns: [["First arrivals", "first"], ["Typical", "arrive"], ["Peak share", "peak"], ["Last", "gone"]],
        noteHeader: "Includes",
        rows: [
          { label: "Wet side", scope: "west", note: "Portland, Eugene, Medford, the whole coast" },
          { label: "Dry side", scope: "east", note: "Bend, Baker City, the Blue and Wallowa Mountains" },
        ],
      },
    },
    {
      heading: "Two humps in one season",
      paragraphs: [
        "Look at the curve and you will see that Oregon has two Rufous seasons, not one. The first peaks in April at {share04} per 1,000 bird reports, when northbound birds and local breeders overlap. May is quieter at {share05}. A second and slightly higher hump follows in July, {share07} per 1,000, most likely as birds that nested farther north come back through the mountains.",
        "Which hump is taller varies. In 2023 spring won, with the top on {2023.peak}; in the other four years it was summer. That is why the peak date in the table jumps about so much.",
      ],
      curve: {
        title: "Rufous Hummingbird in Oregon, spring hump and summer hump",
        alt: "Curve of Rufous hummingbirds in Oregon with two humps, one in April and a slightly higher one from mid-July to mid-August, ending in mid-September",
        caption: "Rufous reports for every 1,000 bird reports in Oregon, one-week mean, 2021–2025.",
        species: ["rufous-hummingbird"],
      },
      table: {
        caption: "Rufous Hummingbird dates in Oregon",
        rowHeader: "Year",
        columns: [["First arrivals", "first"], ["Typical", "arrive"], ["Peak share", "peak"], ["Last", "gone"]],
        noteHeader: "Explanation",
        rows: [
          { label: "2021", scope: "2021", note: "Close to the median on every count" },
          { label: "2022", scope: "2022", note: "First arrivals on the eve of Valentine's Day" },
          { label: "2023", scope: "2023", note: "Slowest spring, yet the spring hump won" },
          { label: "2024", scope: "2024", note: "One day quicker than the median" },
          { label: "2025", scope: "2025", note: "Quickest start and longest stay" },
        ],
      },
    },
    {
      heading: "Anna's: nesting while the Rufous is still in Mexico",
      paragraphs: [
        "Four of every five hummingbird reports in Oregon concern Anna's. It is the only species regularly found in the state in winter, and it gets through short days, scarce food and hard cold spells to do so [3]. A newcomer from southern California, it has spread north over recent decades and is now an everyday bird in Portland [4].",
        "Its calendar is upside down by eastern standards. In the Willamette Valley Anna's build their nests in late January and early February [4]. By the time the first Rufous of the year looks for a perch, a Portland Anna's may be sitting on eggs. The two do not get along. The Rufous, although smaller, is often seen driving Anna's off a feeder [4]. Volunteers follow the nesting closely; one walks the same trail at Portland's Oaks Bottom refuge three times a week and reports her nest counts to the city every year [4].",
      ],
    },
    {
      heading: "Five more species, and where to look",
      paragraphs: [
        "Oregon's wildlife department lists seven hummingbirds for the state [3]. Beyond Anna's and Rufous these are the ones to plan a trip around:",
      ],
      list: [
        "Calliope: a common summer resident of the Blue Mountains, the Wallowas and other high ranges east of the Cascade summit [3].",
        "Black-chinned: canyons, juniper country and streamsides of eastern Oregon, local and nowhere abundant [3].",
        "Allen's: spring and summer on the southern coast, as far north as Bandon [3]. It differs only subtly from the Rufous.",
        "Broad-tailed: reported each summer at the state's eastern edge, with breeding not yet proved [3].",
        "Costa's: a rarity, with some males lingering all year in the Rogue Valley [3].",
      ],
    },
    {
      heading: "What blooms when the Rufous lands",
      paragraphs: [
        "Not much, so each plant counts. Red-flowering currant is the Northwest's classic answer. Oregon State University's plant database has it blooming in early spring in hanging clusters of ten to thirty flowers, on a shrub eight to ten feet tall [5]. Local bird-shop owner John Rakestraw recommends it among early bloomers too, and puts native plants ahead of feeders altogether [4].",
        "Willow is an overlooked second. The male in our photograph was working the catkins on March 18. For follow-up plant orange honeysuckle, a native vine that climbs through open woods on both sides of the Cascades and is pollinated partly by hummingbirds [6], and penstemon, another of Rakestraw's choices [4].",
      ],
    },
    {
      heading: "Feeding through an Oregon year",
      paragraphs: [
        "West of the mountains the practical answer is never to stop. If you feed only migrants, {west.putOut} is the opening date. In Bend or Baker City wait for {east.putOut} and finish around {east.takeDown}. The state advises against commercial mixes that contain red dye [3].",
        "With Anna's already in possession, a newly arrived Rufous will start a war. Hang two feeders on opposite sides of the house. The [nectar calculator](/tools/hummingbird-nectar-calculator) keeps winter batches small, and the [hummingbird feeder guide](/feeders/hummingbird-feeder) deals with cleaning, which matters as much in the rain as in the heat.",
      ],
    },
    {
      heading: "Up, down and across from Oregon",
      paragraphs: [
        "The Rufous links Oregon with the north. To the south and east other species set the date.",
      ],
      table: {
        caption: "Oregon's neighbors and the end of the line",
        rowHeader: "State",
        columns: [["Typical", "arrive"], ["Last", "gone"]],
        noteHeader: "Species behind the date",
        rows: [
          { label: "Washington", scope: "@washington", note: "Rufous, seven days after Oregon" },
          { label: "Alaska", scope: "@alaska", note: "Rufous, about five weeks after" },
          { label: "Nevada", scope: "@nevada", note: "Black-chinned" },
          { label: "Idaho", scope: "@idaho", note: "Black-chinned" },
          { label: "California", scope: "@california", note: "None: residents dominate" },
        ],
      },
    },
  ],
  faqHeading: "Oregon hummingbird questions",
  faq: [
    { question: "When do Rufous Hummingbirds reach Portland?", answer: "The first come in the second half of February and the typical date for western Oregon is {west.arrive}. A local almanac simply says March [7], which is when most people notice them." },
    { question: "Should I bring my feeder in when it snows in Eugene?", answer: "Bring it in at night if it would freeze, and put it back at daybreak. Anna's stays through the winter and will be waiting." },
    { question: "When do Rufous Hummingbirds leave Oregon?", answer: "Nine tenths of the season is past by {leaving} and the last regular reports are about {gone}." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Audubon: When to Expect Hummingbirds at Your Feeders and Flowers This Spring", url: "https://www.audubon.org/news/when-expect-hummingbirds-your-yard-spring", accessed: READ },
    { id: 3, label: "Oregon Department of Fish and Wildlife: Hummingbirds", url: "https://myodfw.com/wildlife-viewing/species/hummingbirds", accessed: READ },
    { id: 4, label: "Courthouse News Service: The hummingbird keepers of Portland, Oregon", url: "https://courthousenews.com/the-hummingbird-keepers-of-portland-oregon/", accessed: READ },
    { id: 5, label: "Oregon State University Landscape Plants: Ribes sanguineum", url: "https://landscapeplants.oregonstate.edu/plants/ribes-sanguineum", accessed: READ },
    { id: 6, label: "Burke Herbarium Image Collection, University of Washington: Lonicera ciliosa", url: "https://burkeherbarium.org/imagecollection/taxon.php?Taxon=Lonicera%20ciliosa", accessed: READ },
    { id: 7, label: "City Cast Portland, Urban Almanac: Rufous Hummingbirds arrive in Portland in March", url: "https://portland.citycast.fm/urban-almanac/rufous-hummingbird-arrive-in-portland-in-march", accessed: READ },
  ],
};
