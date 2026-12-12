import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const washington: MigrationContent = {
  state: "washington",
  keyword: "hummingbirds arrive in Washington",
  title: "When Do Hummingbirds Arrive in Washington State? Key Dates",
  description: "Rufous hummingbirds arrive in Washington around {west.arrive} west of the Cascades and {east.arrive} east of them, then leave by early September. Anna's stays all winter.",
  h1: "When Do Hummingbirds Arrive in Washington State?",
  image: photo("washington-hummingbird", "Rufous Hummingbird at red bee balm in Enumclaw, four months after Rufous hummingbirds arrive in Washington", "Garden bee balm in Enumclaw, July 8."),
  intro: [
    "Rufous hummingbirds arrive in Washington while it still feels like winter. Their typical date on the wet side of the mountains is {west.arrive}; on the dry side it is {east.arrive}, a whole month later. The Anna's Hummingbird at your January feeder does not count as an arrival, because it never went away. Among all [states and their hummingbird arrival dates](/migration/hummingbirds), only Oregon's comes sooner.",
    "Both statements come out of one body of evidence, the {records} Rufous reports and the far larger number of Anna's reports that Washington birders made from 2021 to 2025 [1]. The calculation, shared by all our [migration dates for backyard birds](/migration), sets aside whatever was present all winter.",
  ],
  facts: [
    { label: "Rufous, west side", value: "{west.arrive}" },
    { label: "Rufous, east side", value: "{east.arrive}" },
    { label: "Rufous depart", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Hummingbirds arrive in Washington on both sides, a month apart",
      paragraphs: [
        "BirdWeb, the Seattle-based guide to the state's birds, explains the sequence simply: Rufous travel up the Pacific coast, so they are seen on the outer shore before anyone inland has one, reaching the state between late February and early March [2]. Our first sustained reports, on {west.first}, agree.",
        "East of 121°W the story starts on {east.first}. The species is choosier there too. It keeps to moister, higher ground, normally from the Ponderosa pine belt upward, though some nest in towns of the Columbia Basin [2]. Wenatchee and Spokane gardeners who hang nectar in February on the strength of a Seattle headline will wait six weeks.",
      ],
      table: {
        caption: "Rufous Hummingbird either side of the Cascade crest",
        rowHeader: "Side",
        columns: [["Earliest", "first"], ["Typical date", "arrive"], ["Nine tenths over", "leaving"], ["Last", "gone"]],
        noteHeader: "Sample and setting",
        rows: [
          { label: "West of 122°W", scope: "west", note: "{west.records} reports, Puget Sound to the ocean" },
          { label: "East of 121°W", scope: "east", note: "{east.records} reports, from the east slope to Idaho" },
        ],
      },
    },
    {
      heading: "Currant, salmonberry, hummingbird",
      paragraphs: [
        "Arrival on the west side coincides with two native shrubs coming into bloom, red-flowering currant and salmonberry [2]. A naturalist who fed Rufous for twenty-two years on a small island in Puget Sound timed hers to the spring equinox, just as the first salmonberry flowers opened [3].",
        "Where those plants grow also maps where the birds come first. The University of Washington's Burke Herbarium records red-flowering currant chiefly west of the Cascade crest, in open to wooded valleys and lower mountains [4], and salmonberry in moist lowland woods and swamps, again mostly on that side [5].",
      ],
      list: [
        "For late February and March: red-flowering currant, an upright shrub one to three meters tall [4].",
        "For wet corners: salmonberry, which forms thickets, so give it room [5].",
        "For both sides of the mountains: orange honeysuckle, a twining vine that can climb six meters through open woods [6].",
        "For dry eastern sites: scarlet gilia, red, narrow-tubed and listed by the herbarium as pollinated by hummingbirds [7].",
      ],
    },
    {
      heading: "They leave while it is still summer",
      paragraphs: [
        "This is the part that catches people out. Male Rufous quit the breeding grounds in June and July for flowers higher up, and females with young go between late July and September, most of them in August [2]. In our curve nine tenths of the season is behind us by {leaving}, and the last regular reports come around {gone}. Labor Day, not Halloween, is the end of Rufous season.",
        "Measured against all birds, Rufous make up {share04} in every 1,000 Washington reports in April and {share05} in May, slip to {share08} in August and to under one in September.",
      ],
      curve: {
        title: "Rufous Hummingbird in Washington State",
        alt: "Curve of Rufous hummingbirds in Washington: a steep rise in March, a high plateau from April to June, a fall through July and August and none after early September",
        caption: "Rufous reports per 1,000 bird reports in Washington; smoothed, mean of five years.",
        species: ["rufous-hummingbird"],
      },
      after: [
        "After that, any hummingbird in the yard is very probably an Anna's. The changeover is easy to miss, since numbers at the feeder may hardly alter while the cast does.",
      ],
    },
    {
      heading: "Anna's, the hummingbird that moved in",
      paragraphs: [
        "Nearly four of every five hummingbird reports in the state are now of Anna's, and its midwinter level is about three quarters of its spring level [1]. It was not always so. Once confined to western California, the species spread north as far as British Columbia, an expansion credited to feeders and exotic garden flowers, perhaps with help from the climate. The first Washington nest was found in Tacoma in 1976 [8].",
        "BirdWeb is frank about what remains unknown: nobody has shown whether the Anna's seen in January is the same one seen in June [8]. If you feed them, keep going through freezing weather, when a thawed bottle matters most.",
        "A third species belongs to the mountains. The Calliope, smaller than any other bird nesting north of Mexico, returns from central Mexico between late April and the middle of May, and is best looked for in flowering meadows and open pine forest on the east side [9].",
      ],
    },
    {
      heading: "Not every March is alike",
      paragraphs: [
        "Compared with the East, Washington's arrival date is restless. From {arrive.earliest} to {arrive.latest} is a spread of two weeks, double what Ohio or Michigan showed over the same years.",
      ],
      table: {
        caption: "Rufous Hummingbird, Washington, 2021–2025",
        rowHeader: "Year",
        columns: [["Earliest", "first"], ["Typical date", "arrive"], ["Last", "gone"], ["Reports", "records"]],
        noteHeader: "Summary",
        rows: [
          { label: "2021", scope: "2021", note: "Finished before August was out" },
          { label: "2022", scope: "2022", note: "Earliest scouts, biggest sample" },
          { label: "2023", scope: "2023", note: "No real start until {2023.first}" },
          { label: "2024", scope: "2024", note: "Latest finish, by a single day" },
          { label: "2025", scope: "2025", note: "Soonest to settle" },
        ],
      },
    },
    {
      heading: "Feeder strategy for each side",
      paragraphs: [
        "West of the mountains a feeder can stay out twelve months a year for Anna's; just be sure it is fresh by {west.putOut}, when Rufous scouts are due. Put up more than one. The Puget Sound naturalist ended with nine, spread around the house, because males defend a single feeder so fiercely that others cannot eat [3].",
        "East of them, {east.putOut} to {east.takeDown} spans the Rufous season and most of the Calliope's. Read up on [hummingbird nectar and feeder hygiene](/migration/hummingbirds) before you start.",
      ],
    },
    {
      heading: "Up and down the Pacific coast",
      paragraphs: [
        "A line from Oregon to Alaska traces the same birds on one journey. At its far end the Rufous nests farther north than any other hummingbird [2].",
      ],
      table: {
        caption: "Where Washington falls in the sequence",
        rowHeader: "State",
        columns: [["Typical date", "arrive"], ["Last", "gone"]],
        noteHeader: "Main migrant",
        rows: [
          { label: "Oregon", scope: "@oregon", note: "Rufous, a week sooner" },
          { label: "Idaho", scope: "@idaho", note: "Black-chinned; its Rufous come in mid-April" },
          { label: "Alaska", scope: "@alaska", note: "Rufous, not quite four weeks later" },
        ],
      },
    },
  ],
  faqHeading: "Washington hummingbirds, answered",
  faq: [
    { question: "Should I take my Seattle feeder down for winter?", answer: "No. Anna's Hummingbirds use it all year, and Christmas Bird Counts find them throughout western Washington [8]. Bring the bottle in on freezing nights and return it at first light." },
    { question: "How can I tell a Rufous from an Anna's?", answer: "Look at the back and flanks. A male Rufous is orange-brown almost all over, and a female shows rusty sides and tail base [2]. Anna's is bronze-green above and gray below, the male with a fully red head [8]." },
    { question: "Have the Rufous gone for good when they vanish in July?", answer: "For this year, probably. Males move to higher elevations first and then turn south [2], so try a mountain meadow instead." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "BirdWeb, Birds Connect Seattle: Rufous Hummingbird", url: "https://www.birdweb.org/birdweb/bird/rufous_hummingbird", accessed: READ },
    { id: 3, label: "National Wildlife Federation blog: Ruhu's return to the Pacific Northwest (April 2012)", url: "https://blog.nwf.org/2012/04/ruhus-return-to-the-pacific-northwest/", accessed: READ },
    { id: 4, label: "Burke Herbarium Image Collection, University of Washington: Ribes sanguineum", url: "https://burkeherbarium.org/imagecollection/taxon.php?Taxon=Ribes%20sanguineum", accessed: READ },
    { id: 5, label: "Burke Herbarium Image Collection: Rubus spectabilis", url: "https://burkeherbarium.org/imagecollection/taxon.php?Taxon=Rubus%20spectabilis", accessed: READ },
    { id: 6, label: "Burke Herbarium Image Collection: Lonicera ciliosa", url: "https://burkeherbarium.org/imagecollection/taxon.php?Taxon=Lonicera%20ciliosa", accessed: READ },
    { id: 7, label: "Burke Herbarium Image Collection: Ipomopsis aggregata", url: "https://burkeherbarium.org/imagecollection/taxon.php?Taxon=Ipomopsis%20aggregata", accessed: READ },
    { id: 8, label: "BirdWeb, Birds Connect Seattle: Anna's Hummingbird", url: "https://www.birdweb.org/birdweb/bird/annas_hummingbird", accessed: READ },
    { id: 9, label: "BirdWeb, Birds Connect Seattle: Calliope Hummingbird", url: "https://www.birdweb.org/birdweb/bird/calliope_hummingbird", accessed: READ },
  ],
};
