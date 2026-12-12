import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const wisconsin: MigrationContent = {
  state: "wisconsin",
  keyword: "orioles arrive in Wisconsin",
  title: "Orioles Arrive in Wisconsin: A Calendar, May to August",
  description: "Orioles arrive in Wisconsin around {arrive}, a week later in the Northwoods. See when they nest, when they revisit feeders and when the last ones go.",
  h1: "Orioles Arrive in Wisconsin: When to Expect Them",
  image: photo("wisconsin-oriole", "Baltimore Oriole drinking from a red nectar feeder in June, after orioles arrive in Wisconsin", "A Baltimore Oriole at a nectar feeder in Wisconsin, June 4."),
  intro: [
    "Orioles arrive in Wisconsin just before May. The Baltimore Oriole's typical date is {arrive}, and Bill Volkert, a retired state wildlife educator, gives listeners of Wisconsin Public Radio nearly the same advice: around May 1, depending on the spring [2]. Other states are listed on our page about [oriole arrival across the country](/migration/orioles).",
    "The figures here rest on {records} Baltimore Oriole records made in Wisconsin between 2021 and 2025 [1]. We treat each state alike, and the [migration section](/migration) sets out the steps.",
  ],
  facts: [
    { label: "Typical arrival", value: "{arrive}" },
    { label: "Northwoods arrival", value: "{north.arrive}" },
    { label: "Feeder ready", value: "{putOut}" },
    { label: "Nearly all gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "A Wisconsin oriole calendar",
      paragraphs: [
        "The curve shows reports through the year. What the birds are doing beneath it comes from the state's first breeding bird atlas, whose volunteers dated hundreds of nesting observations between 1995 and 2000 [3].",
      ],
      list: [
        "Late April: the first trickle, usually from {first}.",
        "May: {peak} is the high point. Nest building has been seen as early as May 6, and half of the building records fall before the end of the month [3].",
        "June: eggs and chicks. Parents carrying food are the commonest sight, with a midpoint of June 29 [3].",
        "July: young out of the nest, midpoint July 9, and reports at {share07} per 1,000 after {share05} in May.",
        "August: a modest comeback to {share08} per 1,000, then a fast exit. Nine in ten of the year's records are in by {leaving}.",
      ],
      curve: {
        title: "Wisconsin oriole reports, week by week",
        alt: "Two curves after orioles arrive in Wisconsin: Baltimore Oriole reports jump in early May, sag in July and lift in August, while Orchard Oriole reports stay low and end in August",
        caption: "Each oriole's share of 1,000 Wisconsin bird reports. Weekly values, mean of 2021 to 2025.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Madison and Milwaukee first, Lake Superior a week later",
      paragraphs: [
        "South of 43.5°N, where most of the people and most of the records are, arrival is {south.arrive}. North of 45.5°N it is {north.arrive}. The north has been as early as {north.arrive.earliest} and no later than {north.arrive.latest}, so the week's delay is dependable.",
        "Cold springs can stretch it. On May 15, 2018, state biologist Ryan Brady told Rhinelander station WXPR that the first orioles were only then being seen, just as the lakes were opening up. He also asked people to keep bears in mind when feeding birds [4].",
        "There is little difference at the other end of the season. Southern birds are nearly all gone by {south.gone} and northern ones by {north.gone}.",
      ],
    },
    {
      heading: "Did orioles arrive in Wisconsin on time? Five springs",
      paragraphs: [
        "Arrival varied by {days arrive.earliest arrive.latest} days over five years. The last date moved by only {days gone.earliest gone.latest}.",
      ],
      table: {
        caption: "Baltimore Oriole dates in Wisconsin since 2021",
        rowHeader: "Year",
        columns: [["First trickle", "first"], ["Typical bird", "arrive"], ["High point", "peak"], ["Nearly all gone", "gone"]],
        noteHeader: "Worth noting",
        rows: [
          { label: "2021", scope: "2021", note: "Two days from trickle to arrival" },
          { label: "2022", scope: "2022", note: "Arrival on the median date" },
          { label: "2023", scope: "2023", note: "May before they settled in" },
          { label: "2024", scope: "2024", note: "First to peak, first to empty" },
          { label: "2025", scope: "2025", note: "Earliest trickle and earliest arrival" },
        ],
      },
    },
    {
      heading: "Orchard Orioles are filling in from the south",
      paragraphs: [
        "About one Wisconsin oriole report in eight is an Orchard. The two species share a median arrival of {orchard-oriole.arrive}, although in 2022 the Orchard was four days ahead.",
        "It used to be harder to find. The first atlas recorded it in 167 of 3,854 survey blocks, or 4 percent, while the Baltimore was in 37 percent [5]. When the survey was repeated from 2015 to 2019, the Orchard turned up in nearly three times as many blocks. Keith Merkel, an atlas volunteer near the center of the state, met his first one that way [6].",
        "Look early. Most have left by {orchard-oriole.leaving}, about four weeks ahead of the Baltimore, and after {orchard-oriole.gone} there is almost nothing to see. Our [Orchard Oriole page](/birds/orchard-oriole) explains how to tell males, females and first-year birds apart.",
      ],
    },
    {
      heading: "Oranges yes, jelly maybe: feeding orioles in Wisconsin",
      paragraphs: [
        "Put food out by {putOut} in the south and {north.putOut} in the north. Craig Thompson of the Department of Natural Resources suggests oranges or an orange feeder with jelly trays, and says migration is the best time to try, since the birds keep to the treetops later [7].",
        "The jelly half of that advice is now disputed within the state. The Raptor Education Group in Antigo, a wildlife hospital, asked people in 2023 to stop offering it at any time of year, after hummingbirds were brought in covered with it. Heat thins jelly and makes it stick to feathers [8]. Orange halves carry no such danger.",
        "Nectar is the other sweet choice, at [one part sugar and six parts water](/tools/hummingbird-nectar-calculator). During June and early July, when the atlas shows parents carrying food, switch to mealworms. An Illinois Natural History Survey scientist includes them among the things orioles take from a tray [9]. Cleaning and placement are covered in the [main oriole guide](/migration/orioles). Take everything down by {takeDown}.",
      ],
    },
    {
      heading: "What Wisconsin orioles do in trees",
      paragraphs: [
        "From 2010 to 2013 researchers watched migrating songbirds feed in floodplain forest along the Mississippi below La Crosse. In warm springs, with leaves well out, Baltimore Orioles were choosy about which trees they searched. In cold springs they spread out over many kinds [10]. A yard with several species of tree therefore has something to offer in either sort of May.",
        "Volkert adds that orioles are likelier to stay where there are mature shade trees to nest in [2]. Beneath them plant fruit. University of Wisconsin horticulturists say downy serviceberry ripens in June and is a favorite of birds, and that [Canadian serviceberry](/plants/canadian-serviceberry) is hardy to zone 3 [11]. Pin cherry, chokecherry and [red mulberry](/plants/red-mulberry) all appear on a hedgerow list drawn up for growers in the Kickapoo Valley [12].",
      ],
    },
    {
      heading: "Wisconsin compared with its neighbors",
      paragraphs: [
        "Four states border Wisconsin by land, and only five days separate the first from the last.",
      ],
      table: {
        caption: "Typical oriole season in the Upper Midwest",
        rowHeader: "State",
        columns: [["Typical bird", "arrive"], ["Nearly all gone", "gone"]],
        noteHeader: "Against Wisconsin",
        rows: [
          { label: "Illinois", scope: "@illinois", note: "Three days sooner" },
          { label: "Iowa", scope: "@iowa", note: "Two days sooner, leaves later" },
          { label: "Michigan", scope: "@michigan", note: "One day sooner, same finish" },
          { label: "Minnesota", scope: "@minnesota", note: "Two days later" },
        ],
      },
    },
  ],
  faqHeading: "Wisconsin oriole questions",
  faq: [
    { question: "Do orioles stay all summer in Wisconsin?", answer: "Yes. They nest from one end of the state to the other. The first atlas found the Baltimore Oriole in nine of every ten priority blocks [3]." },
    { question: "Why are orioles at my feeder again in August?", answer: "Families have left the nest by then, and reports climb again before departure. Keep some nectar fresh until {gone}." },
    { question: "What if it snows after they get here?", answer: "Keep oranges and sugar water available, and bring them in overnight if they freeze. Insects go missing in freezing weather, and spring migrants have starved as a result [8]. That is when a feeder helps most." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Wisconsin Public Radio: Spring bird migration well underway, with Bill Volkert", url: "https://wpr.org/spring-bird-migration-well-underway", accessed: READ },
    { id: 3, label: "University of Wisconsin-Green Bay, Wisconsin Breeding Bird Atlas (1995 to 2000): Baltimore Oriole data", url: "https://www.uwgb.edu/birds/wbba/data/species/NOORdata.htm", accessed: READ },
    { id: 4, label: "WXPR: The birds are back and there's more coming (May 15, 2018)", url: "https://www.wxpr.org/natural-resources/2018-05-15/the-birds-are-back-and-theres-more-coming-biologist", accessed: READ },
    { id: 5, label: "University of Wisconsin-Green Bay, Wisconsin Breeding Bird Atlas (1995 to 2000): Orchard Oriole data", url: "https://www.uwgb.edu/birds/wbba/data/species/ORORdata.htm", accessed: READ },
    { id: 6, label: "Audubon: Some Wisconsin birds are already moving to Canada due to climate change (January 10, 2020)", url: "https://www.audubon.org/news/some-wisconsin-birds-are-already-moving-canada-due-climate-change", accessed: READ },
    { id: 7, label: "Wisconsin Public Radio: Migratory bird watching in May, with Craig Thompson", url: "https://wpr.org/show-not-be-missed-migratory-bird-watching-takes-may", accessed: READ },
    { id: 8, label: "Iron Mountain Daily News: A case against grape jelly for the birds, quoting the Raptor Education Group (May 2026)", url: "https://www.ironmountaindailynews.com/news/local-news/2026/05/a-case-against-grape-jelly-for-the-birds/", accessed: READ },
    { id: 9, label: "Outdoor Illinois, Jeffery Walk: Baltimore Orioles (May 2005)", url: "https://dnr.illinois.gov/content/dam/soi/en/web/dnr/oi/documents/june05orioles.pdf", accessed: READ },
    { id: 10, label: "Kirsch and Wellik, American Midland Naturalist (2017): Tree species preferences of foraging songbirds in floodplain forests of the Upper Mississippi (abstract)", url: "https://europepmc.org/article/AGR/IND605967926", accessed: READ },
    { id: 11, label: "University of Wisconsin Extension Horticulture: Serviceberry, Amelanchier", url: "https://hort.extension.wisc.edu/articles/serviceberry-amelanchier/", accessed: READ },
    { id: 12, label: "UW-Madison Center for Integrated Agricultural Systems and Arboretum: Hedgerow plants for the Kickapoo region (2013, PDF)", url: "https://www.driftless.wisc.edu/wp-content/uploads/sites/332/2013/08/Hedgerow-Plants.pdf", accessed: READ },
  ],
};
