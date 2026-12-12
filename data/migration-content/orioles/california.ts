import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const california: MigrationContent = {
  state: "california",
  keyword: "orioles arrive in California",
  title: "When Do Orioles Arrive in California? Hooded and Bullock's",
  description: "Hooded orioles arrive in California around {arrive}, Bullock's about {bullocks-oriole.arrive}. Dates for the south and the Bay Area, palm nests and feeder timing.",
  h1: "When Do Orioles Arrive in California?",
  image: photo("california-oriole", "Male Hooded Oriole on a bare stem near Salinas, the species that leads when orioles arrive in California", "A male Hooded Oriole near Salinas, California, June 1."),
  intro: [
    "The first orioles arrive in California while much of the country is still under snow. Hooded Orioles reach their typical date on {arrive}, and Bullock's Orioles follow on {bullocks-oriole.arrive}. No other state's main oriole turns up sooner in our [table of oriole arrival dates](/migration/orioles).",
    "Both dates are five-year medians from bird reports filed between 2021 and 2025: {records} of Hooded Orioles and {bullocks-oriole.records} of Bullock's [1]. A bird counts as arrived once its share of all reports has climbed clear of zero and stayed there, a rule set out with our [bird migration dates](/migration).",
  ],
  facts: [
    { label: "Hooded Oriole settles in", value: "{arrive}" },
    { label: "Bullock's Oriole settles in", value: "{bullocks-oriole.arrive}" },
    { label: "Bay Area and Sacramento", value: "{north.arrive}" },
    { label: "Hooded nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Los Angeles first, the Bay Area {days south.arrive north.arrive} days later",
      paragraphs: [
        "A single state date hides a real gap. South of 34.6°N, which covers Los Angeles and San Diego, Hooded Orioles are established by {south.arrive}. North of 37°N, around San Francisco Bay and Sacramento, the same point comes on {north.arrive}. Both ends of the state empty out together in mid-September.",
        "Field observers tell the same story. In San Diego County the bird atlas calls the Hooded Oriole rare in the first half of March and common by the end of it, with adult males ahead of the females [2]. Santa Clara Valley birders expect theirs in early April and say the males beat the females by about a week [3].",
      ],
      table: {
        caption: "Hooded Oriole dates at the two ends of California",
        rowHeader: "Region",
        columns: [["Settled", "arrive"], ["Feeder up", "putOut"], ["Nearly gone", "gone"], ["Reports", "records"]],
        noteHeader: "In practice",
        rows: [
          { label: "Los Angeles, San Diego", scope: "south", note: "Be ready before March begins" },
          { label: "Bay Area, Sacramento", scope: "north", note: "The second week of March is early enough" },
        ],
      },
    },
    {
      heading: "Why a desert bird nests in Sacramento suburbs",
      paragraphs: [
        "Palms are the reason. The California fan palm is the only palm native to the western United States, and its natural home is desert springs and canyons, where it supports Hooded Orioles among other wildlife [4]. People then planted fan palms along streets up and down the state. Stanford's bird account links the oriole's northward spread to those palms and to flowering ornamentals, and reports that on its own campus the species nests almost only in fan palms [5].",
        "San Diego's surveyors put numbers on the habit. Of 39 nests whose position was described, 28 were in fan palms, with a handful in sycamores and eucalyptus. The birds strip fibers from a leaf, weave a pouch and sew it to the underside of the frond [2].",
        "That makes tree work a hazard. Nests hang from the lowest leaves, exactly the ones a trimming crew removes, and local pairs have eggs or chicks from mid-April into August [2]. If you own a palm, book the trim for late autumn.",
      ],
    },
    {
      heading: "Two orioles, two kinds of neighborhood",
      paragraphs: [
        "Which species you get depends on your trees. Hooded Orioles take to city streets. Bullock's Orioles keep to oak woodland, sycamores, streamside trees and rural shade trees, and in the inner city they turn up mainly in parks and around school grounds planted with big trees [6].",
        "Their calendars differ as well. Bullock's come in {days arrive bullocks-oriole.arrive} days later as a rule, are most reported around {bullocks-oriole.peak}, and nine tenths of their season is over by {bullocks-oriole.leaving}. Hooded Orioles hold on until {leaving} before reaching the same mark. A yard with both will notice the Bullock's fading first.",
      ],
      curve: {
        title: "Hooded and Bullock's Orioles through the California year",
        alt: "Two lines for the year orioles arrive in California: Hooded rising in early March and staying high until August, Bullock's rising in late March and fading from June",
        caption: "Share of all California bird reports, per 1,000, smoothed over seven days, 2021–2025.",
        species: ["hooded-oriole", "bullocks-oriole"],
      },
      after: [
        "Telling them apart takes one look at the crown. A male Hooded has a yellow-orange top to his head and a black bib. A male Bullock's has a black cap, a black line through the eye and a large white patch on the folded wing. Among females, check the belly: evenly yellow in the Hooded, gray or whitish in the Bullock's [3].",
      ],
    },
    {
      heading: "Summer is the busy season for California orioles",
      paragraphs: [
        "In the East, orioles make their splash in May and then drop out of sight. Here the Hooded Oriole does the opposite. It accounts for {share05} of every 1,000 bird reports in May and {share07} in July, and its busiest week falls around {peak}.",
        "Family life is the likely cause. The San Diego atlas infers two broods a season on the coast from the number of nests still active in June and July, and nestlings can be heard from about the first of May to the first of August [2]. Young birds join their parents at feeders, then the adult males pull out in August and most of the juveniles in the second week of September [2].",
      ],
    },
    {
      heading: "How steady is the date orioles arrive in California?",
      paragraphs: [
        "Remarkably steady. All five Hooded Oriole arrivals fall between {arrive.earliest} and {arrive.latest}. Departures are nearly as tight. You can write this one on a wall calendar in ink.",
      ],
      table: {
        caption: "Hooded Oriole in California by year",
        rowHeader: "Spring",
        columns: [["First regular reports", "first"], ["Settled", "arrive"], ["Nearly gone", "gone"], ["Reports", "records"]],
        noteHeader: "What stood out",
        rows: [
          { label: "2021", scope: "2021", note: "Slowest to settle, soonest gone" },
          { label: "2022", scope: "2022", note: "A day ahead of normal" },
          { label: "2023", scope: "2023", note: "Late scouts, and the last to clear out" },
          { label: "2024", scope: "2024", note: "Earliest on both spring measures" },
          { label: "2025", scope: "2025", note: "Right on the median" },
        ],
      },
    },
    {
      heading: "Setting up a yard for Hooded Orioles",
      paragraphs: [
        "Have food out by {putOut} statewide. These birds already know hummingbird feeders, but a bottle with bigger ports suits their bills. For the mix, the Santa Clara chapter passes on FeederWatch's advice of six parts water to one part sugar, weaker than the usual hummingbird recipe [3]. Our [nectar calculator](/tools/hummingbird-nectar-calculator) has that ratio built in.",
        "Other things worth trying, with honest odds:",
      ],
      list: [
        "Grape jelly in a small dish. The chapter's writer has drawn Hooded Orioles with a homemade jelly feeder, though ants came too, so fit an ant guard [3].",
        "Orange halves. They work in some yards and not others; the same writer tried them once without success [3].",
        "Flowers with long tubes. Hooded Orioles probe blossoms for nectar and often pierce the base instead of entering from the front, so they take without pollinating [5].",
        "Patience with insects. Caterpillars are a favorite food of the species, along with beetles, wasps and ants [7], so skip the spray.",
      ],
      after: [
        "A fan palm is a long-term answer. It copes well with drought, wants full sun and good drainage, and does not need its dead leaves removed [4]. For Bullock's, a coast live oak is the better bet, since it held more of the San Diego nests than any other tree, with sycamore and eucalyptus next [6].",
        "Bring the feeder in around {takeDown}. If one oriole is still visiting after that, keep serving it: a few Hooded Orioles do stay the winter, mostly near the coast, though San Diego has had winters with no record at all [2].",
      ],
    },
    {
      heading: "California and the states next door",
      paragraphs: [
        "Only Arizona shares California's main species, and its birds settle about a week later. Nevada and Oregon wait for Bullock's, more than five weeks behind.",
      ],
      table: {
        caption: "Main oriole in each bordering state",
        rowHeader: "State",
        columns: [["Settled", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Species",
        rows: [
          { label: "Arizona", scope: "@arizona", note: "Hooded Oriole, with Bullock's and Scott's close behind" },
          { label: "Nevada", scope: "@nevada", note: "Bullock's Oriole" },
          { label: "Oregon", scope: "@oregon", note: "Bullock's Oriole, and the shortest stay of the three" },
        ],
      },
    },
  ],
  faqHeading: "Questions about California orioles",
  faq: [
    { question: "What is the yellow bird with a black throat at my hummingbird feeder?", answer: "In a California town it is probably a male Hooded Oriole. Females are plainer, a yellow-green all over with a thin, slightly curved bill [7]." },
    { question: "Do Baltimore Orioles come to California?", answer: "Not as a regular part of the season. Hooded and Bullock's together make up about 97 of every 100 oriole reports in the state [1], so treat an eastern oriole as a surprise." },
    { question: "When should I stop feeding orioles in the Bay Area?", answer: "About {north.takeDown}. By {north.gone} nearly all the season's reports north of 37°N are in. Near Los Angeles the matching date is {south.takeDown}." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "San Diego County Bird Atlas, San Diego Natural History Museum: Hooded Oriole", url: "https://sdplantatlas.org/birdatlas/pdf/Hooded%20Oriole.pdf", accessed: READ },
    { id: 3, label: "Santa Clara Valley bird alliance (SCVAS), Backyard Bird Blog: Hooded Oriole", url: "https://scvas.org/backyard-bird-blog/hooded-oriole", accessed: READ },
    { id: 4, label: "Calscape, California Native Plant Society: California Fan Palm (Washingtonia filifera)", url: "https://calscape.org/Washingtonia-filifera-()", accessed: READ },
    { id: 5, label: "Stanford University, Birds of Stanford: Hooded Oriole", url: "https://web.stanford.edu/group/stanfordbirds/text/species/Hooded_Oriole.html", accessed: READ },
    { id: 6, label: "San Diego County Bird Atlas, San Diego Natural History Museum: Bullock's Oriole", url: "https://sdplantatlas.org/birdatlas/pdf/Bullock's%20Oriole.pdf", accessed: READ },
    { id: 7, label: "Audubon Field Guide: Hooded Oriole", url: "https://www.audubon.org/field-guide/bird/hooded-oriole", accessed: READ },
  ],
};
