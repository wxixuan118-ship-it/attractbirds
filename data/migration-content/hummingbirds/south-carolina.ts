import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const southCarolina: MigrationContent = {
  state: "south-carolina",
  keyword: "hummingbirds arrive in South Carolina",
  title: "When Do Hummingbirds Arrive in South Carolina? SC Dates",
  description: "Hummingbirds arrive in South Carolina about {arrive}, Upstate by {upstate.arrive}, and leave by {gone}, later than next door. Coast, plants and feeders.",
  h1: "When Do Hummingbirds Arrive in South Carolina?",
  image: photo("south-carolina-hummingbird", "Male Ruby-throated Hummingbird with red throat facing the camera in late May, two months after hummingbirds arrive in South Carolina", "A breeding male on May 30."),
  intro: [
    "Hummingbirds arrive in South Carolina in the last week of March. Over five years the date held between {arrive.earliest} and {arrive.latest}, with {arrive} in the middle. Greenville and Spartanburg are ready by {upstate.arrive}. Along the Lowcountry the question needs a different answer, because some birds are present at New Year. See where the state ranks among [hummingbird arrivals nationwide](/migration/hummingbirds).",
    "The sample is {records} Ruby-throated Hummingbird observations from 2021 to 2025 [1]. Our page on [how migration dates are set](/migration) describes how the resident layer is removed.",
  ],
  facts: [
    { label: "South Carolina", value: "{arrive}" },
    { label: "Upstate", value: "{upstate.arrive}" },
    { label: "Season ends", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Upstate by the book, Lowcountry by exception",
      paragraphs: [
        "North of 34.5°N, from Anderson to Rock Hill, the year has a beginning and an end. Regular observations start on {upstate.first}, the typical day is {upstate.arrive} and the last are in by {upstate.gone}.",
        "South of 33.3°N, around Charleston, Beaufort and Hilton Head, winter Ruby-throats run at about fifteen percent of the spring level. That is over the limit we set for naming an arrival date, so the coast gets none. Away from the sea such winter birds are rare. The Carolina Bird Club reports that very few found inland in the cool months turn out to be Ruby-throats, and that six other species have visited the state [2].",
      ],
    },
    {
      heading: "When hummingbirds arrive in South Carolina, who comes first?",
      paragraphs: [
        "Males. The Department of Natural Resources describes red-throated males showing up in late March and their white-throated mates about a week after [3]. Clemson Extension's agents in the Savannah Valley, on the Georgia line, look for the first around the middle of the month [4], and that fits Georgia's own date of {@georgia.arrive}.",
        "Then comes a lull that worries people every year. DNR's advice is not to despair: some of the early birds were only passing through, and those that stayed are busy nesting. Activity at feeders, it says, does not really pick up until midsummer [3].",
      ],
      curve: {
        title: "Ruby-throated Hummingbird in South Carolina, month by month",
        alt: "Season curve for South Carolina: a trace of hummingbirds in winter, a lift in late March, a broad high from mid-August to mid-September and a slow decline through October",
        caption: "Observations per 1,000 bird observations in South Carolina; 7-day smoothing; 2021–2025.",
        species: ["ruby-throated-hummingbird"],
      },
      after: [
        "The numbers bear that out. From {share04} per 1,000 in April the share reaches only {share05} in May, then jumps between June and July, from {share06} to {share07}. August and September are almost level at {share08} and {share09}.",
      ],
    },
    {
      heading: "The longest goodbye in the Southeast",
      paragraphs: [
        "South Carolina's season closes around {gone}, {days @north-carolina.gone gone} days after North Carolina's and {days @georgia.gone gone} after Georgia's. Part of that tail is real passage, birds from farther north making a last stop. Part is the coast, where birds that mean to winter probably blur the edge.",
        "For anyone with a feeder the lesson is the same either way. Do not take it down on the first cool night of October. DNR notes that day length sets the departure, and that nectar left out late helps the stragglers without delaying anyone [3].",
      ],
      table: {
        caption: "How each South Carolina season ran",
        rowHeader: "Year",
        columns: [["Arrival", "arrive"], ["High season", "peak"], ["Winding down", "leaving"], ["Season ends", "gone"]],
        noteHeader: "Highlight",
        rows: [
          { label: "2021", scope: "2021", note: "Closed ten days sooner than usual" },
          { label: "2022", scope: "2022", note: "First in, by a single day" },
          { label: "2023", scope: "2023", note: "Nothing out of the ordinary" },
          { label: "2024", scope: "2024", note: "Latest arrival and latest high season" },
          { label: "2025", scope: "2025", note: "High season a week early, close nine days late" },
        ],
      },
    },
    {
      heading: "Plants that South Carolina hummingbirds use",
      paragraphs: [
        "A hummingbird may need nectar from one to two thousand flowers in a day, a figure Clemson quotes when it explains why lost habitat matters and why gardens help [4]. DNR's own list runs to a dozen names [3]. The natives on it, arranged by when they open:",
      ],
      list: [
        "Early spring: red buckeye, which blooms for about a month [5], and crossvine, whose early flowers are described as critical food for the first arrivals [6].",
        "Shrubs for part shade: the native Oconee, flame and plumleaf azaleas [3].",
        "High summer: trumpet creeper and bee balm [3].",
        "Anywhere with a fence: woodbine [3], a name often used for coral honeysuckle.",
      ],
      after: [
        "A short row of [trumpet honeysuckle](/plants/trumpet-honeysuckle) along a fence is the simplest way to start, since it flowers from spring into summer.",
      ],
    },
    {
      heading: "First-time feeders, and why nobody comes",
      paragraphs: [
        "A new feeder in South Carolina can hang untouched for weeks. The natural resources department tells beginners not to be discouraged, since the birds need time to find it and to add it to their rounds [3]. It also ranks one chore above all others: wash last year's bottle with hot water and vinegar, or a little bleach, and rinse it thoroughly before the first filling, so that no mildew is carried over [3].",
        "Choose a spot beside a shrub or small tree. Clemson points out that hummingbirds like to guard their food, and a perch with a view lets them do it without wasting energy [4].",
      ],
    },
    {
      heading: "Feeder habits for a hot state",
      paragraphs: [
        "Begin by {putOut}, or {upstate.putOut} above Columbia. Then respect the thermometer. Clemson's local office recommends fresh nectar every two or three days in ordinary weather and every single day once it reaches 90 degrees [4]. It also warns that soap leaves a film the birds dislike, and suggests a vinegar rinse in its place [4].",
        "Because so little is drunk in April, mix small amounts; the [sugar water calculator](/tools/hummingbird-nectar-calculator) will give you the figures for half a cup. By August you may want a second station, and our notes on [nectar feeder placement](/feeders/hummingbird-feeder) will help you keep the two out of sight of each other.",
      ],
    },
    {
      heading: "Comparing South Carolina with its neighbors",
      paragraphs: [
        "Only two states share a border with it. Alabama and Virginia are added for scale.",
      ],
      table: {
        caption: "The Southeast coast in order",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Season ends", "gone"]],
        noteHeader: "Difference in spring",
        rows: [
          { label: "Alabama", scope: "@alabama", note: "Twelve days before" },
          { label: "Georgia", scope: "@georgia", note: "One week before" },
          { label: "North Carolina", scope: "@north-carolina", note: "Six days after" },
          { label: "Virginia", scope: "@virginia", note: "Two weeks after" },
        ],
      },
    },
  ],
  faqHeading: "South Carolina hummingbird FAQ",
  faq: [
    { question: "Is March 15 a good day to put out a feeder in South Carolina?", answer: "Yes. It falls between our earliest recommendation of {putOut} and the arrival itself, and agrees with Clemson's mid-March expectation [4]." },
    { question: "Are the hummingbirds in Charleston in winter lost migrants?", answer: "No. A modest number of Ruby-throats spends the season along the coast, and western species join them [2]. Offer fresh nectar; small insects supply the rest of the diet." },
    { question: "Why has my Upstate feeder gone quiet in May?", answer: "Nesting. Observations roughly double once the first broods are out in July, so keep it clean and wait [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Carolina Bird Club: hummingbirds in the Carolinas during the cooler months", url: "https://carolinabirdclub.org/misc/hummingbirds/winterhummingbirds.html", accessed: READ },
    { id: 3, label: "South Carolina Department of Natural Resources: hummingbird news release (May 2015)", url: "https://dnr.sc.gov/news/yr2015/may28/may28_humming.html", accessed: READ },
    { id: 4, label: "Clemson Extension, Savannah Valley District: Around the Countryside, Attracting Hummingbirds", url: "https://blogs.clemson.edu/savannahvalley/around-the-countryside-attracting-hummingbirds/", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Aesculus pavia", url: "https://plants.ces.ncsu.edu/plants/aesculus-pavia/", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Bignonia capreolata (crossvine)", url: "https://plants.ces.ncsu.edu/plants/bignonia-capreolata/", accessed: READ },
  ],
};
