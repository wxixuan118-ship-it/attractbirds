import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const minnesota: MigrationContent = {
  state: "minnesota",
  keyword: "orioles arrive in Minnesota",
  title: "Orioles Arrive in Minnesota: Twin Cities and Duluth Dates",
  description: "Orioles arrive in Minnesota on {arrive} in a typical year and reach Duluth about {north.arrive}. Dates by year, cold-spring feeding tips and native fruit.",
  h1: "The Date Orioles Arrive in Minnesota",
  image: photo("minnesota-oriole", "Male Baltimore Oriole next to an orange cut in half on a deck rail, after orioles arrive in Minnesota", "A male Baltimore Oriole at a halved orange in Minnesota, May 26."),
  intro: [
    "Orioles arrive in Minnesota as April turns to May. In three of the last five years the Baltimore Oriole reached its arrival mark on exactly the same date, {arrive}; in the other two it was {arrive.latest}. Most of the country has its orioles sooner, as the [state-by-state oriole dates](/migration/orioles) make clear.",
    "We counted {records} Minnesota records of the species from 2021 to 2025 [1]. An explanation of the arithmetic sits with our [bird migration calendars](/migration).",
  ],
  facts: [
    { label: "Twin Cities and south", value: "{south.arrive}" },
    { label: "Duluth and north woods", value: "{north.arrive}" },
    { label: "Busiest reports", value: "{peak}" },
    { label: "Feeder in", value: "{takeDown}" },
  ],
  sections: [
    {
      heading: "From Rochester to Duluth in six days",
      paragraphs: [
        "South of 45.2°N, a line just above Minneapolis, the orioles are settled by {south.arrive}. North of 46.7°N they need until {north.arrive}. Duluth author Laura Erickson chose mid-May for one of her very first radio scripts in 1986, calling it the week orioles show up in the city and the time to hang oranges in a shade tree [2].",
        "That fits. The northern peak is {north.peak}, a few days behind the {south.peak} crest farther south. Departure closes the gap again. The two halves of the state reach the last one percent of their records on {south.gone} and {north.gone}, so a northern yard simply has a shorter season.",
      ],
      table: {
        caption: "Two Minnesotas, two oriole springs",
        rowHeader: "Part of the state",
        columns: [["Vanguard", "first"], ["In residence", "arrive"], ["Busiest", "peak"], ["All but over", "gone"]],
        noteHeader: "Oranges out",
        rows: [
          { label: "South of 45.2°N", scope: "south", note: "{south.putOut}" },
          { label: "North of 46.7°N", scope: "north", note: "{north.putOut}" },
        ],
      },
    },
    {
      heading: "Hungry orioles in a cold Minnesota May",
      paragraphs: [
        "The spring of 2011 showed what feeders are for. May was chilly, insects hatched behind schedule, and readers of the Saint Paul bird club's column wrote in about eight to ten orioles at a time at their jelly, orange halves and even peanuts. The columnist's explanation was hunger: birds that would normally hunt caterpillars high in the canopy had come down for whatever they could get [3].",
        "So do not judge your yard by one quiet year. In a warm May the treetops may be supplying everything. In a cold one, be ready with more fruit and nectar than you think you need:",
      ],
      list: [
        "Oranges, halved and fixed to a twig or nail, from {putOut}.",
        "Sugar water mixed thin, six parts water to one of sugar. Our [calculator for nectar](/tools/hummingbird-nectar-calculator) gives cup and quart amounts.",
        "Mealworms, live or soaked, as the nearest thing to a caterpillar.",
        "Jelly, if at all, by the teaspoon. Erickson recommended it for years. In 2023, after hummingbirds reached a Wisconsin wildlife hospital coated in it, she took the advice back and now says no [4].",
      ],
      after: [
        "Erickson also noticed that oranges lose their pull by early June [2]. Nectar can stay up all summer. Feeder types and washing are dealt with in the [oriole guide for all states](/migration/orioles).",
      ],
    },
    {
      heading: "Do orioles arrive in Minnesota at the same time each year?",
      paragraphs: [
        "Very nearly. What changes is the lead-in. In 2022 the vanguard was a week ahead of the main body; in 2023 it was two days.",
      ],
      table: {
        caption: "Minnesota's Baltimore Orioles, five seasons",
        rowHeader: "Season",
        columns: [["Vanguard", "first"], ["In residence", "arrive"], ["Busiest", "peak"], ["All but over", "gone"]],
        noteHeader: "How it went",
        rows: [
          { label: "2021", scope: "2021", note: "On time, then nearly three weeks to the busiest day" },
          { label: "2022", scope: "2022", note: "Four days behind, and last to finish" },
          { label: "2023", scope: "2023", note: "Late vanguard, no waiting after it" },
          { label: "2024", scope: "2024", note: "On time, done by early September" },
          { label: "2025", scope: "2025", note: "On time, with the soonest busy period" },
        ],
      },
    },
    {
      heading: "Where Minnesota's orioles nest",
      paragraphs: [
        "Almost everywhere. Volunteers on the state breeding bird atlas, which ran from 2009 to 2013, reported the Baltimore Oriole from every county except Cook, at the tip of the Arrowhead. It is scarce only in the northeastern forests. Clearing of the woods let it spread north, and prairie shelterbelts let it spread west. The authors estimated a breeding population of roughly 3.2 million birds, with nesting confirmed in 75 of 87 counties [5].",
        "In the metro area, look along the river. The National Park Service recommends Hidden Falls, Crosby Farm and Fort Snelling State Park, all with floodplain forest, and gives May through September as the season [6]. The service also explains a change in habits. Orioles used to favor the drooping tips of American elms. Dutch elm disease took most of the big ones, and the birds now weave in other trees [6].",
      ],
    },
    {
      heading: "The other oriole, in the prairie counties",
      paragraphs: [
        "Orchard Orioles come on {orchard-oriole.arrive}, after most Baltimores. They like open ground with small trees, not deep shade. The atlas found them in 13 percent of surveyed blocks and in 69 of 87 counties, concentrated along the Mississippi, Minnesota and Red rivers, and noted that the species is slowly pushing north [7].",
        "At {orchard-oriole.share06} per 1,000 bird reports in June, against {share06} for the Baltimore, they reward a deliberate search. Give up after {orchard-oriole.gone}. The [Orchard Oriole profile](/birds/orchard-oriole) covers the chestnut male and his greenish-yellow mate.",
      ],
      curve: {
        title: "Minnesota's two orioles through the year",
        alt: "Graph showing that orioles arrive in Minnesota around the first of May, with Baltimore Orioles highest in mid-May and Orchard Orioles highest in June",
        caption: "Oriole reports for each 1,000 bird reports in Minnesota, by week, with five years combined.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Fruit and flowers a Minnesota oriole will use",
      paragraphs: [
        "Inland serviceberry grows wild across north-central Minnesota. It is hardy, lives up to 50 years and fruits best in sun, according to the state Board of Water and Soil Resources, which suggests elderberry, American plum and red oak as companions [8]. If you garden in the south of the state, our page on [American elderberry](/plants/american-elderberry) explains how to grow it.",
        "For nectar, the Department of Natural Resources keeps a list of native wildflowers for hummingbirds and orioles. Columbine, cardinal flower, Michigan lily and several blazing stars are on it [9].",
      ],
    },
    {
      heading: "Around Minnesota: who gets orioles when",
      paragraphs: [
        "The wave comes up the Mississippi Valley, so the states to the south and east have a short lead and the Dakotas trail.",
      ],
      table: {
        caption: "Baltimore Oriole timing, Minnesota's neighbors",
        rowHeader: "State",
        columns: [["In residence", "arrive"], ["All but over", "gone"]],
        noteHeader: "Gap to Minnesota",
        rows: [
          { label: "Iowa", scope: "@iowa", note: "Four days in front" },
          { label: "Wisconsin", scope: "@wisconsin", note: "Two days in front" },
          { label: "South Dakota", scope: "@south-dakota", note: "Two days after" },
          { label: "North Dakota", scope: "@north-dakota", note: "Six days after" },
        ],
      },
    },
  ],
  faqHeading: "Minnesota oriole FAQ",
  faq: [
    { question: "Is the middle of May too late to start with oranges?", answer: "You will still catch some, because that is close to the peak of {peak}. Better to have the fruit up in the second half of April, before the first ones pass." },
    { question: "When do the last orioles leave Minnesota?", answer: "Most depart in August. Nine tenths of the year's records are in by {leaving}, and only about one in a hundred comes after {gone}." },
    { question: "Is yarn safe as nest material?", answer: "Only in short lengths. Erickson's limit was about four inches, because an oriole can be strangled by anything longer [2]. Plant fibers are a safer gift." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Laura Erickson, For the Birds radio program: Oriole (May 1986)", url: "https://lauraerickson.com/radio/program/10282/oriole", accessed: READ },
    { id: 3, label: "Saint Paul Bird Alliance: Spring's cold brought bright birds to feeders (June 2011)", url: "https://saintpaulbirdalliance.org/2011/06/springs-cold-brought-bright-birds-feeders/", accessed: READ },
    { id: 4, label: "Iron Mountain Daily News: A case against grape jelly for the birds, quoting Laura Erickson (May 2026)", url: "https://www.ironmountaindailynews.com/news/local-news/2026/05/a-case-against-grape-jelly-for-the-birds/", accessed: READ },
    { id: 5, label: "Minnesota Breeding Bird Atlas: Baltimore Oriole", url: "https://mnbirdatlas.org/species/baltimore-oriole/", accessed: READ },
    { id: 6, label: "National Park Service, Mississippi National River and Recreation Area: Baltimore Oriole", url: "https://www.nps.gov/miss/learn/nature/birdsbalt.htm", accessed: READ },
    { id: 7, label: "Minnesota Breeding Bird Atlas: Orchard Oriole", url: "https://mnbirdatlas.org/species/orchard-oriole/", accessed: READ },
    { id: 8, label: "Minnesota Board of Water and Soil Resources: Featured plant, inland serviceberry (June 2026, PDF)", url: "https://bwsr.state.mn.us/sites/default/files/2026-05/featured_plant_june_2026_inland_serviceberry.pdf", accessed: READ },
    { id: 9, label: "Minnesota Department of Natural Resources: Native plants for wildlife", url: "https://www.dnr.state.mn.us/rys/in/wildlife.html", accessed: READ },
  ],
};
