import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const indiana: MigrationContent = {
  state: "indiana",
  keyword: "orioles arrive in Indiana",
  title: "When Do Orioles Arrive in Indiana? South and North Dates",
  description: "Baltimore orioles arrive in Indiana near {arrive}, a week sooner by the Ohio River than by Lake Michigan. When to hang oranges and when birds go.",
  h1: "When Do Orioles Arrive in Indiana?",
  image: photo("indiana-oriole", "Male Baltimore Oriole leaning over a suet cage in late April, soon after orioles arrive in Indiana", "A male Baltimore Oriole at a suet cage in Morgan County, Indiana, April 29."),
  intro: [
    "Hoosiers can plan on {arrive}. That is the median day on which Baltimore orioles arrive in Indiana in regular numbers, with the south a few days ahead and the Lake Michigan counties a little behind. The less familiar Orchard Oriole beats it by {days orchard-oriole.arrive arrive} days. To see what neighbors farther off can expect, use the [oriole dates for every state](/migration/orioles).",
    "Indiana is well covered. Five years produced {records} Baltimore and {orchard-oriole.records} Orchard Oriole reports [1], enough to split the state in two and still trust the answer. Our [spring and fall migration guide](/migration) gives the rules we applied.",
  ],
  facts: [
    { label: "Evansville side", value: "{south.arrive}" },
    { label: "Whole state", value: "{arrive}" },
    { label: "South Bend side", value: "{north.arrive}" },
    { label: "Busiest day", value: "{peak}" },
  ],
  sections: [
    {
      heading: "From the Ohio River to the Dunes in a week",
      paragraphs: [
        "Below 39°N, around Evansville and New Albany, Baltimore Orioles are in by {south.arrive}. Above 41°N, in South Bend, Fort Wayne and the Dunes, it takes until {north.arrive}. Indianapolis lies between the two lines, so the statewide date is the sensible one to use there.",
        "The south also keeps its birds longer, by about a week. That gives an oriole watcher near the river roughly two more weeks of season than one near the lake.",
      ],
      table: {
        caption: "Baltimore Oriole season at the two ends of Indiana",
        rowHeader: "Part of Indiana",
        columns: [["Advance birds", "first"], ["Arrived", "arrive"], ["On the way out", "leaving"], ["Season closed", "gone"]],
        noteHeader: "Hang the orange by",
        rows: [
          { label: "South of 39°N", scope: "south", note: "{south.putOut}" },
          { label: "North of 41°N", scope: "north", note: "{north.putOut}" },
        ],
      },
    },
    {
      heading: "Do your orioles arrive in Indiana to stay, or only to refuel?",
      paragraphs: [
        "Both happen, and the first half of May mixes them together. Reports top out around {peak}. An Indianapolis bird-supply store describes the local passage as a window of three to four weeks, after which a small number stay in suitable habitat to raise young [2].",
        "The data agrees with the outline. In May the Baltimore Oriole supplies {share05} of every 1,000 Indiana bird reports. June keeps {share06} and July only {share07}. August rises again to {share08}, once nesting is over and the young can fly, and by September almost nothing is left.",
        "A yard can matter a great deal to the birds that are only passing. Purdue Extension sorts migration stops into full-service hotels, convenience stores and fire escapes, and says backyard trees can serve as either of the last two when better habitat is scarce. The Baltimore Oriole is among the species it pictures [3].",
      ],
      curve: {
        title: "Indiana's orioles from April to September",
        alt: "Chart of when orioles arrive in Indiana: Baltimore Oriole rising steeply in late April to an early May high with an August bump, Orchard Oriole lower and finished by mid-August",
        caption: "How many of each 1,000 Indiana bird reports were orioles, by day, smoothed over a week and averaged for 2021–2025.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "The Orchard Oriole comes first and leaves first",
      paragraphs: [
        "In all five years the smaller species was ahead, by one day at the least and four at the most. Its median is {orchard-oriole.arrive}. Then it hurries. The bulk of its season is over by {orchard-oriole.leaving}, and by {orchard-oriole.gone} it has gone, about three weeks before the last regular Baltimores.",
        "Animal Diversity Web explains the pace: a male may begin to migrate about a week after the young leave the nest, while females and young can stay on in flocks [4]. So an oriole seen in Indiana in early August with no black on it may be an Orchard, but a bright one is far more likely a Baltimore. Compare the two on our [Orchard Oriole page](/birds/orchard-oriole).",
      ],
    },
    {
      heading: "Indiana's five most recent seasons",
      paragraphs: [
        "Arrival shifted by five days at most, between {arrive.earliest} and {arrive.latest}. The closing date moved even less.",
      ],
      table: {
        caption: "Baltimore Oriole in Indiana by year",
        rowHeader: "Season of",
        columns: [["Advance birds", "first"], ["Arrived", "arrive"], ["Busiest day", "peak"], ["Season closed", "gone"]],
        noteHeader: "What stood out",
        rows: [
          { label: "2021", scope: "2021", note: "Everything ran late until August" },
          { label: "2022", scope: "2022", note: "A textbook year" },
          { label: "2023", scope: "2023", note: "Advance birds nine days before the main group" },
          { label: "2024", scope: "2024", note: "Earliest advance birds, earliest peak, earliest close" },
          { label: "2025", scope: "2025", note: "Earliest main arrival" },
        ],
      },
    },
    {
      heading: "Oranges now, mealworms later",
      paragraphs: [
        "Food should be waiting when the advance birds come through. Nebraska Extension warns that if it is not there when orioles first move into an area, you may miss them for the summer [5]. The local store's rule of thumb is the last week of April [2]. The reports argue for two weeks earlier, {putOut}.",
      ],
      list: [
        "Late April and May: orange halves and grape jelly. Purdue's agriculture news service suggests both, along with other fruit, and stresses changing it before mold sets in [6]. Hang them in the open and away from a busy seed feeder [2].",
        "Any time: sugar water, if the feeder has perches and wide ports, because orioles cannot hover [2]. The Audubon biologist interviewed by National Geographic mixes six parts water with one part sugar [7].",
        "June: mealworms. Parents are on an insect diet while nesting, and this is your best chance of seeing a resident pair up close [2].",
        "July and August: fruit and jelly again. Baltimore parents sometimes bring fledged young to a feeder [8].",
        "{takeDown}: the last of them should be through. Wash up and store it.",
      ],
      after: [
        "More on feeder types is in our guide on [how to attract Baltimore Orioles](/how-to-attract/baltimore-oriole).",
      ],
    },
    {
      heading: "One big tree is worth a row of feeders",
      paragraphs: [
        "The Nature Conservancy's Indiana program publishes a pocket guide to managing woods for birds, and the Baltimore Oriole is one of its featured species. The guide notes that orioles often choose isolated trees in backyards to nest in [9]. Oak, elm, sycamore and cottonwood are the trees it names, with large ones along streams the most valuable.",
        "Under them it wants native fruit: dogwood, mulberry, raspberry, blackberry and black cherry. It also says which shrubs to remove, bush honeysuckle and autumn olive [9]. A [red mulberry](/plants/red-mulberry) planted where those came out is a fair trade.",
      ],
    },
    {
      heading: "Indiana in the line of Baltimore Oriole states",
      paragraphs: [
        "The same species leads in every neighboring state. Indiana falls where you would expect from its latitude.",
      ],
      table: {
        caption: "Baltimore Oriole, Indiana's neighbors",
        rowHeader: "State",
        columns: [["Arrived", "arrive"], ["Season closed", "gone"]],
        noteHeader: "Beside Indiana",
        rows: [
          { label: "Kentucky", scope: "@kentucky", note: "Four days ahead, and slower to empty" },
          { label: "Ohio", scope: "@ohio", note: "A day later" },
          { label: "Illinois", scope: "@illinois", note: "Three days later" },
          { label: "Michigan", scope: "@michigan", note: "Five days later" },
        ],
      },
    },
  ],
  faqHeading: "Indiana oriole answers",
  faq: [
    { question: "Is the first week of May too late for an oriole feeder in Indiana?", answer: "No. The busiest day of the year for orioles here is around {peak}, so birds are still pouring through. You will only have missed the early ones." },
    { question: "How many oriole species live in Indiana?", answer: "Two, the Baltimore and the Orchard [2]. The other species found in North America live farther south or west." },
    { question: "Do orioles eat pests in an Indiana garden?", answer: "Yes. Baltimore Orioles eat many caterpillars, forest tent caterpillars among them [8]. They count as an important predator of that pest, so skip the insecticide and let them work." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Wild Birds Unlimited, Indianapolis (retailer): Attracting Orioles", url: "https://indianapolis.wbu.com/attracting-orioles", accessed: READ },
    { id: 3, label: "Purdue Extension FNR-593-W: No Room at the Inn", url: "https://www.extension.purdue.edu/extmedia/FNR/FNR-593-W.pdf", accessed: READ },
    { id: 4, label: "Animal Diversity Web, University of Michigan: Icterus spurius, orchard oriole", url: "https://animaldiversity.org/accounts/Icterus_spurius", accessed: READ },
    { id: 5, label: "Nebraska Extension in Lancaster County: Attracting Baltimore Orioles to Your Landscape", url: "https://lancaster.unl.edu/attracting-baltimore-orioles-your-landscape", accessed: READ },
    { id: 6, label: "Purdue University College of Agriculture: backyard birding tips (July 2020)", url: "https://ag.purdue.edu/news/2020/07/backyard-birding-tips-to-attract-birds-to-your-nest.html", accessed: READ },
    { id: 7, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 8, label: "Animal Diversity Web, University of Michigan: Icterus galbula, Baltimore oriole", url: "https://animaldiversity.org/accounts/Icterus_galbula/", accessed: READ },
    { id: 9, label: "The Nature Conservancy in Indiana: Forestry for the Birds pocket guide (April 2022)", url: "https://www.nature.org/content/dam/tnc/nature/en/documents/Forestry-for-the-Bird-Pocket-Guide-April2022.pdf", accessed: READ },
  ],
};
