import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const arizona: MigrationContent = {
  state: "arizona",
  keyword: "hummingbirds arrive in Arizona",
  title: "When Do Hummingbirds Arrive in Arizona? Dates by Species",
  description: "Migrant hummingbirds arrive in Arizona from late February. Black-chinned and Broad-tailed settle in by {arrive}; Anna's never leaves. Dates by species.",
  h1: "When Do Hummingbirds Arrive in Arizona?",
  image: photo("arizona-hummingbird", "Black-chinned Hummingbird on a bare twig in Santa Cruz County, a species whose hummingbirds arrive in Arizona in March", "Santa Cruz County, August 31, near the end of its stay."),
  intro: [
    "Some hummingbirds arrive in Arizona in early March, and some were there already. The summer breeders, Black-chinned and Broad-tailed, both reach their typical date on {arrive}. Anna's, Costa's and Broad-billed Hummingbirds are present in every season, so for them there is nothing to wait for. The single Arizona row in our guide to [when hummingbirds arrive across the United States](/migration/hummingbirds) therefore tells only part of the story.",
    "No other state on this site has such a mix. Between 2021 and 2025 seven species each supplied at least three percent of Arizona's hummingbird sightings; the Black-chinned, our yardstick for spring, was logged {records} times [1]. An arrival date needs a quiet winter before it, for the reason given under [bird migration dates and their limits](/migration).",
  ],
  facts: [
    { label: "First Black-chins", value: "{first}" },
    { label: "Summer breeders settle", value: "{arrive}" },
    { label: "Rufous crowd", value: "{rufous-hummingbird.peak}" },
    { label: "Breeders gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Residents, breeders and passers-by",
      paragraphs: [
        "Sorting Arizona's hummingbirds into three groups makes the calendar readable. Arizona State Parks counts at least 17 species on the state list, many of them brief or accidental visitors [2]. These are the ones a garden is likely to meet.",
      ],
      list: [
        "Year-round: Anna's is the most frequently logged of all. Its first Arizona nest was found as recently as 1962, and in Tucson young have been seen in the nest in December [3].",
        "Desert specialist: Costa's breeds in late winter and spring among ocotillo, chuparosa and wolfberry [3].",
        "Summer breeders: the Black-chinned, nicknamed the summer hummer of southern Arizona, uses canyon woods, streamsides and towns but avoids open desert [3]. Broad-tails are common from March through August [2].",
        "Passers-by: the Rufous, in numbers from July to October and much more thinly on its way north in spring [2].",
      ],
      table: {
        caption: "Arizona's three datable migrants",
        rowHeader: "Species",
        columns: [["Settles in", "arrive"], ["Most sightings", "peak"], ["Winding down", "leaving"], ["Out of the state", "gone"]],
        noteHeader: "Keep in mind",
        rows: [
          { label: "Black-chinned", scope: "", note: "None in winter, so its dates are the cleanest" },
          { label: "Broad-tailed", scope: "broad-tailed-hummingbird", note: "Spring date swings by up to {days broad-tailed-hummingbird.arrive.earliest broad-tailed-hummingbird.arrive.latest} days between years" },
          { label: "Rufous", scope: "rufous-hummingbird", note: "The February date is the northbound trickle; the crowd comes in August" },
        ],
      },
    },
    {
      heading: "Why hummingbirds arrive in Arizona's low desert first",
      paragraphs: [
        "Tucson does not get its Black-chins first. South of 32.6°N the settled date is {south.arrive}, and above 34.2°N, in Prescott and Flagstaff country, {north.arrive}; yet the state as a whole reads {arrive}. The early birds must therefore be in the band between, the low country that holds Phoenix and Yuma.",
        "Fall sorts itself by height instead. Northern Arizona is done with the species by {north.gone}, the southeast two weeks later.",
      ],
    },
    {
      heading: "Ocotillo, the plant that makes the desert passable",
      paragraphs: [
        "A bird crossing the Sonoran Desert in March needs a plant that will be in flower when it gets there. Ocotillo comes closest. The Arizona-Sonora Desert Museum notes that flowering can begin in February at the lowest, southernmost sites and as late as May in grassland and woodland, with each stand in flower for about a month [4]. Strung together, those months span the whole northbound season.",
        "North of the Grand Canyon, on the Parashant plateau, ocotillos usually wait until late April and continue to early June [5]. Hummingbirds and bees drink from them there as well.",
        "Other links matter farther south. Museum researchers traced the spring route of the Rufous through Sonora and identified three possible nectar corridors, along the foothills, across the plains and down the Gulf coast, whose importance seems to change with each winter's rain [6]. A short stop takes one to two weeks of feeding, and in drought the whole journey stretches out [6]. The arithmetic is tight: two and a half grams of fat carry a Rufous about 650 miles in still air [6].",
      ],
    },
    {
      heading: "Broad-billed Hummingbirds are moving north",
      paragraphs: [
        "One species does not fit the groups above. The Broad-billed, red of bill and, in the male, blue of throat, used to be a bird of oak canyons near the Mexican border, breeding from March to October. State Parks reports that it has been spreading into streamside habitat in north-central Arizona, and that at feeders it seems to like long evening sessions [2]. In our records it is the second most frequent hummingbird in the state, and its winter level is about a third of its spring level, so some birds now stay.",
      ],
    },
    {
      heading: "Reading the Black-chinned curve",
      paragraphs: [
        "Compared with eastern states the Arizona line is a mesa. It goes up steeply in March, stays level from April to August at {share04} to {share08} per 1,000 bird sightings, and slopes off through September. The August spike so typical of Ruby-throat country is missing.",
      ],
      curve: {
        title: "Black-chinned and Rufous Hummingbirds in Arizona by date",
        alt: "Chart of two migrant hummingbirds in Arizona: Black-chinned on a broad plateau from April to August, Rufous with a small spring bump and a late-summer peak",
        caption: "Sightings per 1,000 of all birds sighted in Arizona, seven-day smoothing, 2021 to 2025 combined.",
        species: ["black-chinned-hummingbird", "rufous-hummingbird"],
      },
      after: [
        "The summer rains bring the greatest variety. When the monsoon has set the desert flowering, several species overlap on their way to Mexico, and Rufous may be jousting for blossoms as early as July [3]. Audubon's guide adds a twist for Anna's: many Arizona birds go west to California in mid-spring once nesting is done and come back in late summer [7].",
      ],
    },
    {
      heading: "Consistency from 2021 to 2025",
      paragraphs: [
        "Desert springs may be fickle, but not for this bird. Its first run of sightings fell between {first.earliest} and {first.latest} in all five years.",
      ],
      table: {
        caption: "Black-chinned Hummingbird in Arizona",
        rowHeader: "Year",
        columns: [["First run", "first"], ["Settles in", "arrive"], ["Out of the state", "gone"], ["Sightings", "records"]],
        noteHeader: "Footnote",
        rows: [
          { label: "2021", scope: "2021", note: "Within a day of the median" },
          { label: "2022", scope: "2022", note: "Quickest to settle" },
          { label: "2023", scope: "2023", note: "Matches 2021 almost to the day" },
          { label: "2024", scope: "2024", note: "Off the map a day sooner than the rest" },
          { label: "2025", scope: "2025", note: "Slowest to settle and last to go" },
        ],
      },
    },
    {
      heading: "Feeders in a state with no off-season",
      paragraphs: [
        "In Phoenix, Tucson and Yuma simply leave a feeder up. Anna's will use it in January and the migrants will find it in March. In Flagstaff and the White Mountains treat it as seasonal, starting about {north.putOut} and stopping about {north.takeDown}.",
        "Desert sun spoils sugar water fast, so hang it in shade, fill it half full and change it more often than you think necessary; the [hummingbird feeder cleaning intervals](/migration/hummingbirds) are listed separately. If you would rather plant than pour, ocotillo and chuparosa need no refilling, and [the Arizona bird guide](/birds-by-location/arizona) covers what else they bring in.",
      ],
    },
    {
      heading: "Arizona beside the rest of the Southwest",
      paragraphs: [
        "The Black-chinned is also the main spring migrant in three adjoining states, which allows a fair comparison.",
      ],
      table: {
        caption: "Black-chinned arrival across the region",
        rowHeader: "State",
        columns: [["Settles in", "arrive"], ["Out of the state", "gone"]],
        noteHeader: "Lag",
        rows: [
          { label: "Nevada", scope: "@nevada", note: "Nearly three weeks" },
          { label: "New Mexico", scope: "@new-mexico", note: "Three and a half weeks" },
          { label: "Utah", scope: "@utah", note: "Four weeks" },
          { label: "California", scope: "@california", note: "Dominated by resident species, so undated" },
        ],
      },
    },
  ],
  faqHeading: "Frequently asked in Arizona",
  faq: [
    { question: "Which hummingbird is at my Phoenix feeder in December?", answer: "Almost certainly an Anna's, possibly a Costa's. Both remain through winter, whereas the winter level of the Black-chinned is nil [1]." },
    { question: "When is the best time to see many species at once?", answer: "Late summer in the southeast. The Desert Museum puts the greatest variety at that season, as several species head south together [3], and Rufous sightings top out around {rufous-hummingbird.peak}." },
    { question: "Do Arizona's hummingbirds nest in spring like everyone else's?", answer: "Not all of them. Anna's may have nestlings in December and Costa's breeds from late winter, while Black-chinned and Broad-billed nest from April through July [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Arizona State Parks and Trails: Arizona Hummingbirds", url: "https://azstateparks.com/arizona-hummingbirds", accessed: READ },
    { id: 3, label: "Arizona-Sonora Desert Museum, A Natural History of the Sonoran Desert: Hummingbirds", url: "https://desertmuseum.org/books/nhsd_hummingbirds.php", accessed: READ },
    { id: 4, label: "Arizona-Sonora Desert Museum: Fouquieriaceae (ocotillo family)", url: "https://desertmuseum.org/books/nhsd_fouquieriaceae.php", accessed: READ },
    { id: 5, label: "National Park Service, Grand Canyon-Parashant: Ocotillo", url: "https://home.nps.gov/para/learn/nature/ocotillo.htm", accessed: READ },
    { id: 6, label: "Arizona-Sonora Desert Museum, Migratory Pollinators Program: Rufous Hummingbirds", url: "https://desertmuseum.org/pollination/hummingbirds.php", accessed: READ },
    { id: 7, label: "Audubon Field Guide: Anna's Hummingbird", url: "https://www.audubon.org/field-guide/bird/annas-hummingbird", accessed: READ },
  ],
};
