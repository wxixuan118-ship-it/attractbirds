import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const illinois: MigrationContent = {
  state: "illinois",
  keyword: "hummingbirds arrive in Illinois",
  title: "When Do Hummingbirds Arrive in Illinois? Cairo to Chicago",
  description: "Hummingbirds arrive in Illinois about {south.arrive} in the far south and {north.arrive} around Chicago, a gap of {days south.arrive north.arrive} days. Yearly dates, natives and feeder timing.",
  h1: "When Do Hummingbirds Arrive in Illinois?",
  image: photo("illinois-hummingbird", "Ruby-throated Hummingbird hovering at orange tubular flowers in late May, a month after hummingbirds arrive in Illinois", "An Illinois garden, May 30."),
  intro: [
    "Hummingbirds arrive in Illinois twice over, in a sense. Carbondale and the Shawnee Hills have them by {south.arrive}. Chicago, Rockford and the collar counties wait until {north.arrive}. Between those dates lie {days south.arrive north.arrive} days, about what separates entire states elsewhere in the [hummingbird arrival dates for the U.S.](/migration/hummingbirds)",
    "The single statewide figure, {arrive}, is drawn toward Chicago, where most of the {records} Ruby-throated Hummingbird records were made [1]. That tilt is a known limit of our [bird migration dates](/migration), so downstate readers should use the southern row.",
  ],
  facts: [
    { label: "Southern Illinois", value: "{south.arrive}" },
    { label: "Statewide", value: "{arrive}" },
    { label: "Chicago region", value: "{north.arrive}" },
    { label: "Finished", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Four hundred miles of spring",
      paragraphs: [
        "Illinois stretches from the latitude of Virginia to that of Massachusetts. Scouts are regular below the 39th parallel from {south.first}, and more than two weeks go by before they are regular in the north, on {north.first}. The state's Department of Natural Resources gives mid-April for the first spring migrants [2], which matches neither end perfectly and the middle rather well.",
        "Fall levels the difference. The two ends are cleared within {days south.gone north.gone} days of each other, so a southern yard hosts its birds for about three weeks more each year.",
      ],
      table: {
        caption: "Illinois, south and north",
        rowHeader: "Latitude",
        columns: [["Scouts", "first"], ["Arrival", "arrive"], ["Fullest", "peak"], ["Finished", "gone"]],
        noteHeader: "Extent",
        rows: [
          { label: "South of 39°N", scope: "south", note: "Carbondale, Marion, the Metro East" },
          { label: "North of 41.5°N", scope: "north", note: "Chicago, Joliet, Rockford, the Quad Cities" },
        ],
      },
    },
    {
      heading: "Do hummingbirds arrive in Illinois earlier than they used to?",
      paragraphs: [
        "Five years cannot settle that. What they show is a week of variation: {arrive.earliest} at the quick end, in 2025, and {arrive.latest} at the slow end, in 2023. University of Illinois Extension says the birds typically begin to appear in mid to late April but that timing differs between years, and it noted an early showing in spring 2026 [3], after our records stop.",
        "A nearby example shows how far a scout can outrun the rest. An Extension educator for DuPage, Kane and Kendall counties recorded the first northern Illinois sightings of 2023 around April 12 [4]. Yet 2023 turned out to be the slowest spring of the five, and the state as a whole did not reach its mark until {2023.arrive}.",
      ],
      table: {
        caption: "Ruby-throated Hummingbird in Illinois, 2021 to 2025",
        rowHeader: "Year",
        columns: [["Scouts", "first"], ["Arrival", "arrive"], ["Finished", "gone"], ["Records", "records"]],
        noteHeader: "Remark",
        rows: [
          { label: "2021", scope: "2021", note: "Scouts two weeks in front of the rest" },
          { label: "2022", scope: "2022", note: "Two days quicker than the median" },
          { label: "2023", scope: "2023", note: "First scouts, last arrival" },
          { label: "2024", scope: "2024", note: "Wrapped up soonest" },
          { label: "2025", scope: "2025", note: "Best-recorded and quickest" },
        ],
      },
    },
    {
      heading: "Jewelweed time in Cook County",
      paragraphs: [
        "The Chicago Botanic Garden puts the start of the southward movement in August and links it to two native flowers that open just then, jewelweed and cardinal flower. The species is a fairly common nester in Cook County's woods, it adds, and grows more numerous in late summer as northern birds pass through [5].",
        "An Illinois radio naturalist makes the same recommendation from Champaign-Urbana: August and September are among the best months, because birds that bred farther north gather here on the way down [6]. The curve confirms it. The share of records goes from {share05} per 1,000 in May to {share08} in August and is still {share09} in September.",
      ],
      curve: {
        title: "Ruby-throated Hummingbird in Illinois by week",
        alt: "Curve of hummingbirds in Illinois: a hint in mid-April, a rise through May, a twin high at the turn of August and September, nothing after the second week of October",
        caption: "Records per 1,000 bird records in Illinois, seven-day mean, years combined.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Nesting along Illinois rivers and ravines",
      paragraphs: [
        "Ruby-throats breed statewide. The Department of Natural Resources places the season between May and July and lists their habitats as bottomland woods, upland deciduous forest, pines and the southern lowlands [2]. A female finishes her nest in about five days, saddling it on a limb 10 to 20 feet from the ground, and sits on two white eggs for 14 to 16 days [2].",
        "Chicago's botanic garden adds that the young stay put for roughly another 20 days while she brings them insects [5]. From first egg to first flight is therefore about five weeks, which is why Illinois feeders fall silent in June and come alive again in the second half of July.",
      ],
    },
    {
      heading: "A prairie-state planting list",
      paragraphs: [
        "Hummingbirds find flowers by sight, not smell, so Extension advises grouping plants and aiming for something in bloom from spring to fall [3]. These suit Illinois gardens:",
      ],
      list: [
        "Columbine for spring and bee balm for summer, the two perennials recommended on the state's public radio [6].",
        "Royal catchfly, a red prairie native that Extension singles out [3].",
        "Blazing star, which is purple, not red, and visited all the same [3].",
        "Jewelweed and cardinal flower for August, both native to northern Illinois [5].",
        "Trumpet vine, with scarlet flowers three inches long, where you have a sturdy post [6].",
      ],
      after: [
        "If space allows only a pot on a balcony, Extension mentions flowering tobacco among annuals that draw them [3]. For a permanent bed start with [wild bergamot](/plants/wild-bergamot), a close relative of bee balm.",
      ],
    },
    {
      heading: "When to fill and when to fold an Illinois feeder",
      paragraphs: [
        "Southern Illinois should be ready by {south.putOut}, Chicago by {north.putOut}. In hot spells above 80 degrees, change the nectar more often than every few days, as Extension suggests [4]. The season closes on {south.takeDown} and {north.takeDown} respectively.",
        "Half of a Ruby-throat's diet is insects, much of it caught from an open perch [6]. Leave a dead twig or two near the feeder and you will see them launch from it. The flight south can run to 2,000 miles, 500 of them without a stop across the Gulf [6], so every insect and every refill in September counts. For the rest, see the [hummingbird nectar calculator](/tools/hummingbird-nectar-calculator) and our page on [choosing a hummingbird feeder](/feeders/hummingbird-feeder).",
      ],
    },
    {
      heading: "Illinois and its five neighbors",
      paragraphs: [
        "Every border tells the same story. South is early, north is late, and Indiana keeps pace.",
      ],
      table: {
        caption: "The states around Illinois",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Finished", "gone"]],
        noteHeader: "Against the Illinois median",
        rows: [
          { label: "Kentucky", scope: "@kentucky", note: "Nearly two weeks before" },
          { label: "Missouri", scope: "@missouri", note: "Ten days before" },
          { label: "Indiana", scope: "@indiana", note: "A day before" },
          { label: "Iowa", scope: "@iowa", note: "Three days after" },
          { label: "Wisconsin", scope: "@wisconsin", note: "A week after" },
        ],
      },
    },
  ],
  faqHeading: "Illinois hummingbirds: questions and answers",
  faq: [
    { question: "When will I see hummingbirds in Chicago?", answer: "From {north.first} if you are lucky, from about {north.arrive} if you are typical. Look again in late August, when far more are about." },
    { question: "What is the date for Springfield and Peoria?", answer: "Both are in the belt we did not break out. Interpolating between south and north gives roughly April 20, but treat that as an estimate." },
    { question: "Might I see a different species in Illinois?", answer: "It is very unlikely. Extension asks anyone who does to photograph it and report it, for example on iNaturalist [4]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Illinois Department of Natural Resources: ruby-throated hummingbird", url: "https://dnr.illinois.gov/education/wildaboutpages/wildaboutbirds/wildaboutbirdsswifts/wabrubythroatedhummingbird.html", accessed: READ },
    { id: 3, label: "University of Illinois Extension, Good Growing: More than feeders, attracting hummingbirds to your landscape (April 2026)", url: "https://extension.illinois.edu/blogs/good-growing/2026-04-10-more-feeders-attracting-hummingbirds-your-landscape", accessed: READ },
    { id: 4, label: "University of Illinois Extension, Over the Garden Fence: Hummingbirds are on the move (March 2024)", url: "https://extension.illinois.edu/blogs/over-garden-fence/2024-03-11-hummingbirds-are-move", accessed: READ },
    { id: 5, label: "Chicago Botanic Garden: Ruby-throated hummingbird migration begins", url: "https://www.chicagobotanic.org/blog/wildlife/ruby-throated-hummingbird-migration-begins", accessed: READ },
    { id: 6, label: "Illinois Public Media, Environmental Almanac: Appreciating hummingbirds in Illinois", url: "https://will.illinois.edu/environmentalalmanac/program/appreciating-hummingbirds-in-illinois", accessed: READ },
  ],
};
