import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const pennsylvania: MigrationContent = {
  state: "pennsylvania",
  keyword: "orioles arrive in Pennsylvania",
  title: "When Orioles Arrive in Pennsylvania (and Leave So Soon)",
  description: "Orioles arrive in Pennsylvania in late April: Orchard Orioles near {orchard-oriole.arrive}, Baltimores by {arrive}. Dates by year and region, plus feeder tips.",
  h1: "When Do Orioles Arrive in Pennsylvania?",
  image: photo("pennsylvania-oriole", "Baltimore Oriole searching oak flowers in Philadelphia, two weeks after orioles arrive in Pennsylvania", "A Baltimore Oriole among oak flowers in University City, Philadelphia, May 10."),
  intro: [
    "Two kinds of orioles arrive in Pennsylvania, and the less famous one is usually first. Orchard Orioles are back by {orchard-oriole.arrive}. Baltimore Orioles follow on {arrive}, {days orchard-oriole.arrive arrive} days later. Neither waits for May, which is when many of us start looking. Other states are listed under [oriole arrival dates across the country](/migration/orioles).",
    "We took the middle value of five springs, 2021 to 2025, from {records} Baltimore and {orchard-oriole.records} Orchard reports [1]. You can read [what counts as an arrival](/migration) in our explanation of the dates.",
  ],
  facts: [
    { label: "Orchard Oriole", value: "{orchard-oriole.arrive}" },
    { label: "Baltimore Oriole", value: "{arrive}" },
    { label: "Feeder ready by", value: "{putOut}" },
    { label: "Baltimores nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "The Orchard Oriole: first in, first out",
      paragraphs: [
        "Pittsburgh naturalist Kate St. John wrote in 2023 that the species had come back in late April, and that she heard a male singing in Frick Park on the 26th [2]. That fits the statewide figures well. Orchard Orioles were settled in between {orchard-oriole.arrive.earliest} and {orchard-oriole.arrive.latest} in each of the five years.",
        "Their stay is brief. Nine tenths of the year's reports are in by {orchard-oriole.leaving}, and by {orchard-oriole.gone} the bird is nearly gone from the state. St. John suggests May for hearing them, because adult males stop singing after the young are raised. She adds a warning for anyone who identifies birds by ear: first-year males and females sing too, and not in quite the same way [2].",
        "One pair has been followed closely. A birder writing for the Pennsylvania Society for Ornithology watched a nest ten feet up in a young pear tree on old farmland in 2021. The male was a yellow first-summer bird with a black bib. Both parents brought insects, and in one spell of twenty minutes they made seven trips [3].",
      ],
      curve: {
        title: "Which oriole, which month: Pennsylvania",
        alt: "Chart showing that orioles arrive in Pennsylvania in late April, peak in May and fall away from July, Orchard Orioles sooner than Baltimores",
        caption: "Weekly level of each species per 1,000 bird reports in Pennsylvania, mean of five years.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "When Baltimore Orioles arrive in Pennsylvania",
      paragraphs: [
        "Local memory often says the first weekend of May. A Centre County columnist who birded Bald Eagle State Park used that rule for years, then saw his orioles, grosbeaks and catbird all appear on April 29 in 2020 [4]. The records put the statewide date a few days earlier still.",
        "Five springs kept within {days arrive.earliest arrive.latest} days of each other. May peaks were more restless, from {peak.earliest} in one year to {peak.latest} in another.",
      ],
      table: {
        caption: "Pennsylvania's Baltimore Orioles, 2021 to 2025",
        rowHeader: "Year",
        columns: [["Scattered birds", "first"], ["Arrived", "arrive"], ["High point", "peak"], ["All but gone", "gone"]],
        noteHeader: "Remark",
        rows: [
          { label: "2021", scope: "2021", note: "Late to come and early to go" },
          { label: "2022", scope: "2022", note: "Typical on almost every count" },
          { label: "2023", scope: "2023", note: "Scouts on time, main group a week behind them" },
          { label: "2024", scope: "2024", note: "High point a week sooner than usual" },
          { label: "2025", scope: "2025", note: "Earliest arrival, longest stay" },
        ],
      },
    },
    {
      heading: "Philadelphia and the northern tier are a day apart",
      paragraphs: [
        "You might expect Lancaster to be well ahead of Erie. For orioles it is not. The southeast corner, below 40.5°N and east of 77°W, reaches the arrival mark on {southeast.arrive}. Everything north of 41.3°N, including the lakeshore, the northern tier and the Poconos, does so on {north.arrive}.",
        "Orioles migrate at night [5], and whatever carries them north evidently reaches both ends of the state within the same few days. Wherever you live, then, {putOut} is a fair date for the first orange. If you garden on a high, cold plateau, allow a few days more.",
      ],
    },
    {
      heading: "What Pennsylvania orioles eat, and when they want your help",
      paragraphs: [
        "Robert Mulvihill, ornithologist at the National Aviary in Pittsburgh, explains the appeal of orange: to a bird fresh from the tropics the color means ripe fruit. He is frank about the limits, though. Cut oranges have never once worked for him [5]. Try more than one thing:",
      ],
      list: [
        "Sugar water, mixed at one part sugar to six parts water [5]. The Centre County writer served his from an open dish or an oriole feeder, and both species came [4]. Our [syrup calculator](/tools/hummingbird-nectar-calculator) gives the amounts.",
        "Jelly, in thimble portions. That same deck went through a 30-ounce jar of grape jelly every three days in May 2020, with catbirds and robins sharing [4]. A popular food is not a balanced one, so keep it to a treat.",
        "Suet. Regular cakes were eaten; orange-flavored ones sold for orioles were ignored [4].",
        "Mealworms from June, when the parents have nestlings and fruit loses its pull.",
      ],
      after: [
        "Hygiene and quantities are the same everywhere and are covered in our [oriole feeding basics](/migration/orioles).",
      ],
    },
    {
      heading: "Better than a feeder: oaks, maples and early fruit",
      paragraphs: [
        "Mulvihill recommends native trees over any bottle. Oaks hold the juicy caterpillars, and tall maples with long limbs hold the nests [5]. In the Centre County account the birds also used silver maple, willow and sycamore over rivers, and they moved onto the author's land only after logging had opened up its solid woods [4]. An oriole wants edges, not deep forest.",
        "Penn State Extension's wildlife planting table helps with the fruit. It lists serviceberry for early summer, [red mulberry](/plants/red-mulberry) for summer, and highbush blueberry from summer into fall, and it names the Orchard Oriole among the birds that eat the blueberries [6]. Black cherry, also on the list, feeds caterpillars with its leaves and birds with its fruit.",
        "There is room for more of this almost anywhere. Volunteers for the state's second breeding bird atlas, published in 2012, found Baltimore Orioles nesting in all of its counties, some 330,000 singing males in total [4].",
      ],
    },
    {
      heading: "Pennsylvania beside its neighbors",
      paragraphs: [
        "No border state is far out of step in spring, and the whole group spans less than a week. New York is the one that holds its birds noticeably longer.",
      ],
      table: {
        caption: "Baltimore Oriole timing in bordering states",
        rowHeader: "State",
        columns: [["Arrived", "arrive"], ["All but gone", "gone"]],
        noteHeader: "Against Pennsylvania",
        rows: [
          { label: "West Virginia", scope: "@west-virginia", note: "Four days sooner" },
          { label: "Maryland", scope: "@maryland", note: "Three days sooner; the oriole is its state bird" },
          { label: "Ohio", scope: "@ohio", note: "Two days sooner, level at the end" },
          { label: "New Jersey", scope: "@new-jersey", note: "One day later" },
          { label: "New York", scope: "@new-york", note: "Two days later, and two weeks longer in autumn" },
        ],
      },
    },
  ],
  faqHeading: "Pennsylvania oriole questions, answered",
  faq: [
    { question: "Are all the orioles really gone by mid-August?", answer: "Most are. Nine tenths of a year's Baltimore reports are in by {leaving}. A thin trickle continues until about {gone}." },
    { question: "Can I see an oriole in Pennsylvania in January?", answer: "It happens, but hardly ever. The January rate is about {share01} per 1,000 bird reports, against {share05} in May, and most of those few come from the southeast." },
    { question: "How late do they nest?", answer: "The peak is in the middle of June, though young have been found in nests as late as mid-August [4]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Outside My Window, Kate St. John, Pittsburgh: Orchard Orioles (May 9, 2023)", url: "https://www.birdsoutsidemywindow.org/?p=284187", accessed: READ },
    { id: 3, label: "Pennsylvania Society for Ornithology: Orchard Orioles, 31-Day Observation", url: "https://pabirds.org/orchard-orioles/", accessed: READ },
    { id: 4, label: "StateCollege.com, Nature's Ways: The Baltimore Oriole, the Feathered 'Campfire' (June 3, 2020)", url: "https://www.statecollege.com/articles/local-news/natures-ways-the-baltimore-oriole-the-feathered-campfire/", accessed: READ },
    { id: 5, label: "National Aviary, Pittsburgh: How to attract orioles to your yard this spring", url: "https://www.aviary.org/news/how-to-attract-orioles-to-your-yard-this-spring/", accessed: READ },
    { id: 6, label: "Penn State Extension: Landscaping for Wildlife, Trees, Shrubs, and Vines", url: "https://extension.psu.edu/landscaping-for-wildlife-trees-shrubs-and-vines", accessed: READ },
  ],
};
