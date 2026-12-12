import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const ohio: MigrationContent = {
  state: "ohio",
  keyword: "orioles arrive in Ohio",
  title: "When Do Orioles Arrive in Ohio? Dates for Both Species",
  description: "Baltimore orioles arrive in Ohio around {arrive}, with Orchard Orioles a day apart. See dates for Cincinnati and Cleveland, and when the fruit goes out.",
  h1: "When Do Orioles Arrive in Ohio?",
  image: photo("ohio-oriole", "Male Baltimore Oriole perched above half an orange, two weeks after orioles arrive in Ohio", "A male Baltimore Oriole beside an orange half in Lucas County, Ohio, May 6."),
  intro: [
    "Orioles arrive in Ohio in the last third of April, earlier than many gardeners expect. The Baltimore Oriole's typical date is {arrive}, and the smaller Orchard Oriole is there on {orchard-oriole.arrive}. Compare that with the rest of the country on our page of [when orioles arrive in each state](/migration/orioles).",
    "Behind the Baltimore figure stand {records} reports made in Ohio from 2021 to 2025, and {orchard-oriole.records} more cover the Orchard [1]. Our [guide to how migration dates are calculated](/migration) sets out the arithmetic. Put your oranges out by {putOut} and you will be ahead of nearly all of them.",
  ],
  facts: [
    { label: "Baltimore arrives", value: "{arrive}" },
    { label: "Orchard arrives", value: "{orchard-oriole.arrive}" },
    { label: "Most reported", value: "{peak}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Orioles arrive in Ohio from Cincinnati northward",
      paragraphs: [
        "South of 39.5°N, a strip that includes Cincinnati and the river towns, Baltimore Orioles are established on {south.arrive}. Along Lake Erie, north of the 41st parallel, the same point comes on {north.arrive}. So the state fills in {days south.arrive north.arrive} days. Peak reporting is more widely spaced: {south.peak} in the south and {north.peak} in the lake counties, where the buildup takes longer.",
        "Extension staff at Ohio State have watched the northward push from their own yards. One set out a nectar feeder on the last day of April and had orioles on it the following day [2]. A colleague writing in May 2020 called the Baltimore Oriole the main attraction of her garden that month [3].",
      ],
      table: {
        caption: "Baltimore Orioles at each end of Ohio",
        rowHeader: "Area",
        columns: [["Early birds", "first"], ["Settled in", "arrive"], ["Peak", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "For your yard",
        rows: [
          { label: "Below 39.5°N", scope: "south", note: "Oranges out in the first week of April" },
          { label: "Above 41°N", scope: "north", note: "The second week of April will do" },
        ],
      },
    },
    {
      heading: "Two Ohio orioles, two different summers",
      paragraphs: [
        "The species reach Ohio together but do not keep the same calendar afterward. In May the Baltimore accounts for {share05} of every 1,000 bird reports. By July it is down to {share07}, then August brings a modest rebound to {share08}. The Orchard is at its best in June, with {orchard-oriole.share06} per 1,000, and has almost vanished in August at {orchard-oriole.share08}.",
        "Nine tenths of the Orchard's year is over by {orchard-oriole.leaving}. For the Baltimore that point falls on {leaving}. If you want to see the chestnut one, look in June, not in August. Males are easy to tell apart. Females are trickier: an Orchard female is small and yellow-green with none of the orange tone of a Baltimore [4]. Our [Orchard Oriole profile](/birds/orchard-oriole) shows both.",
      ],
      curve: {
        title: "Ohio's two orioles, week by week",
        alt: "Line chart of when orioles arrive in Ohio: both species rise in late April, the Orchard Oriole fades in July and the Baltimore Oriole in September",
        caption: "Share of all bird reports in Ohio, per 1,000, smoothed over seven days and averaged across 2021–2025.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "How much does an Ohio spring vary?",
      paragraphs: [
        "Very little. The earliest of five arrival dates was {arrive.earliest} and the latest {arrive.latest}. The first scattered birds were logged between {first.earliest} and {first.latest}. A cold April may make a yard feel empty, but the statewide date has not moved by so much as a week. That steadiness is useful: you can write one reminder on the calendar and leave it there.",
      ],
      table: {
        caption: "Baltimore Oriole in Ohio by year",
        rowHeader: "Spring of",
        columns: [["Early birds", "first"], ["Settled in", "arrive"], ["Peak", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "What stood out",
        rows: [
          { label: "2021", scope: "2021", note: "Slowest of the set, from first bird to peak" },
          { label: "2022", scope: "2022", note: "Right on the five-year median" },
          { label: "2023", scope: "2023", note: "A week between the vanguard and the main body" },
          { label: "2024", scope: "2024", note: "The earliest peak, and the earliest finish" },
          { label: "2025", scope: "2025", note: "First to settle in, with {2025.records} reports" },
        ],
      },
    },
    {
      heading: "Feeding orioles in Ohio, month by month",
      paragraphs: [
        "Ohio State's garden bulletin suggests having feeders up about a week before you expect the visitors, since the earliest birds gamble on finding enough food [2]. Summit County's Master Gardeners go further and name mid-April [5]. Our own date of {putOut} builds in a little more room. A workable plan:",
      ],
      list: [
        "April: one orange, halved and spiked where it can be seen from above. The Summit County gardeners also use red or purple grapes [5].",
        "May: add nectar at [six parts water to one part sugar](/tools/hummingbird-nectar-calculator) and a teaspoon of grape jelly. Orange halves and jelly are the two fruit foods Ohio State's writer singles out [3].",
        "June and July: expect quiet. Orioles switch to insects, so offer mealworms if you want to keep something on the tray.",
        "August: refill the nectar for birds fueling up. Fruit and sugar convert readily to energy for the flight [5].",
        "After {takeDown}: wash everything and store it.",
      ],
      after: [
        "Small portions and frequent cleaning matter more than variety. The reasons, and the case against big bowls of jelly, are on the [national oriole page](/migration/orioles).",
      ],
    },
    {
      heading: "Trees an Ohio oriole will use",
      paragraphs: [
        "Baltimore Orioles like open woodland and large shade trees, including suburban ones. The female hangs her nest 25 to 30 feet up at the tip of a branch, and it may last for years, though it is seldom used twice [5]. In winter, when the leaves are down, look for a gray pouch to learn whether a pair was overhead all summer.",
        "For fruit, start with serviceberry. Ohio State University Extension names downy and Allegheny serviceberry as the most widespread kinds in the state, says the berries ripen before most native fruit, and lists orioles among the birds that favor them [6]. Any of them fits a small lot; our [serviceberry guide](/plants/canadian-serviceberry) covers a close eastern relative. With more room, plant black cherry or an oak: the same guide ranks the cherry genus second only to oaks for the number of caterpillars it supports [6]. Caterpillars are what a nesting oriole hunts.",
        "Skip the insecticide. The Summit County gardeners count spongy moths and tent caterpillars among an oriole's prey, and warn that sprays can harm the birds as well as their food [5].",
      ],
    },
    {
      heading: "Ohio's neighbors compared",
      paragraphs: [
        "Orioles are due in Kentucky {days @kentucky.arrive arrive} days before Ohio and in Michigan {days arrive @michigan.arrive} days after it. Departure runs the other way by about the same margin: the farther south, the later the last birds.",
      ],
      table: {
        caption: "Baltimore Oriole dates around Ohio",
        rowHeader: "State",
        columns: [["Settled in", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Next to Ohio",
        rows: [
          { label: "Kentucky", scope: "@kentucky", note: "Earliest of the group, and the last to empty" },
          { label: "West Virginia", scope: "@west-virginia", note: "Two days ahead" },
          { label: "Indiana", scope: "@indiana", note: "One day ahead" },
          { label: "Pennsylvania", scope: "@pennsylvania", note: "Two days behind, same finish" },
          { label: "Michigan", scope: "@michigan", note: "Four days behind" },
        ],
      },
    },
  ],
  faqHeading: "Questions about orioles in Ohio",
  faq: [
    { question: "Is April 15 too early for an Ohio oriole feeder?", answer: "No. In the Cincinnati area the first regular birds turn up around {south.first}, so mid-April is just in time there and a little early on the lake." },
    { question: "Why did my orioles vanish after Memorial Day?", answer: "They are probably nesting nearby. Reports fall by more than half from May to July and recover slightly in August, when young birds are on the move." },
    { question: "When do orioles leave Ohio?", answer: "Orchards are nearly gone by {orchard-oriole.gone} and Baltimores by {gone}. A sighting in October is unusual and worth reporting." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Ohio State University Extension, Buckeye Yard and Garden Line: Act Now to Attract Colorful Visitors to Your Yard (May 2017)", url: "https://bygl.osu.edu/node/743", accessed: READ },
    { id: 3, label: "Ohio State University Extension, Buckeye Yard and Garden Line: spring migrants in the backyard (May 2020)", url: "https://bygl.osu.edu/node/1553", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Orchard Oriole", url: "https://www.audubon.org/field-guide/bird/orchard-oriole", accessed: READ },
    { id: 5, label: "Signal Akron with the Summit County Master Gardeners: The Baltimore oriole, a golden, sturdy songbird", url: "https://signalakron.org/the-baltimore-oriole-in-oh/", accessed: READ },
    { id: 6, label: "Ohio State University Extension, HYG-5815: Native Trees, Creating Living Landscapes (May 2023)", url: "https://ohioline.osu.edu/factsheet/hyg-5815", accessed: READ },
  ],
};
