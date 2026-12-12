import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const alabama: MigrationContent = {
  state: "alabama",
  keyword: "hummingbirds arrive in Alabama",
  title: "When Do Hummingbirds Arrive in Alabama? Gulf to Huntsville",
  description: "Hummingbirds arrive in Alabama about {south.arrive} on the Gulf side and {north.arrive} around Huntsville. Landfall at Fort Morgan, feeder dates and the fall return.",
  h1: "When Do Hummingbirds Arrive in Alabama?",
  image: photo("alabama-hummingbird", "Ruby-throated Hummingbird hovering with wings spread in late September, half a year after hummingbirds arrive in Alabama", "In passage, September 26."),
  intro: [
    "Hummingbirds arrive in Alabama straight off the Gulf of Mexico. Mobile, Dothan and the beaches reach the typical mark on {south.arrive}, Huntsville and the Tennessee Valley on {north.arrive}, and the state average lands on {arrive}. Very few entries in our [state-by-state hummingbird calendar](/migration/hummingbirds) come sooner.",
    "The count behind it is {records} Ruby-throated Hummingbird records, five years' worth [1]. For the definition of typical, see [what our migration dates mean](/migration).",
  ],
  facts: [
    { label: "Gulf side", value: "{south.arrive}" },
    { label: "Tennessee Valley", value: "{north.arrive}" },
    { label: "Last of the passage", value: "{gone}" },
  ],
  sections: [
    {
      heading: "First land after the Gulf",
      paragraphs: [
        "For many birds bound for the eastern United States, Dauphin Island and the Fort Morgan peninsula are the first solid ground in hundreds of miles. State conservation staff describe these undeveloped shores as places to rest and to rebuild drained fat, after journeys that can exceed 1,000 miles [2]. Hummingbirds are in the early wave, together with Louisiana Waterthrushes and Northern Parulas, when azaleas and dogwoods are in bloom [3].",
        "Alabama also has a special claim on hummingbird history. Bob Sargent, an electrician from the state who took up banding and founded the Hummer/Bird Study Group, ran the Fort Morgan station from the 1980s until his death in 2013. A Mississippi State biologist who analyzed his records found that some long-distance migrants now reach the coast earlier in spring than they used to [2]. The danger in that is easy to state: a bird that lands exhausted before there is food may not recover [2].",
      ],
    },
    {
      heading: "Two weeks from the beach to the Tennessee line",
      paragraphs: [
        "From end to end of the state the birds take {days south.arrive north.arrive} days to fill it. Few eastern states show a wider gap. South Alabama has something the north lacks, too: a few Ruby-throats remain through winter there, at seven or eight percent of the spring level, whereas north of 34°N the season starts from zero on {north.first}.",
        "The far end empties first in fall. Huntsville is done by {north.gone}, while the coast goes on feeding late travelers to {south.gone}.",
      ],
      table: {
        caption: "Alabama, bottom and top",
        rowHeader: "Zone",
        columns: [["Arrival", "arrive"], ["Crowd", "peak"], ["Last of the passage", "gone"]],
        noteHeader: "What to do",
        rows: [
          { label: "South of 31.5°N", scope: "south", note: "Nectar up before February ends" },
          { label: "North of 34°N", scope: "north", note: "Nectar up around March 10" },
        ],
      },
    },
    {
      heading: "When hummingbirds arrive in Alabama again: the autumn wave",
      paragraphs: [
        "Because the coast is a bottleneck, the second passage is larger than the first. Ruby-throats contribute {share04} of every 1,000 bird records in April. In August and September they contribute {share08}, about three times as much, and they stay at that height for two full months.",
        "Who are these birds? Researchers working at a Gulf Coast stopover analyzed the chemistry of feathers from young migrants to estimate where each had hatched. They turned out to come from across the breeding range, between 30 and 50 degrees north, with southern birds passing first and those from farther north later [4]. The hummingbird at your feeder in the third week of September may well be Canadian.",
      ],
      curve: {
        title: "Hummingbird passage through Alabama",
        alt: "Curve of Ruby-throated Hummingbirds in Alabama: rising from mid-March, level through spring, doubling in July, on a high plateau through August and September, ending in late October",
        caption: "Records per 1,000 bird records of every species in Alabama, week-long smoothing.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "How an Alabama hummingbird gets through the night",
      paragraphs: [
        "Extension's booklet explains why these birds are always in a hurry. A hummingbird feeds about four times an hour all day long and then has to last until dawn on what it stored. It does so by shutting down: body temperature and pulse drop, and breathing slows to a small fraction of what a sleeping bird its size would normally need [5].",
        "That makes the two ends of the day the best time to watch a feeder, when a bird is either breaking a fast or preparing for one. Fill it in the evening, and the first visitor at daybreak will not find it empty.",
      ],
    },
    {
      heading: "Five Alabama years",
      paragraphs: [
        "Spring arrivals were spread over six days. The day of the largest crowd was not predictable at all: it fell in the second week of August twice and after the middle of September twice.",
      ],
      table: {
        caption: "Ruby-throated Hummingbird, Alabama, by year",
        rowHeader: "Year",
        columns: [["Arrival", "arrive"], ["Crowd", "peak"], ["Last of the passage", "gone"], ["Records", "records"]],
        noteHeader: "Feature",
        rows: [
          { label: "2021", scope: "2021", note: "Late at both ends" },
          { label: "2022", scope: "2022", note: "Late start, two-day-early finish" },
          { label: "2023", scope: "2023", note: "Most records" },
          { label: "2024", scope: "2024", note: "Earliest in and earliest out" },
          { label: "2025", scope: "2025", note: "Average start, latest crowd" },
        ],
      },
    },
    {
      heading: "What to plant between Mobile Bay and Monte Sano",
      paragraphs: [
        "Alabama Cooperative Extension keeps its advice short: red flowers work best, and trumpet vine will bring them in [5]. If you prefer natives throughout, build on three southeastern species that cover the season.",
      ],
      list: [
        "Crossvine, an evergreen-leaning climber of eastern woods, flowers early enough to feed the March arrivals [6].",
        "Red buckeye, native to Alabama, holds its red spikes for about a month in spring [7].",
        "Trumpet creeper blooms in summer, and hummingbirds are its principal pollinators [8].",
      ],
      after: [
        "For September add a wet corner of [cardinal flower](/plants/cardinal-flower). That is the month when an Alabama garden meets the greatest number of hungry strangers.",
      ],
    },
    {
      heading: "Feeders: start sooner than the leaflet says",
      paragraphs: [
        "Extension's leaflet tells readers that feeders usually begin to attract hummingbirds in April or early May [5]. The records show birds well before that, so we suggest {south.putOut} in the south and {north.putOut} in the north. The leaflet is sound on everything else. It recommends rinsing with hot water and vinegar at least weekly, avoiding detergent, and hanging an extra feeder on the far side of the house when the fighting gets out of hand [5].",
        "At the end of the year there is no hurry. Rufous Hummingbirds, a western species, supply about four percent of the state's hummingbird records, and stay well represented in winter. Use the [nectar recipe calculator](/tools/hummingbird-nectar-calculator) to keep winter batches small, and read up on [cleaning a hummingbird feeder](/feeders/hummingbird-feeder).",
      ],
    },
    {
      heading: "The Gulf states in sequence",
      paragraphs: [
        "Mississippi, opposite the middle of the Gulf, is the only one of Alabama's neighbors with an earlier date.",
      ],
      table: {
        caption: "Alabama and those around it",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Last of the passage", "gone"]],
        noteHeader: "Gap",
        rows: [
          { label: "Mississippi", scope: "@mississippi", note: "Four days sooner" },
          { label: "Georgia", scope: "@georgia", note: "Five days later" },
          { label: "Tennessee", scope: "@tennessee", note: "Nineteen days later" },
          { label: "Florida", scope: "@florida", note: "Cannot be dated; birds all winter" },
        ],
      },
    },
  ],
  faqHeading: "Alabama: what people ask",
  faq: [
    { question: "When do hummingbirds reach Birmingham?", answer: "Birmingham lies at 33.5°N, between the two zones above. The statewide date of {arrive} is a fair guess, perhaps a few days early." },
    { question: "Is the rust-colored hummingbird in my Alabama yard a Ruby-throat?", answer: "More likely a Rufous. Extension describes the male as brown on the back, sides and tail with an orange-red throat [5]." },
    { question: "When should an Alabama feeder come down?", answer: "Not before {takeDown}. In Mobile and Baldwin counties you can leave it out until spring." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Outdoor Alabama, Department of Conservation and Natural Resources: bird banding at Fort Morgan, by David Rainer", url: "https://outdooralabama.com/node/2562", accessed: READ },
    { id: 3, label: "Bird Watcher's Digest: Spring Birds of Alabama", url: "https://bwdmagazine.com/?p=22109", accessed: READ },
    { id: 4, label: "Movement Ecology (2018): Temporal migration patterns between natal locations of ruby-throated hummingbirds and their Gulf Coast stopover site (abstract)", url: "https://doi.org/10.1186/s40462-017-0120-2", accessed: READ },
    { id: 5, label: "Alabama Cooperative Extension System, ANR-0716: Hummingbirds in Alabama", url: "https://www.aces.edu/wp-content/uploads/2019/09/ANR-0716.REV_-2.pdf", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Bignonia capreolata", url: "https://plants.ces.ncsu.edu/plants/bignonia-capreolata/", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Aesculus pavia", url: "https://plants.ces.ncsu.edu/plants/aesculus-pavia/", accessed: READ },
    { id: 8, label: "NC State Extension Plant Toolbox: Campsis radicans", url: "https://plants.ces.ncsu.edu/plants/campsis-radicans/", accessed: READ },
  ],
};
