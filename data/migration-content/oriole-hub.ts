/**
 * Copy for /migration/orioles. What is true in every state (which oriole to
 * expect, food, cleaning, the June lull) is written here once; the state pages
 * link to it. Tokens are not resolved on this page, so dates are given in words
 * and were checked against data/migration/orioles.
 */
import groupImages from "../group-images.json";
import type { MigrationHubContent } from "./hubs";

const READ = "2026-12-12";
const { src, width, height, credit, creditUrl, license, licenseUrl } = groupImages["baltimore-oriole"];

export const oriolesHub: MigrationHubContent = {
  keyword: "when do orioles arrive",
  title: "When Do Orioles Arrive? Dates for All 50 States",
  description: "When do orioles arrive in your state? Typical arrival and departure dates for all 50 states, which oriole to expect, and when to put out oranges and nectar.",
  h1: "When do orioles arrive in each state?",
  image: {
    src, width, height, credit, creditUrl, license, licenseUrl,
    provider: "Wikimedia Commons",
    alt: "Baltimore Oriole, the bird most people east of the Rockies have in mind when they ask when do orioles arrive",
    caption: "Baltimore Oriole, the main spring oriole in 26 states.",
  },
  intro: [
    "When do orioles arrive? In southern California and Arizona, by the middle or third week of March. Along the Gulf Coast, around the end of that month. Across the Ohio Valley, the Great Lakes and New England, between the third week of April and the first days of May. The table below has a typical day for every state with enough records, and it belongs with our other [bird migration dates](/migration).",
    "The dates are worked out from eBird records for 2021 through 2025 [1]. They mark the day a spring increase is well under way, so a lone early bird does not count. Alaska and Hawaii have no oriole date, because too few are recorded there.",
  ],
  sections: [
    {
      heading: "A map of when orioles arrive",
      paragraphs: [
        "Darker shading means a later date. The wave crosses the eastern states in roughly five weeks, about three weeks less than hummingbirds need for the same trip. The Southwest starts first. Montana and North Dakota close the list several days into May.",
      ],
      slot: "map",
      after: [
        "Neighboring states can look further apart than they are, because the map follows each state's most reported migratory oriole. In Virginia that is the Orchard Oriole, which tends to be early. In West Virginia it is the Baltimore.",
      ],
    },
    {
      heading: "Oriole arrival and departure dates, state by state",
      paragraphs: [
        "Find your state, then read across. The species column matters as much as the dates. Hang oranges and jelly a fortnight ahead of the arrival date, and keep them going for a fortnight past the departure date. The last column names the state's second oriole, if it has one with enough records. A linked state has its own page with a chart, five separate years and, usually, two regions compared.",
      ],
      slot: "table",
      after: [
        "One figure looks odd. Maine's orioles are not nearly gone until late November, because a small number of late reports stretch out the final one percent. Most of its birds leave when everyone else's do.",
      ],
    },
    {
      heading: "Which oriole should you expect?",
      paragraphs: [
        "Five migratory species account for nearly every garden oriole in the country, and geography narrows the choice quickly.",
      ],
      list: [
        "Baltimore Oriole: widespread east of the Great Plains, in open woods and town shade trees [2]. It is the main species in 26 states.",
        "Orchard Oriole: smaller and darker, chestnut where the Baltimore is orange. Audubon calls it most common in the Midwest and South [3]. It leads the table in 11 states, from Delaware to Texas.",
        "Bullock's Oriole: the western counterpart, fond of streamside cottonwoods [4]. It leads in nine states, from New Mexico to Washington.",
        "Hooded Oriole: a bird of southwestern lowlands that often hangs its nest under a palm frond [5]. It is the main species in California and Arizona.",
        "Scott's Oriole: lemon yellow and black, in dry foothills with yucca or juniper [6]. It is uncommon, though it will take sugar water.",
      ],
      after: [
        "In six southeastern states, Alabama, Florida, Georgia, the Carolinas and Virginia, enough Baltimore Orioles winter that no arrival day can be given for them. The date shown there belongs to the Orchard. For identification and nesting, see our profiles of the [Baltimore Oriole](/birds/baltimore-oriole) and the [Orchard Oriole](/birds/orchard-oriole).",
      ],
    },
    {
      heading: "Orchard Orioles come early and leave first",
      paragraphs: [
        "If your state has both eastern species, expect the Orchard at about the same time as the Baltimore, often a few days sooner. It does not stay. In most shared states it is nearly gone at least two weeks before the Baltimore, and over much of the North that means the middle or second half of August.",
        "Audubon notes that some are southbound by late July [3]. By the time many people think about taking feeders down, the Orchards have long been on the road.",
      ],
    },
    {
      heading: "When to put food out for orioles",
      paragraphs: [
        "Two weeks before the typical date is early enough in nearly every spring we measured. Arriving birds are still looking for the color of ripe fruit they have eaten all winter, according to Robert Mulvihill, ornithologist at the National Aviary [7]. An orange half or an orange-colored feeder already in place is therefore worth more than one hung after you hear the first song.",
        "The best spell is short, a matter of weeks after arrival. If nothing has touched the fruit by June, you have not done anything wrong.",
      ],
    },
    {
      heading: "Oranges, nectar, jelly and mealworms",
      paragraphs: [
        "Four foods cover it. Start with one or two, and add others only if birds come.",
      ],
      list: [
        "Oranges: cut in half and fix the halves firmly to a branch or spike. Results vary. Mulvihill says no oriole has ever come to an orange he put out [7].",
        "Sugar water: six parts water to one part plain white sugar, as Audubon's Chad Witko advises [7]. That is weaker than the four-to-one mix for hummingbirds. Some guides do use four to one for orioles [8], so a bird at your hummingbird feeder is not being harmed. Add no dye.",
        "Grape jelly: a small spoonful in a shallow dish, never a bowl. Birds can become mired in it, and a Wisconsin rehabilitation center that treated jelly-covered hummingbirds now advises against feeding it at all [9]. Oranges are the safer sweet.",
        "Mealworms: a scientist with the Illinois Natural History Survey lists them among the things orioles will accept from a platform feeder [10]. Since young orioles are raised on insects [8], June is the month to try them.",
      ],
      after: [
        "To scale the syrup to your bottle, use the [nectar calculator](/tools/hummingbird-nectar-calculator) and set it to orioles. Nesting trees, fruit and water matter more in the long run; our guide to [attracting Baltimore Orioles](/how-to-attract/baltimore-oriole) covers those.",
      ],
    },
    {
      heading: "Keeping an oriole feeder clean",
      paragraphs: [
        "Sugar spoils in warm weather. The National Wildlife Federation advises changing syrup and washing the feeder every two or three days. Oriole researcher Nancy Flood, quoted in the same article, would replace jelly every day or two, because bacteria build up in it, and scrub the dish with one part bleach to nine parts warm water [8]. Rinse it thoroughly afterward. Throw out any orange half that has dried or grown mold.",
      ],
    },
    {
      heading: "Why oriole feeders go quiet in June",
      paragraphs: [
        "This is the question that follows every good May. The birds are usually still there. In summer a Baltimore Oriole eats mostly insects, caterpillars above all [2], and parents carry the same food to their young. Duluth writer Laura Erickson noticed decades ago that orioles stop taking oranges by early June [11].",
        "Song drops away as well, so the treetops seem empty. The Chicago Botanic Garden describes the birds seeming to disappear while they feed young, then singing again, more briefly, from the middle of August [12]. Once the young can fly, adults may bring them to a feeder [13]. Keep one clean feeder going if you enjoy the chance.",
      ],
    },
    {
      heading: "How early orioles leave",
      paragraphs: [
        "Earlier than most people believe. Audubon describes fall migration starting in July and August for the Baltimore [2] and by the end of July for many northern Bullock's [4]. Our figures agree: Oregon and Washington are nearly empty of orioles by the third week of August, and the states around the Great Lakes by the first days of September.",
        "An occasional oriole does try to winter far north, and Mass Audubon says a few may survive a mild one where there is fruit [14]. Two weeks past the departure date is a fair point to stop.",
      ],
    },
  ],
  faqHeading: "When do orioles arrive and leave? Short answers",
  faq: [
    { question: "Which state sees orioles first?", answer: "California, where Hooded Orioles are typically back by mid-March. Arizona follows a week later. East of Texas, Alabama and Louisiana lead at the end of March." },
    { question: "Where do orioles arrive last?", answer: "Montana, where Bullock's Orioles are typically back about a week into May, two days after the Baltimores reach North Dakota." },
    { question: "Do orioles come back to the same yard?", answer: "We cannot tell from these records, which count sightings and not marked birds. What you can do is keep the things that suited them: tall shade trees, caterpillars and fruit." },
    { question: "Should I use a hummingbird feeder for orioles?", answer: "Orioles do try them, but their bills are often too big for the openings. Look for larger drinking ports and perches [15]." },
  ],
  sources: [
    { id: 1, label: "EOD – eBird Observation Dataset, Cornell Lab of Ornithology, via GBIF (doi:10.15468/aomfnb)", url: "https://doi.org/10.15468/aomfnb", accessed: READ },
    { id: 2, label: "Audubon Field Guide: Baltimore Oriole", url: "https://www.audubon.org/field-guide/bird/baltimore-oriole", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Orchard Oriole", url: "https://www.audubon.org/field-guide/bird/orchard-oriole", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Bullock's Oriole", url: "https://www.audubon.org/field-guide/bird/bullocks-oriole", accessed: READ },
    { id: 5, label: "Audubon Field Guide: Hooded Oriole", url: "https://www.audubon.org/field-guide/bird/hooded-oriole", accessed: READ },
    { id: 6, label: "Audubon Field Guide: Scott's Oriole", url: "https://www.audubon.org/field-guide/bird/scotts-oriole", accessed: READ },
    { id: 7, label: "National Aviary, Pittsburgh: How to attract orioles to your yard this spring", url: "https://www.aviary.org/news/how-to-attract-orioles-to-your-yard-this-spring/", accessed: READ },
    { id: 8, label: "National Wildlife Federation, National Wildlife: How to Brighten Your Garden with Orioles (February 2005)", url: "https://www.nwf.org/Magazines/National-Wildlife/2005/Attracting-Orioles", accessed: READ },
    { id: 9, label: "Iron Mountain Daily News: A case against grape jelly for the birds (May 2026)", url: "https://www.ironmountaindailynews.com/news/local-news/2026/05/a-case-against-grape-jelly-for-the-birds/", accessed: READ },
    { id: 10, label: "Outdoor Illinois, Illinois Department of Natural Resources: Baltimore Orioles (May 2005)", url: "https://dnr.illinois.gov/content/dam/soi/en/web/dnr/oi/documents/june05orioles.pdf", accessed: READ },
    { id: 11, label: "Laura Erickson's For the Birds: Oriole (radio program, first aired May 1986)", url: "https://lauraerickson.com/radio/program/10282/oriole", accessed: READ },
    { id: 12, label: "Chicago Botanic Garden: Baltimore Oriole, Suburban Garden Songster", url: "https://www.chicagobotanic.org/blog/wildlife/baltimore-oriole-suburban-garden-songster", accessed: READ },
    { id: 13, label: "Outdoor Illinois Journal: Orioles of Illinois", url: "https://outdoor.wildlifeillinois.org/articles/orioles-of-illinois-they-build-hanging-pouch-nests-visit-backyard-feeders-and-add-color-to-springtime", accessed: READ },
    { id: 14, label: "Mass Audubon: Baltimore and Orchard Orioles", url: "https://www.massaudubon.org/nature-wildlife/birds/baltimore-orchard-orioles", accessed: READ },
    { id: 15, label: "Birds & Blooms: How to Attract Orioles", url: "https://www.birdsandblooms.com/birding/attracting-birds/how-to-attract-orioles/", accessed: READ },
  ],
};
