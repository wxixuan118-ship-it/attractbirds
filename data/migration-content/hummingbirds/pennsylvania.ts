import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const pennsylvania: MigrationContent = {
  state: "pennsylvania",
  keyword: "hummingbirds arrive in Pennsylvania",
  title: "When Do Hummingbirds Arrive in Pennsylvania? PA Dates",
  description: "Hummingbirds arrive in Pennsylvania about {arrive}: {southeast.arrive} around Philadelphia, {north.arrive} in the northern tier. Five years of dates and columbine timing.",
  h1: "When Do Hummingbirds Arrive in Pennsylvania?",
  image: photo("pennsylvania-hummingbird", "Ruby-throated Hummingbird at scarlet bee balm in Philadelphia, three months after hummingbirds arrive in Pennsylvania", "Bee balm at John Heinz National Wildlife Refuge, Philadelphia, July 27."),
  intro: [
    "Hummingbirds arrive in Pennsylvania during the third and fourth weeks of April. Philadelphia and Lancaster see them first, on about {southeast.arrive}; Erie, Bradford and the Poconos follow near {north.arrive}; taken as a whole the commonwealth comes out at {arrive}. Neighbors can be checked in the [hummingbird arrival table for all states](/migration/hummingbirds).",
    "We counted {records} Ruby-throated Hummingbird checklist entries from 2021 to 2025 [1] and treated them as set out under [bird migration dates and method](/migration). In five years the typical date stayed between {arrive.earliest} and {arrive.latest}.",
  ],
  facts: [
    { label: "Southeast PA", value: "{southeast.arrive}" },
    { label: "Northern PA", value: "{north.arrive}" },
    { label: "Summer maximum", value: "{peak}" },
    { label: "Over by", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Why hummingbirds arrive in Pennsylvania before May 1",
      paragraphs: [
        "The Game Commission has long told the public to think of May 1. In a 2020 notice it called that the usual arrival, while allowing that a few brave individuals cross the Mason-Dixon line well ahead of it, and that cold fronts sometimes push them back south [2]. Its species profile widens the window to late April and May, males leading by one or two weeks [3].",
        "Our date falls a week or more earlier because it marks something different: the point at which reports begin a steady climb, not the point at which most yards have a bird. If yours is typical, expect the first visit in the last days of April, and treat anything before {first} as luck.",
      ],
      table: {
        caption: "Southeast against north, medians for five years",
        rowHeader: "Corner",
        columns: [["Pioneers", "first"], ["Arrival", "arrive"], ["Summer maximum", "peak"], ["Over by", "gone"]],
        noteHeader: "Counties in it",
        rows: [
          { label: "Southeast", scope: "southeast", note: "Philadelphia, Bucks, Chester, Lancaster" },
          { label: "North", scope: "north", note: "Erie, Bradford, Scranton, the Poconos" },
        ],
      },
    },
    {
      heading: "Follow the columbine",
      paragraphs: [
        "State biologists have noticed that the birds and wild columbine keep the same appointment. The Commission says arrival seems to coincide with the plant coming into flower, though it suspects that flying insects and running sap matter just as much [3]. Penn State Extension generalizes the point: the species moves north behind the early bloomers, azalea, rhododendron and columbine among them, and gets to Pennsylvania from the middle of April to the beginning of May [4].",
        "That gives you a field test that needs no calendar. When the first red-and-yellow columbine opens on a rocky bank near you, put the feeder out that day. Extension gives exactly this advice, saying feeders belong outside as soon as spring's first flowers appear [4].",
      ],
    },
    {
      heading: "A summer of quarter-acre kingdoms",
      paragraphs: [
        "Each male claims a patch of roughly a quarter of an acre and drives off all comers, females included. Where food is plentiful two of them may tolerate a gap of only 50 feet [3]. The female works alone from May through July, usually 10 to 40 feet up a deciduous tree, often with a stream, trail or dirt road underneath [3].",
        "The reports trace the result. Ruby-throats supply {share05} of every 1,000 bird entries in May, {share07} in July and {share08} in August, when fledglings and travelers from New York and New England arrive in the same gardens.",
      ],
      curve: {
        title: "Pennsylvania's Ruby-throated Hummingbird season",
        alt: "Line showing when hummingbirds arrive in Pennsylvania: nothing before mid-April, a gradual climb to a late-August high and a quick end in September",
        caption: "Entries per 1,000 bird entries in Pennsylvania, one-week average, 2021 to 2025.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Nineteen plants that depend on them",
      paragraphs: [
        "Penn State counts at least 19 native species in the Northeast that rely chiefly on hummingbirds for pollination [4]. The Game Commission adds that the birds have been seen taking nectar at more than 30 kinds of flower in all [3]. For a Pennsylvania border that earns its space, choose from both lists:",
      ],
      list: [
        "To greet them: wild columbine, the plant their arrival is tied to [3], and fly honeysuckle [4].",
        "For June and July: bee balm, as in our photograph, with wild bergamot for drier soil [3].",
        "For the August rush: trumpet creeper on a strong support, and spotted jewelweed or cardinal flower where the ground stays damp [3].",
      ],
      after: [
        "Extension advises planting in clumps, since a large block of color is easier to spot from the air, and keeping something in flower from May into early September [4].",
      ],
    },
    {
      heading: "Reading five Pennsylvania springs",
      paragraphs: [
        "The oddity is 2023. It produced the earliest pioneers of the period, on {2023.first}, and then nothing to match: the main body was slower than usual, and the last birds hung on a week past the norm. An early sighting on the neighborhood forum is therefore not a forecast. Nor does a cold April doom the birds that came too soon. On a freezing night a Ruby-throat fluffs its feathers, points its bill upward and can let its temperature and metabolism sink until morning, which is how it survives a cold snap without starving [3].",
      ],
      table: {
        caption: "Pennsylvania by year",
        rowHeader: "Year",
        columns: [["Pioneers", "first"], ["Arrival", "arrive"], ["Summer maximum", "peak"], ["Over by", "gone"]],
        noteHeader: "Note",
        rows: [
          { label: "2021", scope: "2021", note: "Slowest arrival of the five" },
          { label: "2022", scope: "2022", note: "A day early, otherwise average" },
          { label: "2023", scope: "2023", note: "Early pioneers, late finish" },
          { label: "2024", scope: "2024", note: "Median arrival, drawn-out close" },
          { label: "2025", scope: "2025", note: "Quickest arrival" },
        ],
      },
    },
    {
      heading: "Hanging and taking down a feeder in Pennsylvania",
      paragraphs: [
        "Aim for {southeast.putOut} in the Philadelphia suburbs and {north.putOut} above Interstate 80. Returning males go straight to the spot where last year's bottle hung, a Game Commission educator reports, and then fight to own it [2]. He also once came home to find honeybees so thick on the feeder that no hummingbird would challenge them [2], a reason to buy one with bee guards.",
        "Quantities are easy to get right with the [nectar calculator for hummingbirds](/tools/hummingbird-nectar-calculator), and cleaning is covered in our [hummingbird feeder guide](/feeders/hummingbird-feeder). Leave the last bottle up until {takeDown}.",
      ],
    },
    {
      heading: "The Mid-Atlantic line-up",
      paragraphs: [
        "Spring comes up the Chesapeake and the Delaware before it reaches the Alleghenies, and the birds do as well.",
      ],
      table: {
        caption: "States that touch Pennsylvania",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Over by", "gone"]],
        noteHeader: "Set beside Pennsylvania",
        rows: [
          { label: "West Virginia", scope: "@west-virginia", note: "Seven days in front" },
          { label: "Maryland", scope: "@maryland", note: "Six days in front and a week longer" },
          { label: "New Jersey", scope: "@new-jersey", note: "Four days in front, same finish" },
          { label: "Ohio", scope: "@ohio", note: "Two days behind" },
          { label: "New York", scope: "@new-york", note: "Five days behind" },
        ],
      },
    },
  ],
  faqHeading: "Pennsylvania hummingbird questions",
  faq: [
    { question: "When do hummingbirds leave Pennsylvania?", answer: "Nine tenths of the activity is behind us by {leaving}. The north is empty by {north.gone}, the southeast by {southeast.gone}." },
    { question: "Is mid-April too early for a feeder in Pittsburgh?", answer: "No. Pioneers appear statewide from {first}, and Penn State's rule is to start with the first spring flowers [4]. Just change the nectar even if nobody has touched it." },
    { question: "Where do Pennsylvania hummingbirds build their nests?", answer: "Near the tip of a branch that slopes downward, most often in woodland. The cup is about two inches wide, tied on with spider silk and shingled with lichen [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Pennsylvania Game Commission: Incoming Hummingbirds Will Brighten Homelife (April 2020)", url: "https://www.pa.gov/agencies/pgc/newsroom/incoming-hummingbirds-will-brighten-homelife", accessed: READ },
    { id: 3, label: "Pennsylvania Game Commission: Hummingbirds species profile", url: "https://www.pa.gov/agencies/pgc/wildlife/discover-pa-wildlife/hummingbirds", accessed: READ },
    { id: 4, label: "Penn State Extension: Attracting Hummingbirds", url: "https://extension.psu.edu/attracting-hummingbirds", accessed: READ },
  ],
};
