import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const iowa: MigrationContent = {
  state: "iowa",
  keyword: "orioles arrive in Iowa",
  title: "When Do Orioles Arrive in Iowa? Late April, With a Long Stay",
  description: "Baltimore orioles arrive in Iowa around {arrive} and stay common until August. Dates for Des Moines and the north, plus jelly, oranges and shrubs.",
  h1: "When Do Orioles Arrive in Iowa?",
  image: photo("iowa-oriole", "Male Baltimore Oriole in white spring blossom, days after orioles arrive in Iowa", "A male Baltimore Oriole in white blossom in Iowa, May 5."),
  intro: [
    "Baltimore orioles arrive in Iowa around {arrive}, a little sooner than the first of May that many people here have in mind. What sets the state apart is what happens next. Orioles are reported nearly as often in June as in May, and after a quieter July they pick up again in August. Our [comparison of oriole arrivals](/migration/orioles) has the dates for the states they cross on the way.",
    "The dates come from {records} Baltimore and {orchard-oriole.records} Orchard Oriole reports logged from 2021 to 2025 [1]. Other birds, worked out the same way, are in the [calendar of migrating birds](/migration).",
  ],
  facts: [
    { label: "Des Moines, Iowa City", value: "{south.arrive}" },
    { label: "All Iowa", value: "{arrive}" },
    { label: "Northern counties", value: "{north.arrive}" },
    { label: "Regular until", value: "{gone}" },
  ],
  sections: [
    {
      heading: "April 26 or May 1? Why Iowa has two answers",
      paragraphs: [
        "An outdoor columnist in Marshalltown gives May 1 as the average return date for central Iowa [2], and the Iowa Natural Heritage Foundation says early May [3]. Neither is wrong. A single household notices its first oriole when one lands in its own yard. Our date marks the day the species becomes regular across thousands of reports, so it should fall somewhat earlier.",
        "It moved from {arrive.earliest} to {arrive.latest} over five springs. One of them, 2023, landed exactly on the columnist's May Day.",
      ],
      table: {
        caption: "Baltimore Oriole years in Iowa",
        rowHeader: "Year",
        columns: [["Forerunners", "first"], ["Established", "arrive"], ["Most talked about", "peak"], ["Regular until", "gone"]],
        noteHeader: "Observations",
        rows: [
          { label: "2021", scope: "2021", note: "Only two days between forerunners and the rest" },
          { label: "2022", scope: "2022", note: "Middle of the range throughout" },
          { label: "2023", scope: "2023", note: "Slowest spring, yet the earliest peak" },
          { label: "2024", scope: "2024", note: "Peak in June, when nests are active" },
          { label: "2025", scope: "2025", note: "Earliest to establish" },
        ],
      },
    },
    {
      heading: "Orioles arrive in Iowa for the summer, not just for May",
      paragraphs: [
        "In Missouri or Tennessee the Baltimore Oriole drops away once May is over. Here it barely moves: {share05} of every 1,000 bird reports in May and {share06} in June. July slips to {share07}, when parents are busy and quiet, and August brings {share08}. Not until September does it fall to {share09}.",
        "So an orange half put out on the Fourth of July is not wasted in Iowa. Baltimore parents that use a feeder bring their young to it once they have fledged [10], which is one good reason to keep a feeder going through the quiet weeks. If you have seen the adults in June, watch for duller, yellowish birds following them in late July and August.",
      ],
      curve: {
        title: "An Iowa summer of orioles",
        alt: "Chart showing Baltimore orioles arrive in Iowa in late April, hold a high level through June and return to strength in August, with the Orchard Oriole far lower and gone by late August",
        caption: "Baltimore and Orchard Oriole reports among every 1,000 in Iowa, weekly running average, five years.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
      after: [
        "The Orchard Oriole is the scarcer one, at {orchard-oriole.share06} per 1,000 in June, its best month. It is established by {orchard-oriole.arrive}, two days behind the Baltimore, and nearly absent after {orchard-oriole.gone}.",
      ],
    },
    {
      heading: "Des Moines to Decorah: four days",
      paragraphs: [
        "South of 41.7°N, which takes in Des Moines and Iowa City, the date is {south.arrive}. North of 42.5°N it is {north.arrive}. The lead hardly matters by the end, because both halves of the state lose their orioles within a day of each other, {south.gone} in the south and {north.gone} in the north.",
      ],
      list: [
        "South: feeders out {south.putOut}, forerunners from {south.first}, most reported {south.peak}.",
        "North: feeders out {north.putOut}, forerunners from {north.first}, most reported {north.peak}.",
      ],
      after: [
        "Look up early. The Heritage Foundation points out that orioles are easy to spot when they first return, before the trees leaf out [3].",
      ],
    },
    {
      heading: "Jelly, oranges and the Iowa feeding season",
      paragraphs: [
        "Grape jelly has a following here, and it attracts both species [4]. The Heritage Foundation's tip is to read the label and pass over jars with high fructose corn syrup or artificial sweeteners [3]. Offer it by the spoonful, not the bowl. National Geographic warns that a deep serving can leave a bird's feathers sticky [5].",
        "Oranges are simplest. The Iowa DNR suggests a halved orange or clementine on a nail or in an empty suet cage through spring and summer, and raisins or currants soaked overnight and patted dry [6]. For sugar water, the DNR's advice is to clean the feeder about every three days [6]. Make it weaker for orioles than for hummingbirds, one part sugar to six of water [5].",
        "Start by {putOut}. During June, when nestlings need protein, you can add mealworms, which Illinois's natural resources department includes among the foods orioles accept from a platform [7]. With so many birds about in August, there is no reason to quit before {takeDown}.",
      ],
    },
    {
      heading: "River trees and fruiting shrubs for Iowa orioles",
      paragraphs: [
        "The DNR calls wooded ground along a stream a songbird paradise, and the trees and shrubs it names for such places double as an oriole menu: hackberry, black cherry, red mulberry, elderberry, hawthorn and chokecherry [8]. The State Forest Nursery sells many native species, and a district forester can tell you which suit your soil [8].",
        "In town, pick one or two. [American elderberry](/plants/american-elderberry) fits a damp corner, and a [red mulberry](/plants/red-mulberry) wants space away from the patio. Leave out honeysuckle shrubs and autumn olive, which the DNR lists as invasives that shade out better plants [8].",
        "Distance from the house matters too. The DNR suggests setting new shrubs away from reflective windows so that birds drawn to the fruit do not hit the glass [8]. For nesting, Nebraska Extension recommends tall leafy trees at the edge of a wood, on a riverbank or in a small grove. Elm is a favorite, and disease-resistant American elm hybrids can now be planted again. Maples, sycamores and willows are used as well [9].",
      ],
    },
    {
      heading: "Iowa among its neighbors",
      paragraphs: [
        "Baltimore Orioles lead in all six bordering states. Iowa sits near the middle of the order in spring and in fall, while Missouri opens the season first and closes it last.",
      ],
      table: {
        caption: "Baltimore Oriole timing in states next to Iowa",
        rowHeader: "State",
        columns: [["Established", "arrive"], ["Regular until", "gone"]],
        noteHeader: "Against Iowa in spring",
        rows: [
          { label: "Missouri", scope: "@missouri", note: "Eight days before" },
          { label: "Illinois", scope: "@illinois", note: "One day before" },
          { label: "Nebraska", scope: "@nebraska", note: "Level" },
          { label: "Wisconsin", scope: "@wisconsin", note: "Two days after" },
          { label: "Minnesota", scope: "@minnesota", note: "Four days after" },
          { label: "South Dakota", scope: "@south-dakota", note: "Six days after" },
        ],
      },
    },
  ],
  faqHeading: "Iowa oriole questions",
  faq: [
    { question: "When should I stop feeding orioles in Iowa?", answer: "About {takeDown}. That is two weeks beyond the date when regular reports end, which leaves something for late birds from Minnesota and Canada." },
    { question: "Two male orioles are fighting over my jelly. What helps?", answer: "Set out a second dish some distance away. A Marshalltown photographer caught the same quarrel, and in the end every bird got a turn [2]." },
    { question: "Can I help orioles while they are migrating?", answer: "Yes. Turn off outdoor lights at night, keep cats indoors and mark large windows with tape or paint [3]. Most of Iowa's orioles pass in late April, May and late August." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Times-Republican, Marshalltown: Nature's paint brushes of color (May 2019)", url: "https://www.timesrepublican.com/news/outdoors-today/2019/05/natures-paint-brushes-of-color/", accessed: READ },
    { id: 3, label: "Iowa Natural Heritage Foundation: Welcome home, birds (March 2026)", url: "https://www.inhf.org/about-us/blog/2026/03/24/welcome-home-birds", accessed: READ },
    { id: 4, label: "Times-Republican, Marshalltown: Orioles are colorful May bird arrivals (April 2022)", url: "https://www.timesrepublican.com/news/outdoors-today/2022/04/orioles-are-colorful-may-bird-arrivals/", accessed: READ },
    { id: 5, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 6, label: "Iowa DNR: Bird Feeding 101 (November 2024)", url: "https://www.iowadnr.gov/news-release/2024-11-19/bird-feeding-101-attracting-birds-and-maintaining-feeders", accessed: READ },
    { id: 7, label: "Outdoor Illinois, Illinois Department of Natural Resources: Baltimore Orioles (2005)", url: "https://dnr.illinois.gov/content/dam/soi/en/web/dnr/oi/documents/june05orioles.pdf", accessed: READ },
    { id: 8, label: "Iowa DNR: Create your own backyard habitat oasis for Iowa's songbirds (February 2019)", url: "https://www.iowadnr.gov/news-release/2019-02-28/create-your-own-backyard-habitat-oasis-iowas-songbirds", accessed: READ },
    { id: 9, label: "Nebraska Extension in Lancaster County: Attracting Baltimore Orioles to Your Landscape", url: "https://lancaster.unl.edu/attracting-baltimore-orioles-your-landscape", accessed: READ },
    { id: 10, label: "Animal Diversity Web, University of Michigan: Icterus galbula, Baltimore oriole", url: "https://animaldiversity.org/accounts/Icterus_galbula/", accessed: READ },
  ],
};
