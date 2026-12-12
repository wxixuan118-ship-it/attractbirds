import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const missouri: MigrationContent = {
  state: "missouri",
  keyword: "orioles arrive in Missouri",
  title: "When Do Orioles Arrive in Missouri? Two Species, One Date",
  description: "Baltimore and Orchard orioles arrive in Missouri on the same date, {arrive}. They part company in July. Dates by year, feeder tips and native trees.",
  h1: "When Do Orioles Arrive in Missouri?",
  image: photo("missouri-oriole", "Baltimore Oriole on a willow branch near St. Louis in May, after orioles arrive in Missouri", "A Baltimore Oriole at Columbia Bottom Conservation Area, Missouri, May 21."),
  intro: [
    "Both kinds of orioles arrive in Missouri on {arrive}. That is the five-year median for the Baltimore Oriole and, to the day, for the Orchard Oriole as well. The medians tie in a few other states too, but here the two dates also matched in four of the five separate years. Rank Missouri against the rest of the country in our [state list of oriole arrivals](/migration/orioles).",
    "The evidence is {records} Baltimore and {orchard-oriole.records} Orchard Oriole reports sent in from 2021 to 2025 [1]. The [bird migration calendar](/migration) sets out what has to happen before we call a species arrived.",
  ],
  facts: [
    { label: "Both species in", value: "{arrive}" },
    { label: "Baltimore high point", value: "{peak}" },
    { label: "Orchard nearly gone", value: "{orchard-oriole.gone}" },
    { label: "Baltimore nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Five springs when orioles arrive in Missouri in step",
      paragraphs: [
        "Read the two arrival columns across. The year 2021 was late for both, 2022 late by two days for both, and only in 2024 did the Orchard Oriole slip in one day ahead.",
      ],
      table: {
        caption: "Baltimore Oriole in Missouri, with the Orchard Oriole's matching date in the note",
        rowHeader: "Year",
        columns: [["Baltimore in", "arrive"], ["High point", "peak"], ["Nearly gone", "gone"], ["Baltimore reports", "records"]],
        noteHeader: "Orchard Oriole that year",
        rows: [
          { label: "2021", scope: "2021", note: "Same day. The latest spring and the earliest finish for Baltimores" },
          { label: "2022", scope: "2022", note: "Same day" },
          { label: "2023", scope: "2023", note: "Same day" },
          { label: "2024", scope: "2024", note: "One day earlier" },
          { label: "2025", scope: "2025", note: "Same day. The most reports, and the longest autumn" },
        ],
      },
      after: [
        "The Missouri Department of Conservation says Orchard Orioles arrive in late April [2]. Our typical date falls a little before that, which fits the way it is defined: it marks when the birds become regular, and the crowd is still building.",
      ],
    },
    {
      heading: "Springfield to Kirksville: a four-day Missouri spring",
      paragraphs: [
        "South of 37.5°N, through the lower Ozarks and the Bootheel, Baltimore Orioles are in by {south.arrive}. North of 39°N, from Kansas City and Columbia up to the Iowa line, the date is {north.arrive}. The lead is short, but the south keeps it at the far end of the season too, with regular reports until {south.gone} against {north.gone} up north.",
        "St. Louis lies between the two zones. A feeder hung on the statewide date of {putOut} will be early enough there with two weeks to spare.",
      ],
    },
    {
      heading: "From June on, the two orioles go separate ways",
      paragraphs: [
        "May belongs to the [Baltimore Oriole](/birds/baltimore-oriole), with {share05} of every 1,000 bird reports against {orchard-oriole.share05} for its smaller cousin. In June the order reverses. Baltimores slide to {share06} while Orchard Orioles hold at {orchard-oriole.share06}.",
        "Then the Orchard Oriole simply goes. Nine tenths of its season is complete by {orchard-oriole.leaving}. The Baltimore needs another month, until {leaving}, and even stages a comeback, from {share07} per 1,000 in July to {share08} in August. State biologists describe the Orchard Oriole's exit in similar terms: most leave by the end of August, all by mid-September [2].",
      ],
      curve: {
        title: "Baltimore and Orchard Orioles in Missouri",
        alt: "Two lines rising together as orioles arrive in Missouri in mid-April, then separating: Orchard Oriole falls away in July and Baltimore Oriole has a second peak in August",
        caption: "Reports per 1,000 Missouri bird reports, seven-day average of 2021–2025.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Whose nest is that?",
      paragraphs: [
        "A reader once sent the state's magazine a photograph of a woven nest found 15 feet from a deck, in a yard visited all summer by both orioles. The Ask MDC column could not say which had built it, since both weave hanging baskets of long grass near branch tips [3]. The advice was to watch who comes and goes in the breeding season. A few hints help:",
      ],
      list: [
        "Baltimore nests tend to hang from a fork in a tree's slender upper branches [3]. MDC describes the typical one as a gray basket in a tall maple or elm, made with milkweed silk and hair, with a rounded bag-like bottom [4].",
        "Orchard nests are more often hidden among green leaves and go up faster [3]. They are small, about 3 inches deep and 4 inches wide [2].",
        "A flame-orange breast on the visiting male means Baltimore. Reddish chestnut means Orchard [3].",
      ],
      after: [
        "Winter is the time to look up, when the leaves are down. An old nest is a useful map of where to hang food the following April.",
      ],
    },
    {
      heading: "Feeding Missouri orioles without spoiled fruit",
      paragraphs: [
        "Oranges are the Department of Conservation's first suggestion, with a warning attached. In warm weather a cut orange can ferment, so check it often and throw it out when it turns [5]. That matters more in July than in the cool weeks after {putOut}.",
        "Small dabs of jam or jelly in a bowl work too, as long as nothing is sugar-free [2]. Orchard Orioles may also come to a hummingbird feeder [2]. If you fill one just for orioles, thin the mix to six parts water for each part sugar [6].",
        "During nesting, think protein. Illinois's natural resources department, across the river, lists mealworms beside fruit and jelly as food orioles accept on a platform feeder [7]. Set the fruit out again in August, then stop around {takeDown}.",
      ],
    },
    {
      heading: "What to grow for orioles in Missouri",
      paragraphs: [
        "Red mulberry was once the only mulberry in the state. It grows in moist woods and on upland slopes, and its fruit ripens from June to August, when both orioles are feeding young or getting ready to leave [8]. Check the leaf before you buy: white mulberry, the introduced look-alike, is smooth underneath [8]. Our [red mulberry profile](/plants/red-mulberry) covers spacing and fruit drop.",
        "Add a tall native tree if you have none. Maples and elms both hold Baltimore nests [4]. Orchard Orioles prefer scattered trees, such as shade trees in a park, a hedgerow in grassland, or the line of trees along a creek [2].",
        "One more habit costs nothing. Baltimore Orioles migrate at night and can be drawn off course by lights, which MDC counts among the causes of collisions [4]. Switch off the yard lights in late April and again in September.",
      ],
    },
    {
      heading: "Missouri and its surroundings",
      paragraphs: [
        "The Baltimore Oriole is the main species in every state below, which makes the northward march easy to follow.",
      ],
      table: {
        caption: "Baltimore Oriole dates around Missouri",
        rowHeader: "State",
        columns: [["In", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Days from Missouri",
        rows: [
          { label: "Arkansas", scope: "@arkansas", note: "Three earlier" },
          { label: "Oklahoma", scope: "@oklahoma", note: "None, and the longest stay here" },
          { label: "Kansas", scope: "@kansas", note: "Two later" },
          { label: "Illinois", scope: "@illinois", note: "Seven later" },
          { label: "Iowa", scope: "@iowa", note: "Eight later" },
        ],
      },
    },
  ],
  faqHeading: "Missouri oriole questions",
  faq: [
    { question: "Could it be a Bullock's Oriole in western Missouri?", answer: "Occasionally. MDC says Bullock's Orioles, and hybrids between Bullock's and Baltimore, may turn up in the state from time to time [4]. Photograph the face and the wing." },
    { question: "Do orioles ever winter in Missouri?", answer: "Not normally. Both leave for the tropics, Baltimores to a range from Mexico to Colombia and Venezuela [4], and winter reports here are close to zero [1]." },
    { question: "Why did the orioles stop coming to my oranges in June?", answer: "Insects took over. Orioles lean on insects while they are breeding [6]. Reports pick up again in August, so have fruit ready by then." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Missouri Department of Conservation Field Guide: Orchard Oriole", url: "https://mdc.mo.gov/discover-nature/field-guide/orchard-oriole", accessed: READ },
    { id: 3, label: "Missouri Conservationist, Ask MDC (February 2023)", url: "https://mdc.mo.gov/magazines/missouri-conservationist/2023-02/ask-mdc", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation Field Guide: Baltimore Oriole", url: "https://mdc.mo.gov/discover-nature/field-guide/baltimore-oriole", accessed: READ },
    { id: 5, label: "Missouri Department of Conservation: Bird Feeding", url: "https://mdc.mo.gov/discover-nature/activities/bird-feeding", accessed: READ },
    { id: 6, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 7, label: "Outdoor Illinois, Illinois Department of Natural Resources: Baltimore Orioles (2005)", url: "https://dnr.illinois.gov/content/dam/soi/en/web/dnr/oi/documents/june05orioles.pdf", accessed: READ },
    { id: 8, label: "Missouri Department of Conservation Field Guide: Red Mulberry", url: "https://mdc.mo.gov/discover-nature/field-guide/red-mulberry", accessed: READ },
  ],
};
