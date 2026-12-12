import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const michigan: MigrationContent = {
  state: "michigan",
  keyword: "hummingbirds arrive in Michigan",
  title: "When Do Hummingbirds Arrive in Michigan? U.P. & Lower Dates",
  description: "Hummingbirds arrive in Michigan around {arrive}, and about {upper.arrive} in the Upper Peninsula, where the season ends by {upper.gone}. Feeder dates and early nectar.",
  h1: "When Do Hummingbirds Arrive in Michigan?",
  image: photo("michigan-hummingbird", "Ruby-throated Hummingbird perched among garden flowers in Holland, months after hummingbirds arrive in Michigan", "Holland, on Lake Michigan, September 15."),
  intro: [
    "Hummingbirds arrive in Michigan as April turns into May. For the Lower Peninsula that means {south.arrive} or thereabouts; north of the Mackinac Bridge it is {upper.arrive}. They are brief guests, and in the Upper Peninsula the visit is over by {upper.gone}. Only seven states are later in our ranking of [hummingbird arrival by state](/migration/hummingbirds).",
    "Behind those days stand {records} Ruby-throated Hummingbird checkmarks from Michigan birders, 2021 to 2025, corrected for how many people were out looking [1]. The correction is spelled out under [calculating bird migration dates](/migration).",
  ],
  facts: [
    { label: "Lower Michigan", value: "{south.arrive}" },
    { label: "Upper Peninsula", value: "{upper.arrive}" },
    { label: "U.P. clears out", value: "{upper.gone}" },
    { label: "Detroit clears out", value: "{south.gone}" },
  ],
  sections: [
    {
      heading: "Two peninsulas, two seasons",
      paragraphs: [
        "The Straits split the state's hummingbird year unevenly. Spring differs by only {days south.arrive upper.arrive} days. Fall differs by {days south.gone upper.gone}. Add it up and a feeder in Ann Arbor earns its keep for about three weeks longer than one in Marquette.",
        "The U.P. date has local support. Scot Stewart, who has written about birds in Marquette for many years, says the first come back in early May, as they did again in 2026, though some households don't notice one until later [2]. He reported that in 2025 the Lake Superior shore lit up with sightings on May 5, a day or two sooner than the spring before [3].",
        "High numbers come sooner up there too. The northern peak falls around {upper.peak}, against {south.peak} below 43°N, most likely because birds that nested beside Superior are already on the move while southern Michigan is still filling up.",
      ],
      table: {
        caption: "Michigan at its extremes",
        rowHeader: "Region",
        columns: [["Trickle starts", "first"], ["Arrival", "arrive"], ["Maximum", "peak"], ["Cleared out", "gone"]],
        noteHeader: "Covers",
        rows: [
          { label: "Southern tier", scope: "south", note: "Detroit, Ann Arbor, Kalamazoo, Grand Rapids suburbs south" },
          { label: "Upper Peninsula", scope: "upper", note: "Everything above 45.8°N, from St. Ignace to Copper Harbor" },
        ],
      },
    },
    {
      heading: "Landing before the flowers open",
      paragraphs: [
        "Early May in the north is a lean time. Stewart describes hummingbirds nearly always coming back to near-barren ground with few blossoms, and he lists what keeps them alive: sap wells drilled by Yellow-bellied Sapsuckers in birch and willow, the willow catkins themselves, whose flowers give nectar, and the insects both attract [3]. Some birds, he adds, fly straight to the spot where last summer's feeder hung.",
        "The gamble of coming too soon is real. Allen Chartier, who has banded hummingbirds in Michigan since 2001, told Michigan Public that snow after an early return can kill them, and the station adds that they survive real cold for perhaps a day [4]. The same report gave March 17 as the earliest arrival he knew of; the previous record had been April 1 [4].",
        "Not every bird you see in early May will stay. Some of the first ones in the central U.P., Stewart thinks, are only resting on the way to Canada [2]. Pamela Rasmussen, a zoologist at Michigan State University, adds the longer view: warmth arrives sooner on the wintering grounds, so hummingbirds set off sooner, while flowers and insects at this end are advancing as well. At the time she judged the population stable [4].",
      ],
    },
    {
      heading: "When hummingbirds arrive in Michigan, year against year",
      paragraphs: [
        "The quick spring of 2025 and the reluctant one of 2023 are a week apart. Notice how little that changed the other end: from 2021 to 2025 the clear-out date took only three values, all inside five days.",
      ],
      table: {
        caption: "Statewide dates",
        rowHeader: "Year",
        columns: [["Trickle starts", "first"], ["Arrival", "arrive"], ["Maximum", "peak"], ["Cleared out", "gone"]],
        noteHeader: "Character",
        rows: [
          { label: "2021", scope: "2021", note: "Average in and slightly slow out" },
          { label: "2022", scope: "2022", note: "Eight-day trickle first" },
          { label: "2023", scope: "2023", note: "Last in, last out" },
          { label: "2024", scope: "2024", note: "Compact: trickle and wave four days apart" },
          { label: "2025", scope: "2025", note: "First in, by two days" },
        ],
      },
    },
    {
      heading: "From ten in a thousand to nothing",
      paragraphs: [
        "In July roughly {share07} of every 1,000 bird checkmarks in Michigan are Ruby-throats. August lifts that to {share08}; September still manages {share09}; October, {share10}. That is a steep drop, and it is why a feeder that was mobbed on Labor Day can stand deserted before the month is out.",
        "Stewart ties the late-summer crowd to the calendar of the nest: once females have fledged their young, after July, both generations show up in gardens [2].",
      ],
      curve: {
        title: "Michigan's hummingbird year",
        alt: "Curve of when hummingbirds arrive in Michigan: flat at zero until late April, a fast rise in May, a summit in late August and an abrupt end in late September",
        caption: "Ruby-throated checkmarks per 1,000 bird checkmarks, Michigan, weekly mean over five years.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Five native plants for a short summer",
      paragraphs: [
        "Lindsey Kerr of Michigan State University Extension recommends trumpet-shaped native flowers, naming columbine, cardinal flower, bee balm and hairy beardtongue, and reminds gardeners that nesting females need insects as much as nectar [5]. Her other point is neighborly: one yard rarely does it alone, and a street with several flower gardens has better odds [5].",
      ],
      list: [
        "Wild columbine blooms in spring [6] and is the closest thing to a welcome mat for May arrivals.",
        "Bee balm takes over in summer, and bumblebees and swallowtails share it with Ruby-throats [7].",
        "Cardinal flower and jewelweed finish the job. Jewelweed runs from June to September [8], right up to the Upper Peninsula's clear-out date.",
      ],
      after: [
        "With barely {days arrive gone} days between arrival and clear-out, gaps in bloom are costly. If you have room for only one addition, choose whatever flowers in May.",
      ],
    },
    {
      heading: "Feeder plan by peninsula",
      paragraphs: [
        "In the Lower Peninsula have nectar waiting by {south.putOut} and stop after {south.takeDown}. In the U.P. the window is {upper.putOut} to the first days of October. When an April frost is forecast, bring the bottle in overnight.",
        "Everything that applies in all fifty states, from the sugar ratio to why a late feeder won't delay anyone, is in the [national hummingbird feeder guide](/migration/hummingbirds). Whatever model you buy, make sure it comes apart for washing. [Cardinal flower](/plants/cardinal-flower) is the plant to pair with it, since it opens when the crowd is largest.",
      ],
    },
    {
      heading: "Around the Great Lakes",
      paragraphs: [
        "Michigan is neither first nor last among its neighbors. Water to the west and south does not seem to hold the birds up much.",
      ],
      table: {
        caption: "Arrival around the lakes",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Cleared out", "gone"]],
        noteHeader: "Versus Michigan",
        rows: [
          { label: "Indiana", scope: "@indiana", note: "One week sooner and nine days longer" },
          { label: "Ohio", scope: "@ohio", note: "Six days sooner" },
          { label: "Wisconsin", scope: "@wisconsin", note: "A day later, a mirror image across the lake" },
          { label: "Minnesota", scope: "@minnesota", note: "Last of the four to start" },
        ],
      },
    },
  ],
  faqHeading: "Michigan hummingbird FAQ",
  faq: [
    { question: "Should a Michigan feeder go up in April?", answer: "Yes, in its second half. {putOut} suits most of the state, and north of the bridge {upper.putOut} is soon enough." },
    { question: "When do hummingbirds leave the Upper Peninsula?", answer: "The bulk of activity is past by {upper.leaving} and regular reports stop near {upper.gone}. In one of the five years a few late reports stretched the tail into November." },
    { question: "Are there other hummingbirds in Michigan?", answer: "Rarely. Ruby-throats supply over 99 percent of the reports [1]. The Rufous is the western species most often mentioned around Marquette [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "The Mining Journal, Marquette: Hummingbirds favor Superiorland (August 2026)", url: "https://www.miningjournal.net/news/front-page-news/2026/08/hummingbirds-favor-superiorland/", accessed: READ },
    { id: 3, label: "The Mining Journal: What's Flying, Spring arrives with its feathered friends (May 2025)", url: "https://www.miningjournal.net/life/friday-outdoors/2025/05/whats-flying-spring-arrives-with-its-feathered-friends/", accessed: READ },
    { id: 4, label: "Michigan Public: Ruby-throated hummingbirds arriving earlier", url: "https://www.michiganpublic.org/post/ruby-throated-hummingbirds-arriving-earlier", accessed: READ },
    { id: 5, label: "WKAR Public Media: Planting native flowers this summer could bring hummingbirds to your yard (June 2025)", url: "https://www.wkar.org/wkar-news/2025-06-09/planting-native-flowers-this-summer-could-bring-hummingbirds-to-your-yard", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Aquilegia canadensis (wild columbine)", url: "https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Monarda didyma (bee balm)", url: "https://plants.ces.ncsu.edu/plants/monarda-didyma/", accessed: READ },
    { id: 8, label: "NC State Extension Plant Toolbox: Impatiens capensis (jewelweed)", url: "https://plants.ces.ncsu.edu/plants/impatiens-capensis/", accessed: READ },
  ],
};
