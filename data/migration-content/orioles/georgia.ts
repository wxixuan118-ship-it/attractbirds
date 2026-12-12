import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const georgia: MigrationContent = {
  state: "georgia",
  keyword: "orioles arrive in Georgia",
  title: "When Do Orioles Arrive in Georgia? One Nests, One Winters",
  description: "Orchard Orioles arrive in Georgia about {arrive} and fade out by mid-July. Baltimore Orioles do the reverse and visit jelly feeders all winter.",
  h1: "When Do Orioles Arrive in Georgia?",
  image: photo("georgia-oriole", "Male Orchard Oriole, black and chestnut, singing on a limb after orioles arrive in Georgia", "A male Orchard Oriole in Glynn County, on the Georgia coast, June 5."),
  intro: [
    "Nesting orioles arrive in Georgia around {arrive}, and they are Orchard Orioles, small chestnut-and-black birds that many people never notice. The orange Baltimore Oriole keeps the opposite hours. It is mainly a guest of the colder months, gone from most yards by the time summer starts. That split sets Georgia apart from most of the [states in our oriole arrival list](/migration/orioles).",
    "We counted {records} Orchard Oriole and {baltimore-oriole.records} Baltimore Oriole reports over five years [1]. Only the first has a spring date, because a bird that is already here in January cannot be said to arrive; the [page on migration dates](/migration) explains how that line is drawn.",
  ],
  facts: [
    { label: "Scouts (Orchard)", value: "{first}" },
    { label: "Orchard Orioles in", value: "{arrive}" },
    { label: "Nine tenths done", value: "{leaving}" },
    { label: "Baltimore Oriole", value: "Present in winter, no spring date" },
  ],
  sections: [
    {
      heading: "The same orioles arrive in Georgia yards every April",
      paragraphs: [
        "Terry Johnson, a retired manager with the state's Wildlife Resources Division, has written about the pairs that nest in his yard. He listens each April for the first rambling song, which one year came on April 11, and he calls this the oriole most likely to nest in yards across most of the state [2]. The Baltimore, by contrast, has hardly any nesting records here. The state's breeding bird atlas turned up just a handful of attempts [3].",
        "The Coastal Plain gets its birds first. Below 32.5°N they are settled by {south.arrive}, and north of 34°N, above Atlanta, by {north.arrive}. When orioles arrive in Georgia, then, they cover the whole state within about a week, and one date serves nearly everyone.",
      ],
      table: {
        caption: "Orchard Oriole, south Georgia against north Georgia",
        rowHeader: "Area",
        columns: [["Scouts", "first"], ["In", "arrive"], ["Height of season", "peak"], ["Gone", "gone"]],
        noteHeader: "Comment",
        rows: [
          { label: "Coastal Plain", scope: "south", note: "Scouts nearly two weeks before the north sees any" },
          { label: "North Georgia", scope: "north", note: "Reports crest in May, a month ahead of the south" },
        ],
      },
    },
    {
      heading: "A Georgia summer that ends in July",
      paragraphs: [
        "Blink and you miss them. By {leaving}, nine tenths of the year's Orchard Oriole reports have already been made. In May the species supplies {share05} of every 1,000 bird reports in Georgia, in July {share07}, and in August {share08}.",
        "Part of that is silence. Johnson notes that the males, which sing from dawn to dusk while nesting, usually stop by the middle of June [2]. A bird that no longer sings is easily missed in full leaf. But the departure is also real. Audubon says the species begins its fall migration very early, with some birds moving south by late July [4].",
      ],
      table: {
        caption: "Orchard Oriole in Georgia, five seasons",
        rowHeader: "Season",
        columns: [["Scouts", "first"], ["In", "arrive"], ["Nine tenths done", "leaving"], ["Gone", "gone"]],
        noteHeader: "How it differed",
        rows: [
          { label: "2021", scope: "2021", note: "Late in, and late to wind down" },
          { label: "2022", scope: "2022", note: "Lingered longest" },
          { label: "2023", scope: "2023", note: "Latest scouts, joint-earliest settlers" },
          { label: "2024", scope: "2024", note: "Scouts first of all, but the flock waited" },
          { label: "2025", scope: "2025", note: "Quickest to wind down" },
        ],
      },
    },
    {
      heading: "Winter is when Georgia gets Baltimore Orioles",
      paragraphs: [
        "Compare two months. In January Baltimore Orioles account for {baltimore-oriole.share01} of every 1,000 bird reports in the state. In June almost none are reported at all. A second bump comes in September, at {baltimore-oriole.share09}, as birds from the north travel through.",
        "It was not always so. The species traditionally wintered from southern Mexico to South America, and winter birds at eastern feeders were a novelty that grew through the 20th century [3]. Johnson once visited a Warner Robins home whose owners fed more than two dozen every winter, and he counted at least 19 himself. He also knew of winter orioles in Macon and Thomasville [3].",
        "South Carolina, which runs a winter survey every February, found in 2020 that 98 percent of the orioles counted in the country were in the coastal states from Virginia to Florida [5]. Its biologists cannot say for sure why numbers have grown, but note how readily the birds take to feeders [5].",
      ],
      curve: {
        title: "Two orioles that barely overlap in Georgia",
        alt: "Line chart showing Orchard orioles arrive in Georgia in April and fade in July, while Baltimore Orioles are highest in winter and absent in June",
        caption: "Each species per 1,000 Georgia bird reports, smoothed by week, five years averaged.",
        species: ["orchard-oriole", "baltimore-oriole"],
      },
    },
    {
      heading: "What to put out, and in which month",
      paragraphs: [
        "Because the two birds want different things at different times, plan by season and not by a single feeder date.",
      ],
      list: [
        "November to March, for Baltimores: grape jelly above all. Johnson's winter bird lived on it for the whole season, served in a small plastic cup [3]. Halved oranges and apples, suet, pecan pieces and cooked raisins are also taken, and since tastes vary from yard to yard he suggests trying several [6].",
        "From {putOut}, for Orchards: nectar, in a feeder with perches and openings wide enough for an oriole's bill. The usual oriole mix is one part sugar to six parts water [7]. Keep hopes modest, since this is not really a feeder bird [2].",
        "May and June: water. Most of the orioles at Johnson's own feeding station come for the birdbath [2].",
        "July onward: nothing special. By {takeDown} you can wash the nectar feeder and start thinking about jelly again.",
      ],
      after: [
        "Our guide to [attracting Baltimore Orioles](/how-to-attract/baltimore-oriole) goes into feeder styles. A winter bird found at your jelly is worth reporting to a bird count, because, as Johnson admits, nobody knows how many winter in Georgia [3].",
      ],
    },
    {
      heading: "Plants that earn a nest from Georgia orioles",
      paragraphs: [
        "Orchard Orioles like big scattered trees near grass or water. The ones Johnson lists as common nest trees are pear, sweetgum, persimmon and yellow poplar, with the nest hung in a small fork anywhere from 4 to 70 feet up. The female may weave Spanish moss into it [2].",
        "When they first land they visit the blossoms of fruit trees. Later come blueberries and even Cherokee plums [2]. The best show is at trumpet creeper. The tube is too long for an oriole's bill, so the bird slits it near the base and drinks through the cut [2]. Give that vine a stout post well away from the house.",
      ],
    },
    {
      heading: "Georgia in the Southeast",
      paragraphs: [
        "Every state on Georgia's border has the same main oriole, so the dates can be compared directly. The whole region fills within two weeks.",
      ],
      table: {
        caption: "Orchard Oriole in and around Georgia",
        rowHeader: "State",
        columns: [["In", "arrive"], ["Gone", "gone"]],
        noteHeader: "Set against Georgia",
        rows: [
          { label: "Alabama", scope: "@alabama", note: "Nearly a week ahead" },
          { label: "Florida", scope: "@florida", note: "Two days ahead, with a far longer autumn" },
          { label: "South Carolina", scope: "@south-carolina", note: "The same day" },
          { label: "Tennessee", scope: "@tennessee", note: "A week behind, gone on the same date" },
          { label: "North Carolina", scope: "@north-carolina", note: "Eight days behind" },
        ],
      },
    },
  ],
  faqHeading: "Oriole questions from Georgia yards",
  faq: [
    { question: "I have an orange oriole at my feeder in January. Is it lost?", answer: "No. The Wildlife Resources Division column describes Baltimore Orioles as regular winter visitors across much of the East [3]. Keep the jelly coming, because it may stay until spring." },
    { question: "Why did my orioles vanish in the middle of July?", answer: "They were probably Orchard Orioles on their normal schedule. The median date for the season winding down is {leaving}, and the last regular reports end near {gone}." },
    { question: "Why do kingbirds and orioles nest in the same tree?", answer: "One idea is protection. Eastern Kingbirds drive off predators hard, and an Orchard Oriole next door shares the benefit. Johnson says the two are frequently found close together, sometimes in one tree [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Georgia Department of Natural Resources, Out My Backdoor: a Favorite Oriole (Terry W. Johnson)", url: "https://georgiawildlife.com/out-my-backdoor-favorite-oriole", accessed: READ },
    { id: 3, label: "Georgia Department of Natural Resources, Out My Backdoor: Baltimore Orioles in Winter? (Terry W. Johnson)", url: "https://georgiawildlife.com/out-my-backdoor-baltimore-orioles-winter", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Orchard Oriole", url: "https://www.audubon.org/field-guide/bird/orchard-oriole", accessed: READ },
    { id: 5, label: "South Carolina Department of Natural Resources: South Carolina reports largest number of wintering orioles for sixth year in a row (April 2020)", url: "https://dnr.sc.gov/news/2020/apr/a24_orioles.php", accessed: READ },
    { id: 6, label: "Georgia Department of Natural Resources, Out My Backdoor: Unusual Backyard Visitors (Terry W. Johnson)", url: "https://georgiawildlife.com/out-my-backdoor-unusual-backyard-visitors", accessed: READ },
    { id: 7, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
  ],
};
