import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const massachusetts: MigrationContent = {
  state: "massachusetts",
  keyword: "orioles arrive in Massachusetts",
  title: "When Orioles Arrive in Massachusetts, and the Few That Stay",
  description: "Orioles arrive in Massachusetts in the last days of April, {arrive} on average, at the same time east and west. Feeder dates, nesting and winter birds.",
  h1: "When Do Orioles Arrive in Massachusetts?",
  image: photo("massachusetts-oriole", "Male Baltimore Oriole singing among pink crabapple flowers in Medford, two weeks after orioles arrive in Massachusetts", "A male Baltimore Oriole in spring blossom at Macdonald Park, Medford, Massachusetts, May 12."),
  intro: [
    "Baltimore Orioles arrive in Massachusetts at the very end of April. The median date is {arrive}, and in five years it never fell earlier than {arrive.earliest} or later than {arrive.latest}. Mass Audubon's breeding bird atlas put normal arrival in the first week of May [2], so your first whistle may come a little sooner than the older books suggest. For other states, see [when orioles arrive, from Florida to Maine](/migration/orioles).",
    "Our sample is {records} Baltimore Oriole reports logged statewide from 2021 to 2025 [1]. The page on [how we date spring arrivals](/migration) covers the method and its limits.",
  ],
  facts: [
    { label: "Baltimore Oriole", value: "{arrive}" },
    { label: "Orchard Oriole", value: "{orchard-oriole.arrive}" },
    { label: "Best week", value: "{peak}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "One arrival date from Cape Cod to the Berkshires",
      paragraphs: [
        "Most states have a head start at one end. Massachusetts does not. East of 71.3°W, which covers Boston, the Cape and the Islands, the date is {east.arrive}. West of 72.5°W, in the Pioneer Valley and the Berkshires, it is {west.arrive}. The atlas authors noticed the same thing decades ago: the first wave seemed to reach all parts of the state within a few days, with younger birds still filtering in through May [2].",
        "Autumn is where they part. Western orioles are nearly gone by {west.gone}, while the coast keeps a few until {east.gone}. Scouts also favor the shore. The Vineyard Gazette's bird column has reported Baltimore Orioles on the island on April 21 and 22 after strong southerly winds, in its issue of April 26, 2019 [3].",
      ],
    },
    {
      heading: "Year by year: how orioles arrive in Massachusetts",
      paragraphs: [
        "The scouts are the unpredictable part. They began as early as {first.earliest} in one spring and as late as {first.latest} in another. The main wave paid little attention.",
      ],
      table: {
        caption: "Massachusetts Baltimore Orioles, spring and fall dates",
        rowHeader: "Year",
        columns: [["Scouts", "first"], ["Main arrival", "arrive"], ["Best week", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "In short",
        rows: [
          { label: "2021", scope: "2021", note: "Scouts and main wave close together" },
          { label: "2022", scope: "2022", note: "Scouts and main wave both late" },
          { label: "2023", scope: "2023", note: "Ten days between scouts and main wave" },
          { label: "2024", scope: "2024", note: "Earliest best week, latest goodbye" },
          { label: "2025", scope: "2025", note: "Earliest main arrival of the five" },
        ],
      },
    },
    {
      heading: "From nest to silence: the oriole summer",
      paragraphs: [
        "Massachusetts has unusually precise nesting notes. Building starts in mid-May. Of 33 nests where the tree was recorded, eight hung in maples and seven in elms, with others in ash, apple, red oak and even two pines. The average height was about 30 feet. Nestlings have been found from June 4 to July 18 [2].",
        "Then comes the disappearance that puzzles feeder owners. Through much of July adults and young are molting in thick cover, often close to water where wild berries are ripening, and they hardly call [2]. Reports drop from {share05} per 1,000 in May to {share07} in July. In early August the chattering starts again, and by {leaving} nine tenths of the year's records are in.",
      ],
      curve: {
        title: "The Massachusetts oriole year",
        alt: "Line graph: orioles arrive in Massachusetts in late April, climb steeply to mid-May, sink in July, rise slightly in August and leave by late September",
        caption: "Baltimore and Orchard Oriole reports per 1,000 bird reports in Massachusetts, weekly, five-year average.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "The Orchard Oriole is spreading here",
      paragraphs: [
        "In the first breeding bird atlas the Orchard Oriole occupied only 8 percent of survey blocks. By the second it was in 28 percent, more than triple the number, with its stronghold on the coastal plain and a smaller cluster along the Connecticut River [4]. The Baltimore also filled out its map, from 83 to 93 percent of blocks, yet roadside counts say there are fewer birds in total [5].",
        "Orchards are due on {orchard-oriole.arrive} and nearly finished by {orchard-oriole.gone}. Storms from the south in mid or late April occasionally drop one on the southeastern coast well before that [6]. They sing like a finch and keep to themselves, so most are found by ear [6].",
      ],
    },
    {
      heading: "Food for Massachusetts orioles in May and after",
      paragraphs: [
        "Have something out by {putOut}. Mass Audubon suggests halved oranges or apples pushed onto a branch or a spiked feeder, and notes that some fruit feeders carry a small tray for jelly [7]. In the Pioneer Valley, birder Scott Surner puts orange halves in a suet cage, which keeps them from sliding off [8].",
      ],
      list: [
        "Late April to mid-May: oranges first, backed by [dilute sugar water, one part to six](/tools/hummingbird-nectar-calculator).",
        "From the hot days of June: take the fruit in. Surner sees interest fall away in summer, and bees move in on the jelly [8].",
        "Where bears are about: bring nectar and jelly indoors at night. He warns that bears like both [8].",
        "After the young fledge: try again. A Cape Cod naturalist saves his oriole feeder for that stage and lets the spring birds hunt caterpillars in his oaks [9].",
        "By {takeDown}: pack up, unless a late bird is still coming.",
      ],
      after: [
        "How much jelly is safe, and how often to wash a dish, is explained in our [national guide to orioles](/migration/orioles). Mealworms are the better offering in July and August, when protein is needed for new feathers.",
      ],
    },
    {
      heading: "Baltimore Orioles in a Massachusetts winter",
      paragraphs: [
        "A handful always try. Mass Audubon says a few can come through if the season is mild and there is fruit to be had, and adds that Christmas Bird Count totals of winter orioles have been slipping for several years [10]. The atlas is blunter about their chances: even with feeders, few survive [2]. In January the species makes up {share01} of every 1,000 bird reports, about a hundredth of its May level.",
        "If one adopts your yard, offer soft fruit, mealworms and suet every day, and report it to eBird.",
      ],
    },
    {
      heading: "Shadbush, maples and a little mess",
      paragraphs: [
        "Plan for the weeks between arrival and the first ripe raspberries. [Eastern shadbush](/plants/canadian-serviceberry) is native here and ripens sweet berries in June, according to the Native Plant Trust [11]. A shade maple nearby gives the female somewhere to hang a nest. Leave a wild corner for the July molt, ideally near a pond or stream, where the birds go to hide and eat berries.",
      ],
    },
    {
      heading: "How the rest of New England compares",
      paragraphs: [
        "Orioles reach Connecticut first, Vermont and Maine last, and the whole region is covered in under a week.",
      ],
      table: {
        caption: "Typical Baltimore Oriole dates near Massachusetts",
        rowHeader: "State",
        columns: [["Main arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Difference",
        rows: [
          { label: "Connecticut", scope: "@connecticut", note: "Two days earlier" },
          { label: "Rhode Island", scope: "@rhode-island", note: "Same spring, shorter autumn" },
          { label: "New York", scope: "@new-york", note: "Matches Connecticut" },
          { label: "New Hampshire", scope: "@new-hampshire", note: "First of May" },
          { label: "Vermont", scope: "@vermont", note: "Four days later, first to empty" },
        ],
      },
    },
  ],
  faqHeading: "Massachusetts orioles: what people ask",
  faq: [
    { question: "Should oriole feeders go up on May 1?", answer: "That is a little late. In every one of the five years the main arrival had already happened by then. Two weeks before {arrive} is safer." },
    { question: "I have orioles in May but none in July. Have they left?", answer: "Probably not. They are molting quietly in dense cover and will be noisier again in August [2]." },
    { question: "Is the dark reddish oriole a different species?", answer: "Yes, a male [Orchard Oriole](/birds/orchard-oriole). He is smaller than a Baltimore and brick-brown where the other is orange." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Mass Audubon, Breeding Bird Atlas 1: Northern (Baltimore) Oriole", url: "https://www.massaudubon.org/our-work/birds-wildlife/bird-conservation-research/breeding-bird-atlases/find-a-bird-bba1?id=189", accessed: READ },
    { id: 3, label: "Vineyard Gazette, Bird News by Robert Culbert: late April arrivals on Martha's Vineyard (April 26, 2019)", url: "https://vineyardgazette.com/?p=85824", accessed: READ },
    { id: 4, label: "Mass Audubon, Breeding Bird Atlas 2: Orchard Oriole", url: "https://www.massaudubon.org/our-work/birds-wildlife/bird-conservation-research/breeding-bird-atlases/find-a-bird?id=6076", accessed: READ },
    { id: 5, label: "Mass Audubon, Breeding Bird Atlas 2: Baltimore Oriole", url: "https://www.massaudubon.org/our-work/birds-wildlife/bird-conservation-research/breeding-bird-atlases/find-a-bird?id=6116", accessed: READ },
    { id: 6, label: "Mass Audubon, Breeding Bird Atlas 1: Orchard Oriole", url: "https://www.massaudubon.org/our-work/birds-wildlife/bird-conservation-research/breeding-bird-atlases/find-a-bird-bba1?id=188", accessed: READ },
    { id: 7, label: "Mass Audubon: Bird Feeding Best Practices", url: "https://www.massaudubon.org/nature-wildlife/birds/bird-feeding", accessed: READ },
    { id: 8, label: "Hitchcock Center for the Environment, Amherst: column by Scott Surner on spring feeding", url: "https://www.hitchcockcenter.org/?p=17004", accessed: READ },
    { id: 9, label: "CAI, Cape and Islands public radio: The changing soundscape of early May (May 7, 2025)", url: "https://www.capeandislands.org/in-this-place/2025-05-07/the-changing-soundscape-of-early-may", accessed: READ },
    { id: 10, label: "Mass Audubon: Baltimore and Orchard Orioles", url: "https://www.massaudubon.org/nature-wildlife/birds/baltimore-orchard-orioles", accessed: READ },
    { id: 11, label: "Native Plant Trust, Go Botany: Amelanchier canadensis, eastern shadbush", url: "https://gobotany.nativeplanttrust.org/species/amelanchier/canadensis/", accessed: READ },
  ],
};
