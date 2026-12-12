import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const tennessee: MigrationContent = {
  state: "tennessee",
  keyword: "orioles arrive in Tennessee",
  title: "When Do Orioles Arrive in Tennessee? Orchard, Then Baltimore",
  description: "Orchard Orioles arrive in Tennessee around {arrive}, Baltimores about {days arrive baltimore-oriole.arrive} days later. What each wants, where they nest, and why July goes quiet.",
  h1: "When Do Orioles Arrive in Tennessee?",
  image: photo("tennessee-oriole", "Male Orchard Oriole among willow-like leaves near Memphis, two months after orioles arrive in Tennessee", "A male Orchard Oriole in Cordova, near Memphis, Tennessee, June 17."),
  intro: [
    "The first orioles arrive in Tennessee around {arrive}. These are Orchard Orioles, and for every report of the brighter Baltimore Oriole the state logs more than two of them. Baltimores show up on {baltimore-oriole.arrive} and mostly keep going. Because the smaller bird leads here, Tennessee sits among the southern states on our [oriole migration dates](/migration/orioles) page, not with its northern neighbors.",
    "The sample is {records} Orchard and {baltimore-oriole.records} Baltimore Oriole reports, 2021 to 2025 [1]. For how those turn into a single day, see the introduction to [when birds migrate](/migration).",
  ],
  facts: [
    { label: "Orchard, first reports", value: "{first}" },
    { label: "Orchard, typical", value: "{arrive}" },
    { label: "Baltimore, typical", value: "{baltimore-oriole.arrive}" },
    { label: "Orchard, season over", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Orchard Orioles own the Tennessee summer",
      paragraphs: [
        "The state wildlife agency, TWRA, says the Orchard Oriole nests in every one of Tennessee's counties, in open ground with big shade trees: gardens, orchards, pastures, parks and neighborhoods, often beside a stream or lake [2]. The agency puts its arrival in mid-April. Five years of reports agree to within days, which makes the middle of April a safe answer to when orioles arrive in Tennessee.",
        "The male is easy to overlook. He is deep chestnut and black, and against a bright sky he can look black all over. The female and the yearling male are yellowish green, the yearling with a black throat [2]. Learn the song instead. TWRA gives mid-April to early June as the best window for finding singing males [2].",
        "Eggs are laid mostly in late May, one brood a year, in a grass cup slung from a fork far out on a limb. Tennessee nests average 19 feet above the ground. Several pairs may share a tree, sometimes with a pair of Eastern Kingbirds [2].",
      ],
    },
    {
      heading: "Baltimore Orioles pass through Tennessee, and a few stay",
      paragraphs: [
        "For the Baltimore Oriole the agency's wording is fairly common migrant, uncommon summer resident [3]. The reports bear that out. The species peaks around {baltimore-oriole.peak}, two weeks after it first settles in, and its share of reports drops from {baltimore-oriole.share05} per 1,000 in May to {baltimore-oriole.share07} in July.",
        "Unlike its cousin it gets a second hearing. Northern birds lift it back to {baltimore-oriole.share08} per 1,000 in August and {baltimore-oriole.share09} in September, when the Orchard Orioles have all but gone.",
        "Pairs that do stay are strung out along rivers and reservoirs. They pick sycamores more than any other tree in the state, hanging a deep pouch of milkweed and other plant fiber about 28 feet up on average, and as high as 75 [3]. There is good news in the account too: TWRA thinks the Baltimore Oriole is increasing here, while it lists the Orchard Oriole as declining [2][3].",
      ],
      curve: {
        title: "Tennessee's two orioles week by week",
        alt: "Chart of when orioles arrive in Tennessee: Orchard Oriole high from late April to June and falling through July, Baltimore Oriole with a spring spike and a smaller late-summer bump",
        caption: "Orchard and Baltimore Oriole reports for each 1,000 bird reports in Tennessee, averaged over seven days and five years.",
        species: ["orchard-oriole", "baltimore-oriole"],
      },
    },
    {
      heading: "Do orioles arrive in Tennessee earlier at Memphis or Knoxville?",
      paragraphs: [
        "Memphis, but only just. West of 87.5°W the Orchard Oriole date is {west.arrive}. East of 84.5°W, from Knoxville into the mountains, it is {east.arrive}. Two days would not change anyone's plans.",
        "The end of the season is where the ends of the state part company. Reports in the west do not reach the nine-tenths mark until {west.leaving}. The east gets there on {east.leaving}, more than two weeks sooner.",
      ],
      table: {
        caption: "Orchard Oriole, west and east Tennessee",
        rowHeader: "End of the state",
        columns: [["First reports", "first"], ["Typical", "arrive"], ["Nine-tenths mark", "leaving"], ["Season over", "gone"]],
        noteHeader: "Takeaway",
        rows: [
          { label: "Memphis side", scope: "west", note: "A longer season at both ends" },
          { label: "Knoxville side", scope: "east", note: "Starts together, stops early" },
        ],
      },
    },
    {
      heading: "The record for each recent spring",
      paragraphs: [
        "All five arrival dates fall from {arrive.earliest} to {arrive.latest}, so you can trust the calendar to a day or so. The finish varies more, by about a week.",
      ],
      table: {
        caption: "Orchard Oriole in Tennessee, annual dates",
        rowHeader: "Year",
        columns: [["First reports", "first"], ["Typical", "arrive"], ["Nine-tenths mark", "leaving"], ["Season over", "gone"], ["Reports", "records"]],
        noteHeader: "In short",
        rows: [
          { label: "2021", scope: "2021", note: "The longest goodbye" },
          { label: "2022", scope: "2022", note: "Two days slower than usual" },
          { label: "2023", scope: "2023", note: "Same arrival day as 2022, sooner to wind down" },
          { label: "2024", scope: "2024", note: "The median year" },
          { label: "2025", scope: "2025", note: "Earliest first reports, biggest sample" },
        ],
      },
    },
    {
      heading: "A Tennessee oriole yard from April to September",
      paragraphs: [
        "TWRA's own bird-feeding advice covers both species at once: cut oranges in half and spike them near your other feeders, or offer nectar [4]. Here is how to time that.",
      ],
      list: [
        "{putOut}: hang one orange half and a small nectar feeder. Mix one part sugar with six of water, a weaker syrup than hummingbirds get [5].",
        "Mid-April to mid-May: the prime weeks. Add a spoonful of grape jelly and refresh it every day or two, since bacteria build up in jelly left standing [6].",
        "June: both species are raising young on insects. Switch to live or dried mealworms, or just stop spraying the trees.",
        "Late August: put fruit back for the Baltimores coming down from the north.",
        "{baltimore-oriole.takeDown}: clean up and store the oriole feeder.",
      ],
      after: [
        "Do not read an untouched orange in July as failure. It usually means the birds have natural food, or that your Orchard Orioles have already started south, which TWRA says adults and young begin to do in early July [2].",
      ],
    },
    {
      heading: "Trees and fruit for Tennessee orioles",
      paragraphs: [
        "Start with the canopy. If you have a sycamore by the creek, keep it, because it is the tree a Baltimore Oriole is likeliest to choose here [3]. Where there is room for a new one, remember it can reach 75 to 100 feet and spread as wide [7].",
        "Nearer the house, plant for fruit. [Serviceberry](/plants/canadian-serviceberry) ripens in early summer, and an oriole researcher quoted by the National Wildlife Federation names it as a reliable draw [6]. Wild cherries are on the same list. Crossvine, native honeysuckle and trumpet creeper give a bird that cannot hover somewhere to stand while it sips [6].",
      ],
    },
    {
      heading: "Tennessee among its eight neighbors",
      paragraphs: [
        "With borders on eight states, Tennessee is a good place to see the change from a southern to a northern oriole season. These five tell the story.",
      ],
      table: {
        caption: "When the main oriole comes and goes nearby",
        rowHeader: "State",
        columns: [["Typical", "arrive"], ["Season over", "gone"]],
        noteHeader: "Main species and difference",
        rows: [
          { label: "Mississippi", scope: "@mississippi", note: "Orchard, ten days earlier" },
          { label: "Georgia", scope: "@georgia", note: "Orchard, a week earlier" },
          { label: "Virginia", scope: "@virginia", note: "Orchard, six days later" },
          { label: "Kentucky", scope: "@kentucky", note: "Baltimore takes over as the main oriole" },
          { label: "Missouri", scope: "@missouri", note: "Baltimore, staying to mid-September" },
        ],
      },
    },
  ],
  faqHeading: "What Tennesseans ask about orioles",
  faq: [
    { question: "Is the small dark oriole a young Baltimore?", answer: "No, a chestnut male is an adult Orchard Oriole. A Baltimore male is clear orange with orange in the tail, and he is noticeably bigger." },
    { question: "Do any orioles spend the winter in Tennessee?", answer: "Orchard Orioles do not. Baltimore Orioles are reported now and then, roughly {baltimore-oriole.share01} in every 1,000 January bird reports [1], so a winter sighting is unusual but believable." },
    { question: "Will the same pair come back to my tree?", answer: "Perhaps to the area, but TWRA says Baltimore Orioles only rarely use the same nest site two years running [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Tennessee Wildlife Resources Agency: Orchard Oriole", url: "https://www.tn.gov/twra/wildlife/birds/grassland-and-shrub-birds/orchard-oriole.html", accessed: READ },
    { id: 3, label: "Tennessee Wildlife Resources Agency: Baltimore Oriole", url: "https://www.tn.gov/twra/wildlife/birds/baltimore-oriole.html", accessed: READ },
    { id: 4, label: "Tennessee Wildlife Resources Agency: Woodworking for Wildlife", url: "https://www.tn.gov/twra/wildlife/woodworking-for-wildlife.html", accessed: READ },
    { id: 5, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 6, label: "National Wildlife Federation: How to Brighten Your Garden with Orioles (2005)", url: "https://www.nwf.org/Magazines/National-Wildlife/2005/Attracting-Orioles", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Platanus occidentalis", url: "https://plants.ces.ncsu.edu/plants/platanus-occidentalis/", accessed: READ },
  ],
};
