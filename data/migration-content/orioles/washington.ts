import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const washington: MigrationContent = {
  state: "washington",
  keyword: "orioles arrive in Washington",
  title: "Orioles Arrive in Washington State: Bullock's Oriole Dates",
  description: "Bullock's Orioles arrive in Washington around {arrive} and most are gone by late July. Timing on both sides of the Cascades, with food and nesting tips.",
  h1: "When Bullock's Orioles Arrive in Washington State",
  image: photo("washington-oriole", "Male Bullock's Oriole on top of a leafy branch in Clarkston, two weeks after orioles arrive in Washington", "A male Bullock's Oriole at Swallows Park, Clarkston, Washington, May 15."),
  intro: [
    "Orioles arrive in Washington around {arrive}, and they are nearly always Bullock's Orioles. The five-year spread runs from {arrive.earliest} to {arrive.latest}. Their visit is brief. The state bird guide BirdWeb puts it at 14 weeks [2], and most are on their way before July is out. Our [oriole calendar for the whole country](/migration/orioles) shows how unusual that is.",
    "The count behind these dates is {records} records, 2021 to 2025 [1]. That is a smaller sample than in the big eastern states, though plenty for a date. The same test is used for every species in our [spring and fall migration guide](/migration).",
  ],
  facts: [
    { label: "Statewide arrival", value: "{arrive}" },
    { label: "Sightings highest", value: "{peak}" },
    { label: "Nine in ten done", value: "{leaving}" },
    { label: "Food out from", value: "{putOut}" },
  ],
  sections: [
    {
      heading: "East or west of the Cascades: where are Washington's orioles?",
      paragraphs: [
        "Overwhelmingly east. Birders there filed {east.records} of the five-year records, against {west.records} from Puget Sound and the coast. BirdWeb calls the species most common in lowland streamside habitat and orchards on the dry side [2]. State habitat mapping adds farmhouses and the trees beside stock tanks, and says the outer coast has none at all [3].",
        "The surprise is in the timing. Western Washington reaches its arrival mark on {west.arrive}, a few days before the east on {east.arrive}. The western sample is thin, so read that as a tie, not a lead. Western birds also fade out sooner in July.",
        "The west has gained orioles. They used to be rare breeders there, and increased as shade trees grew up around houses [2]. On May 15, 2025, birders at Joint Base Lewis-McChord watched a female carry nest material into a Douglas-fir, close to the tree used the year before. The pair's territory had been occupied each spring since 2022 [4].",
      ],
      table: {
        caption: "Bullock's Oriole, western and eastern Washington",
        rowHeader: "Side of the mountains",
        columns: [["Mark reached", "arrive"], ["Sightings highest", "peak"], ["Nine in ten done", "leaving"], ["Last one percent", "gone"]],
        noteHeader: "Where to search",
        rows: [
          { label: "West of 122°W", scope: "west", note: "River parks, suburbs with big trees" },
          { label: "East of 121°W", scope: "east", note: "Cottonwood creeks, orchards, farms" },
        ],
      },
    },
    {
      heading: "From the first scouts to an empty August",
      paragraphs: [
        "The curve for Washington has an odd shape. Arrival is in early May, yet reports keep building until {peak}, when parents are busy at the nest. Then it falls away. July averages {share07} per 1,000 bird reports, half the June figure of {share06}, and August just {share08}.",
        "The birds are not going straight to their winter homes. Bullock's Orioles are molt migrants: they stop in the thorn forest of Sinaloa in western Mexico to feed and replace their feathers, then finish the trip [5]. Summer rain makes that country rich in insects just as the Northwest interior dries out [6].",
        "Now and then one fails to leave. BirdWeb mentions lingerers into early winter at suet and hummingbird feeders [2].",
      ],
      curve: {
        title: "Bullock's Oriole in Washington, January to December",
        alt: "Weekly line showing that Bullock's Orioles arrive in Washington at the start of May, build to a high in early June and drop quickly through July to almost nothing by late August",
        caption: "Bullock's Oriole reports per 1,000 bird reports in Washington. Five years averaged by week.",
        species: ["bullocks-oriole"],
      },
    },
    {
      heading: "When did orioles arrive in Washington in recent years?",
      paragraphs: [
        "Three of the five years share one date. Scouts are seen about a week sooner, most often in the last week of April, so a single orange bird on Earth Day is early but not impossible.",
      ],
      table: {
        caption: "Washington's Bullock's Orioles, each year since 2021",
        rowHeader: "Year",
        columns: [["Scouts", "first"], ["Mark reached", "arrive"], ["Sightings highest", "peak"], ["Last one percent", "gone"]],
        noteHeader: "What stood out",
        rows: [
          { label: "2021", scope: "2021", note: "Finished a week before any other year" },
          { label: "2022", scope: "2022", note: "Longest to clear out" },
          { label: "2023", scope: "2023", note: "Only April arrival, earliest crest" },
          { label: "2024", scope: "2024", note: "Scouts nine days ahead" },
          { label: "2025", scope: "2025", note: "Slowest arrival, most records" },
        ],
      },
    },
    {
      heading: "What to offer Washington orioles, and for how long",
      paragraphs: [
        "Washington yards have a short window. Hang food on {putOut} and expect the best of it in May. A Grays Harbor bird columnist says they can be coaxed to feeders with orange slices, cherries and nectar [7]. Cherries are a local touch worth trying, since BirdWeb singles them out as a favorite fruit [2].",
      ],
      list: [
        "Orange or cherry halves on a spike, replaced before they mold.",
        "Sugar water at 1:6, sugar to water. [Work out a small batch](/tools/hummingbird-nectar-calculator) so that it is used fresh.",
        "A tray of mealworms in June, when there are young in the nest. Caterpillars and other small invertebrates are the natural diet [2].",
        "No jelly necessary. If you want to use it, read the cautions in the [oriole overview](/migration/orioles) first.",
      ],
      after: [
        "Fruit can come down in mid-July. The formal end date, {takeDown}, allows for late travelers. A hummingbird feeder can stay up well beyond it, and may serve the rare oriole that lingers.",
      ],
    },
    {
      heading: "Cottonwoods, cherries and clean water: Washington oriole habitat",
      paragraphs: [
        "The nest is a gray hanging basket, very often above water, in a cottonwood, willow or other hardwood [2]. Both parents feed the chicks, which leave after about two weeks. Those streamside trees are under pressure. BirdWeb names irrigation's demand on groundwater as the chief risk to oriole habitat in the state, and pesticides as another [2].",
        "At home, that suggests two jobs. Stop spraying, so that there are caterpillars to find. Then plant something that fruits early. The National Wildlife Federation quotes an oriole researcher saying serviceberries attract orioles, and recommends the western or Saskatoon kind from the Plains to the Pacific [8]. Washington's wildlife department lists it as a native shrub used by tanagers, grosbeaks and waxwings as well [9].",
      ],
    },
    {
      heading: "Other orioles in Washington are news",
      paragraphs: [
        "BirdWeb counted just four state records of the [Baltimore Oriole](/birds/baltimore-oriole), three from late May and June and one from November [10]. It lists three accepted records of the [Orchard Oriole](/birds/orchard-oriole) [11]. Both accounts were last revised in 2007, so the totals may have grown. If your bird has a solid black head and no orange on the cheek, take photographs and report it.",
      ],
    },
    {
      heading: "Bullock's Oriole in the states next door",
      paragraphs: [
        "Oregon is ahead, and Montana brings up the rear. Idaho and Washington share an arrival date.",
      ],
      table: {
        caption: "Bullock's Oriole dates across the Northwest",
        rowHeader: "State",
        columns: [["Mark reached", "arrive"], ["Last one percent", "gone"]],
        noteHeader: "Beside Washington",
        rows: [
          { label: "Oregon", scope: "@oregon", note: "A week sooner, gone sooner" },
          { label: "Idaho", scope: "@idaho", note: "Same arrival, slightly later finish" },
          { label: "Montana", scope: "@montana", note: "Six days later" },
        ],
      },
    },
  ],
  faqHeading: "Washington oriole questions and answers",
  faq: [
    { question: "Can I see an oriole in Seattle?", answer: "Yes, with patience. Marymoor Park in Redmond logged its first male of 2025 on a late May survey [12]. Parks with tall cottonwoods near water are the best bet." },
    { question: "Is the yellow and gray bird with the orange male his mate?", answer: "Very likely. BirdNote describes the female as a quieter yellow and gray, about the size of a blackbird [13]." },
    { question: "Why did orioles stop coming to my feeder in July?", answer: "They have probably gone. By {leaving} nine tenths of the year's records are already in." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "BirdWeb: Bullock's Oriole", url: "https://www.birdweb.org/Birdweb/bird/bullocks_oriole", accessed: READ },
    { id: 3, label: "NatureMapping Foundation, Washington Gap Analysis: Northern (Bullock's) Oriole distribution", url: "https://naturemappingfoundation.org/natmap/maps/wa/birds/WA_northern_oriole.html", accessed: READ },
    { id: 4, label: "Tweeters list: Joint Base Lewis-McChord Eagle's Pride monthly bird walk, May 15, 2025", url: "https://mailman1.u.washington.edu/pipermail/tweeters/2025-May/007124.html", accessed: READ },
    { id: 5, label: "Eastside Audubon: Bird of the Month, Bullock's Oriole (August 2019)", url: "https://www.eastsideaudubon.org/corvid-crier/2019/8/28/bullocks-oriole", accessed: READ },
    { id: 6, label: "The Tyee: Here come the songbirds, and why some leave early (March 22, 2021)", url: "https://thetyee.ca/News/2021/03/22/Here-Come-Songbirds-Leave-Early/", accessed: READ },
    { id: 7, label: "The Daily World: Grays Harbor Birds, Bullock's Oriole", url: "https://www.thedailyworld.com/?p=21307", accessed: READ },
    { id: 8, label: "National Wildlife Federation: Attracting Orioles (2005)", url: "https://www.nwf.org/Magazines/National-Wildlife/2005/Attracting-Orioles", accessed: READ },
    { id: 9, label: "Washington Department of Fish and Wildlife: Native plants and the birds that use them (PDF)", url: "https://wdfw.wa.gov/sites/default/files/2023-09/native-plants-birds.pdf", accessed: READ },
    { id: 10, label: "BirdWeb: Baltimore Oriole", url: "https://birdweb.org/BIRDWEB/bird/baltimore_oriole", accessed: READ },
    { id: 11, label: "BirdWeb: Orchard Oriole", url: "https://www.birdweb.org/birdweb/bird/orchard_oriole", accessed: READ },
    { id: 12, label: "Tweeters list: Marymoor Park survey, May 22, 2025", url: "https://mailman1.u.washington.edu/pipermail/tweeters/2025-May/007159.html", accessed: READ },
    { id: 13, label: "BirdNote: Bullock's Oriole, Blaze of Orange", url: "https://birdnote.org/node/10764", accessed: READ },
  ],
};
