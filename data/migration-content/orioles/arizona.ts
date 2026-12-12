import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const arizona: MigrationContent = {
  state: "arizona",
  keyword: "orioles arrive in Arizona",
  title: "When Do Orioles Arrive in Arizona? Three Species in March",
  description: "Three orioles arrive in Arizona within about a week: Scott's near {scotts-oriole.arrive}, Hooded near {arrive}, Bullock's near {bullocks-oriole.arrive}. See when each one leaves.",
  h1: "When Do Orioles Arrive in Arizona?",
  image: photo("arizona-oriole", "Male Hooded Oriole on a branch in Cochise County, one of three species to watch for when orioles arrive in Arizona", "A male Hooded Oriole in Cochise County, Arizona, in mid-August."),
  intro: [
    "Three different orioles arrive in Arizona in the second half of March, one after another. Scott's Oriole leads on {scotts-oriole.arrive}, the Hooded Oriole is in place by {arrive}, and Bullock's completes the set on {bullocks-oriole.arrive}. Few entries in our [guide to oriole migration by state](/migration/orioles) have a spring this crowded.",
    "Behind those medians stand {records} Hooded, {bullocks-oriole.records} Bullock's and {scotts-oriole.records} Scott's reports from five years of birding [1]. If you want to know why we use a share of reports instead of the first bird of the year, the [migration calendar's method note](/migration) covers it.",
  ],
  facts: [
    { label: "Scott's Oriole", value: "{scotts-oriole.arrive}" },
    { label: "Hooded Oriole", value: "{arrive}" },
    { label: "Bullock's Oriole", value: "{bullocks-oriole.arrive}" },
    { label: "First feeder out", value: "{putOut}" },
  ],
  sections: [
    {
      heading: "Match the Arizona oriole to the landscape",
      paragraphs: [
        "Arizona's orioles divide the state by plant life, so your surroundings are the best clue to which one will show up.",
      ],
      list: [
        "Palms and city yards: Hooded Oriole. The Arizona-Sonora Desert Museum says it can be common in desert cities wherever palms have been planted, and that its nest usually hangs in a palm, a large yucca or a eucalyptus [2].",
        "Cottonwoods along water: Bullock's Oriole. It also uses farms, ranches and shaded suburbs [2]. At Tumacácori, south of Tucson, the park checklist rates both Bullock's and Hooded as common summer birds of riverside and desert scrub alike [3].",
        "Yucca and agave slopes: Scott's Oriole. In Arizona it nests from Sonoran desert scrub through grassland dotted with yucca up to pinyon and juniper country [4]. Audubon adds that it avoids true desert [5].",
      ],
      table: {
        caption: "Arizona's three orioles on one calendar",
        rowHeader: "Oriole",
        columns: [["In place", "arrive"], ["Most reported", "peak"], ["Thinning out", "leaving"], ["All but gone", "gone"]],
        noteHeader: "Character of the season",
        rows: [
          { label: "Scott's", scope: "scotts-oriole", note: "First in, with a long thin tail into October" },
          { label: "Hooded", scope: "", note: "The summer regular in town" },
          { label: "Bullock's", scope: "bullocks-oriole", note: "Spring rush, then a second life in late summer" },
        ],
      },
    },
    {
      heading: "After Scott's, the Hooded Orioles arrive in Arizona towns",
      paragraphs: [
        "Scott's Oriole was ahead of the Hooded in four of the five springs. Its earliest year was 2023, when birds were settled by {scotts-oriole.2023.arrive}; a year later it needed until {scotts-oriole.2024.arrive}. Adult males appear a few days before the females and sing from the start to claim ground [5]. Listen for a song that can pass for a Western Meadowlark's, only louder and more repetitive [6].",
        "Hooded Orioles follow the same pattern around houses. A longtime SaddleBrooke bird columnist, writing north of Tucson, tells readers to expect them in March, ready to weave their nests from palm fiber, and to see them return to Mexico by the middle of September [7].",
        "Altitude slows things a little. South of 32.6°N, around Tucson, the Hooded Oriole date is {south.arrive}. North of 34.2°N, in Prescott, Flagstaff and the Rim country, it is {north.arrive}, based on a much smaller pile of {north.records} reports. The bigger difference comes at the other end of summer: the north is cleared by {north.gone}, the south not until {south.gone}.",
      ],
    },
    {
      heading: "Why Bullock's Orioles linger into September",
      paragraphs: [
        "Bullock's numbers drop after the spring passage and then level off. The species makes up {bullocks-oriole.share05} of every 1,000 Arizona bird reports in May, {bullocks-oriole.share06} in June, and still {bullocks-oriole.share07} in July and {bullocks-oriole.share08} in August. In many western states it is leaving by then.",
        "Feathers offer an explanation. Many western Bullock's Orioles do not grow their new plumage where they nested. They fly first to the area watered by the summer monsoon, molt there while food is plentiful, and only later continue south [8]. The same paper cites fieldwork on such visiting molters in southeastern Arizona, which found them more often in riverside habitat when the monsoon had been dry [8].",
        "So a worn, dull oriole at a Tucson feeder in August may have nested in a state well to the north. It is also a reason to keep water and nectar going after your own nesting birds have left.",
      ],
      curve: {
        title: "Hooded and Bullock's Orioles in Arizona, month by month",
        alt: "Line chart of when orioles arrive in Arizona: Hooded climbing from mid-March to a July high, Bullock's peaking in early May and holding a plateau through August",
        caption: "Reports per 1,000 bird reports in Arizona, weekly average across five years.",
        species: ["hooded-oriole", "bullocks-oriole"],
      },
    },
    {
      heading: "What the last five Arizona springs looked like",
      paragraphs: [
        "The Hooded Oriole's arrival moved by little more than a week, between {arrive.earliest} and {arrive.latest}. Autumn is far looser. Nearly all birds were gone by {2023.gone} in 2023, yet in 2021 the tail ran on to {2021.gone}.",
      ],
      table: {
        caption: "Hooded Oriole seasons in Arizona",
        rowHeader: "Year",
        columns: [["In place", "arrive"], ["Thinning out", "leaving"], ["All but gone", "gone"], ["Count of reports", "records"]],
        noteHeader: "Remark",
        rows: [
          { label: "2021", scope: "2021", note: "Longest autumn by a wide margin" },
          { label: "2022", scope: "2022", note: "Quickest spring" },
          { label: "2023", scope: "2023", note: "First to thin out and first to go" },
          { label: "2024", scope: "2024", note: "All three dates on the five-year median" },
          { label: "2025", scope: "2025", note: "Late start, tied with 2021" },
        ],
      },
      after: [
        "Scattered winter birds explain some of that looseness. A male Hooded Oriole stayed in one SaddleBrooke yard from mid-November 2023 until early January 2024 and was then replaced by a younger male [7]. Audubon notes that the few that skip migration tend to be near sugar-water feeders [9].",
      ],
    },
    {
      heading: "Feeding orioles through an Arizona summer",
      paragraphs: [
        "Put a perched nectar feeder up by {putOut}. If you live on a yucca slope, {scotts-oriole.putOut} gives Scott's Oriole a fair welcome as well. An Audubon biologist quoted by National Geographic recommends six parts water to one of sugar, thinner than hummingbird nectar [10]; [work out the amounts here](/tools/hummingbird-nectar-calculator) for your bottle size.",
        "Heat is the real problem. Hang everything in shade and serve little and often. The National Wildlife Federation advises new nectar and a clean feeder every two to three days, and fresh jelly every day or two [11]. An orange half dries out quickly in June, so cut it in quarters and put out one at a time. Keep a shallow dish of water next to it.",
        "Plants carry less risk. Ocotillo and agave are the two the Federation singles out for the Southwest, because an oriole can perch on them while it drinks [11]. Scott's Orioles work agave blooms for both nectar and the insects gathered there, and hang their nests in yuccas, laced to the dead leaves below the green crown [6]. Leave those old leaves on.",
      ],
      after: [
        "Take feeders down about {takeDown} if nothing has visited for two weeks. Around Tucson, where three hummingbird species stay all year, the SaddleBrooke columnist would keep at least one up for twelve months [7].",
      ],
    },
    {
      heading: "Arizona compared with its neighbors",
      paragraphs: [
        "Spring reaches Arizona's orioles well before it reaches the states to the north and east.",
      ],
      table: {
        caption: "Main oriole around Arizona",
        rowHeader: "State",
        columns: [["In place", "arrive"], ["All but gone", "gone"]],
        noteHeader: "Which bird, and how far apart",
        rows: [
          { label: "California", scope: "@california", note: "Hooded, a week ahead" },
          { label: "New Mexico", scope: "@new-mexico", note: "Bullock's, in mid-April" },
          { label: "Nevada", scope: "@nevada", note: "Bullock's, a month behind" },
          { label: "Utah", scope: "@utah", note: "Bullock's, and the first of these to empty" },
        ],
      },
    },
  ],
  faqHeading: "Arizona oriole questions",
  faq: [
    { question: "How do I tell a Scott's Oriole from a Hooded Oriole?", answer: "Look at the head. A male Scott's has a solid black head and lemon-yellow underparts with no orange anywhere [6]. A male Hooded has an orange crown and a black bib running from the face to the upper chest [2]." },
    { question: "Why is an oriole feeding a much bigger chick?", answer: "It was probably tricked. Bronzed Cowbirds very often lay in Hooded Oriole nests [9], and the Desert Museum explains that the pushy cowbird chick takes most of the food [2]." },
    { question: "Will orioles nest in my yard if I have no palm tree?", answer: "They can. Large yuccas and eucalyptus are used too, and Bullock's Orioles look for streamside trees, above all cottonwoods [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Arizona-Sonora Desert Museum, A Natural History of the Sonoran Desert: Blackbirds & Orioles", url: "https://www.desertmuseum.org/books/nhsd_blackbirds_orioles.php", accessed: READ },
    { id: 3, label: "National Park Service, Tumacácori National Historical Park: Birds checklist (2013)", url: "https://npshistory.com/publications/tuma/brochures/birds-2013.pdf", accessed: READ },
    { id: 4, label: "Texas Breeding Bird Atlas, Texas A&M: Scott's Oriole (citing the Arizona Breeding Bird Atlas)", url: "https://txtbba.tamu.edu/species-accounts/scotts-oriole", accessed: READ },
    { id: 5, label: "Audubon Field Guide: Scott's Oriole", url: "https://www.audubon.org/field-guide/bird/scotts-oriole", accessed: READ },
    { id: 6, label: "Animal Diversity Web, University of Michigan: Icterus parisorum, Scott's oriole", url: "https://animaldiversity.org/accounts/Icterus_parisorum", accessed: READ },
    { id: 7, label: "Saddlebag Notes, Arizona Daily Star: Winter Orioles (January 2024)", url: "https://tucson.com/saddlebag/home-and-garden/article_600a50da-afe3-11ee-a65a-3f5aad4b42dd.html", accessed: READ },
    { id: 8, label: "Sparrow et al., Ecology and Evolution (2017): molt conditions and plumage color in Bullock's Orioles", url: "https://europepmc.org/articles/PMC5395433", accessed: READ },
    { id: 9, label: "Audubon Field Guide: Hooded Oriole", url: "https://www.audubon.org/field-guide/bird/hooded-oriole", accessed: READ },
    { id: 10, label: "National Geographic: How to attract orioles to your yard this spring (May 2026)", url: "https://www.nationalgeographic.com/animals/article/orioles-diet-fruits-nectar", accessed: READ },
    { id: 11, label: "National Wildlife Federation: How to Brighten Your Garden with Orioles (2005)", url: "https://www.nwf.org/Magazines/National-Wildlife/2005/Attracting-Orioles", accessed: READ },
  ],
};
