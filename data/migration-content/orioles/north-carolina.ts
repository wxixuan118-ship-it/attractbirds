import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const northCarolina: MigrationContent = {
  state: "north-carolina",
  keyword: "orioles arrive in North Carolina",
  title: "When Do Orioles Arrive in North Carolina? Coast to Mountains",
  description: "Orchard orioles arrive in North Carolina near {arrive} and wind down by mid-July. Baltimores winter at feeders in the east and nest in the mountains.",
  h1: "When Do Orioles Arrive in North Carolina?",
  image: photo("north-carolina-oriole", "Young male Orchard Oriole with a black bib on the Outer Banks, after orioles arrive in North Carolina", "An Orchard Oriole with the black bib of a young male at Corolla, on the Outer Banks of North Carolina, May 8."),
  intro: [
    "Summer orioles arrive in North Carolina near {arrive}, give or take a day or two. They are Orchard Orioles, here to nest and gone early. A second species, the Baltimore Oriole, is in the state in every month, but in different places at different times: at feeders in the east in winter, on passage everywhere in spring, and in the mountains in summer. Compare that with other [states and their oriole season](/migration/orioles) and only a few look as tangled.",
    "Both lines in the chart below rest on public bird reports for 2021 through 2025, {records} for the Orchard Oriole and {baltimore-oriole.records} for the Baltimore [1]. The calculation is described once, on the page about [timing in bird migration](/migration).",
  ],
  facts: [
    { label: "Coast", value: "{coast.arrive}" },
    { label: "Statewide", value: "{arrive}" },
    { label: "Mountains", value: "{mountains.arrive}" },
    { label: "Wound down", value: "{leaving}" },
  ],
  sections: [
    {
      heading: "From the Outer Banks to Asheville in four days",
      paragraphs: [
        "Orchard Orioles reach the coast east of 78°W on {coast.arrive} and the counties west of 82°W on {mountains.arrive}. That is a gap of only {days coast.arrive mountains.arrive} days across the width of the state, despite the climb. Charlotte, Greensboro and Raleigh lie between those two lines.",
        "A long local record backs this up. The Mecklenburg County account of the species gives April 12 as the earliest date on file for the central Carolinas and says nearly all are gone by the end of August, with no records at all from November to March [2].",
      ],
      table: {
        caption: "Orchard Oriole on the coast and in the mountains",
        rowHeader: "Zone",
        columns: [["Scouts", "first"], ["Arrival", "arrive"], ["Wound down", "leaving"], ["Last of them", "gone"]],
        noteHeader: "Detail",
        rows: [
          { label: "Wilmington to the Outer Banks", scope: "coast", note: "Scouts a week before the mountains" },
          { label: "Asheville and the west", scope: "mountains", note: "Stragglers stay over a week longer" },
        ],
      },
    },
    {
      heading: "Where the orange orioles spend their year",
      paragraphs: [
        "People who move to Wilmington from the North often ask columnist Susan Campbell where the Baltimore Orioles went. Her answer is west: in summer they nest in the mountains, with the pouch hung from a high branch, often above water. On the coast, the Orchard Oriole fills the summer vacancy [3].",
        "Then the seasons swap. Campbell knows hosts in the eastern half of the state who count a dozen or more Baltimores at their feeders from October through March, some of them around Wilmington [3]. In our data the species supplies {baltimore-oriole.share01} of every 1,000 bird reports in January but only {baltimore-oriole.share07} in July.",
        "This is an old story with good paperwork. Winter birds began to be noticed along the Atlantic coast in the late 1940s. By the end of the 1960s almost 700 had been counted in North Carolina, and banders were marking them at seven stations, all in towns with winter feeders [4]. A 2016 survey logged them at 65 locations in the state [4].",
      ],
      curve: {
        title: "North Carolina's summer oriole and its winter oriole",
        alt: "Chart showing that Orchard orioles arrive in North Carolina in April and vanish by late August, while Baltimore Orioles are reported all year with a low in July",
        caption: "Share of North Carolina bird reports, per 1,000, seven-day mean of the years 2021–2025.",
        species: ["orchard-oriole", "baltimore-oriole"],
      },
    },
    {
      heading: "How regularly do orioles arrive in North Carolina?",
      paragraphs: [
        "Only two days separate the earliest spring, {arrive.earliest}, from the latest, {arrive.latest}. Departure is no less orderly: nine tenths of each season was behind us by some date between {leaving.earliest} and {leaving.latest}.",
      ],
      table: {
        caption: "Orchard Oriole by year, North Carolina",
        rowHeader: "Year",
        columns: [["Scouts", "first"], ["Arrival", "arrive"], ["Most reported", "peak"], ["Last of them", "gone"]],
        noteHeader: "Worth noting",
        rows: [
          { label: "2021", scope: "2021", note: "The only year that crested in June" },
          { label: "2022", scope: "2022", note: "Crested almost as soon as May began" },
          { label: "2023", scope: "2023", note: "The front-runner, by a single day" },
          { label: "2024", scope: "2024", note: "Nothing unusual at any stage" },
          { label: "2025", scope: "2025", note: "Cleared out several days ahead of the rest" },
        ],
      },
    },
    {
      heading: "Plant a mulberry, then a camellia",
      paragraphs: [
        "Two plants serve the two orioles. For the summer bird, the Mecklenburg account singles out mulberry as a particular favorite in the Carolinas [2]. [Red mulberry](/plants/red-mulberry) is the one mulberry native here, grows in all regions of the state and fruits in summer. Set it back from the driveway, because the dropped berries stain [5].",
        "For the winter bird the advice is less expected. Ornithologist Rob Bierregaard recommends camellias and calls them oriole magnets [4]. Japanese camellia is not native, but depending on variety it can flower anywhere from October to the middle of March [6], the same months the Baltimores are in.",
        "Other choices with local evidence behind them:",
      ],
      list: [
        "Trumpet creeper, where it has room to run. A South Carolina observer once described Orchard Orioles hovering at its flowers like hummingbirds [2].",
        "Willows near water, which NC State Extension says are a favored foraging place for orioles in spring because they hold so many insects [7].",
        "A persimmon. A nest on a high persimmon bough was a fixture of one York County yard, just over the South Carolina line [2].",
        "Thick fruiting evergreens for winter. Campbell finds that orioles without dense cover from hawks move on, however good the food [3].",
      ],
    },
    {
      heading: "Two feeder seasons for North Carolina orioles",
      paragraphs: [
        "Season one opens on {putOut}. Put up nectar, mixed one to six [8], and a few orange slices turned flesh side up, the way NC State suggests serving them [7]. Keep it modest. [Orchard Orioles](/birds/orchard-oriole) are mostly insect eaters, and after the first weeks they may ignore you. By {takeDown} the summer feeder has done its work.",
        "Season two starts in October if you live in the Piedmont or on the Coastal Plain. Offer peanut butter suet, grape jelly, orange halves and mealworms, and leave a nectar feeder hanging, since winter orioles drink from those as well [3]. Campbell adds a caution from her own yard: with everything on the menu, birds still stayed only a week or so [9]. Where they do settle, they may return each year and bring company [3].",
      ],
    },
    {
      heading: "Either side of North Carolina",
      paragraphs: [
        "Orchard Orioles are the main species in all four bordering states too. They move up the seaboard at a walking pace, about two weeks from the Savannah River to the Potomac.",
      ],
      table: {
        caption: "Orchard Oriole in the states that touch North Carolina",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Last of them", "gone"]],
        noteHeader: "Gap in spring",
        rows: [
          { label: "South Carolina", scope: "@south-carolina", note: "Eight days sooner" },
          { label: "Georgia", scope: "@georgia", note: "Also eight days sooner" },
          { label: "Tennessee", scope: "@tennessee", note: "One day sooner" },
          { label: "Virginia", scope: "@virginia", note: "Five days later" },
        ],
      },
    },
  ],
  faqHeading: "North Carolina oriole FAQ",
  faq: [
    { question: "Do Baltimore Orioles nest in Charlotte or Raleigh?", answer: "Very rarely. Nesting in the central Carolinas is sporadic. One pair raised young in a lakeside sycamore on a Mecklenburg County golf course in 2013, 87 years after the county's only earlier nest report [4]." },
    { question: "I saw a yellow-green bird with two white wing bars. Was it an oriole?", answer: "Quite possibly a female Orchard Oriole. She has no orange in her, which separates her from a female Baltimore [10]. In winter also rule out a female Western Tanager, which turns up at a few feeders and differs in the bill and the color of the wing bars [3]." },
    { question: "When do Baltimore Orioles leave my winter feeder?", answer: "Usually around the end of March. Reports then rise a little in May, as migrants pass through and mountain birds return to nest." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Carolina Bird Club, Birds of the Central Carolinas (Donald W. Seriff, 2018): Orchard Oriole", url: "https://www.carolinabirdclub.org/BOCC/Passerines/22%20Blackbirds,%20Grackles,%20Cowbirds,%20Meadowlarks,%20Orioles/Orchard%20Oriole.pdf", accessed: READ },
    { id: 3, label: "Salt Magazine, Wilmington: Susan Campbell on Baltimore Orioles (October 2018)", url: "https://www.saltmagazinenc.com/?p=6300", accessed: READ },
    { id: 4, label: "Carolina Bird Club, Birds of the Central Carolinas (Donald W. Seriff, 2018): Baltimore Oriole", url: "https://www.carolinabirdclub.org/BOCC/Passerines/22%20Blackbirds,%20Grackles,%20Cowbirds,%20Meadowlarks,%20Orioles/Baltimore%20Oriole.pdf", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Morus rubra", url: "https://plants.ces.ncsu.edu/plants/morus-rubra/", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Camellia japonica", url: "https://plants.ces.ncsu.edu/plants/camellia-japonica/", accessed: READ },
    { id: 7, label: "NC State Extension: Managing Backyards and Other Urban Habitats for Birds", url: "https://content.ces.ncsu.edu/managing-backyards-and-other-urban-habitats-for-birds", accessed: READ },
    { id: 8, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 9, label: "PineStraw Magazine, Southern Pines: Susan Campbell on Baltimore Orioles", url: "https://pinestrawmag.com/?p=23721", accessed: READ },
    { id: 10, label: "Audubon Field Guide: Orchard Oriole", url: "https://www.audubon.org/field-guide/bird/orchard-oriole", accessed: READ },
  ],
};
