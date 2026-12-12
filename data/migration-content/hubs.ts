/**
 * Copy for the two migration hub pages. Everything that holds in every state
 * (how the dates are made, nectar recipe, cleaning, the two-week margins) is
 * written here once, so the state pages do not repeat it.
 */
import inat from "../inat-images.json";
import groupImages from "../group-images.json";
import type { MigrationContent } from "./types";

type HubSection = { heading: string; paragraphs: string[]; list?: string[]; ordered?: boolean; /** Figure or table slot filled by the page. */ slot?: string; after?: string[] };
export type MigrationHubContent = Omit<MigrationContent, "state" | "facts" | "sections"> & { sections: HubSection[] };

const READ = "2026-12-12";
const EBIRD = { label: "EOD – eBird Observation Dataset, Cornell Lab of Ornithology, via GBIF (doi:10.15468/aomfnb)", url: "https://doi.org/10.15468/aomfnb", accessed: READ };

export const migrationHub: MigrationHubContent = {
  keyword: "bird migration dates",
  title: "Bird Migration Dates by State: How We Work Them Out",
  description: "Bird migration dates for backyard birds, worked out state by state from five years of eBird records: what arrival means, how to use the dates, and their limits.",
  h1: "Bird migration dates, state by state",
  image: {
    ...pick(inat["broad-tailed-male"]),
    alt: "Male Broad-tailed Hummingbird in Estes Park, Colorado, one of the species whose bird migration dates are listed by state",
    caption: "A male Broad-tailed Hummingbird in Estes Park, Colorado, June 11.",
  },
  intro: [
    "These bird migration dates answer two practical questions: when will a bird be back in my yard, and when will it have left? Each answer is a single calendar day for a single state, calculated from what birders there actually recorded in the last five complete years.",
    "So far the dates cover hummingbirds and orioles, the two groups whose food has to be put out on time; a seed feeder can hang all year. The state tables show the middle value of the years 2021 to 2025 together with the earliest and latest of them, so you can see how far a given spring may stray.",
  ],
  sections: [
    {
      heading: "Bird migration dates you can look up now",
      paragraphs: [
        "[Hummingbird arrival and departure dates](/migration/hummingbirds) cover all 50 states in one table, and [oriole arrival dates by state](/migration/orioles) do the same for Baltimore, Orchard, Bullock's, Hooded and Scott's Orioles. Where a state has enough to say for itself, it also has a page of its own, with a chart of the season, dates for regions within the state where the records allow it, native plants that suit the birds, and the neighboring states for comparison.",
      ],
      slot: "states",
      after: [
        "A state without its own page is not missing data. Its row in the national table holds the same figures. We write a separate page only when it would say something its neighbor's page does not.",
      ],
    },
    {
      heading: "How a date is calculated",
      paragraphs: [
        "The raw material is the eBird Observation Dataset, which Cornell publishes through the Global Biodiversity Information Facility under an open license [1]. Counting sightings alone would mislead, since far more people go birding on a sunny Saturday in May than on a wet Tuesday in March. So the calculation runs in steps:",
      ],
      ordered: true,
      list: [
        "For every day of the year, divide the records of one species by the records of all species in that state. The result is the species' share of attention that day, and weekends cancel out.",
        "Smooth the share over seven days, so one lucky checklist cannot set a date.",
        "Subtract the winter level, measured from the start of December to February 10. Birds that were there all along should not count as arriving.",
        "Find the highest level spring reaches. Typical arrival is the first day the share climbs to one tenth of that height above winter and stays there for a week. The first regulars are read at one hundredth.",
        "For fall, add up the share from January onward. Departure is under way when 90 percent of the year's total has passed, and the species is nearly gone at 99 percent.",
        "Repeat for each of the five years and report the median, with the range beside it.",
      ],
      after: [
        "The method compares share with share, and that is why a date for Rhode Island can stand next to one for Texas. Both are measured against their own birders.",
      ],
    },
    {
      heading: "What the curve of a migrant looks like",
      paragraphs: [
        "The chart puts two states on one scale. Georgia's line lifts off six weeks before Michigan's and comes down two weeks after it. In both, the tallest part is late summer, when adults, their young and birds from farther north are all present together. An arrival date marks the foot of that slope, not its top.",
      ],
      slot: "curve",
    },
    {
      heading: "Why some states get no date",
      paragraphs: [
        "A date needs a beginning. Where a bird can be found in January in real numbers, nothing begins in March. If the winter level is a tenth or more of the spring level, we mark the species as present all year and print no arrival day at all. Florida, Louisiana and California fall on that side of the line for hummingbirds. Audubon makes the same distinction for the southeastern coast, where it recommends nectar in every month [2].",
        "Thin data is the other reason. A species must have at least 300 records in a state over five years, and no fewer than 30 in any one of them. Below that, chance decides the result.",
      ],
    },
    {
      heading: "What decides when birds move",
      paragraphs: [
        "Day length gives the signal. Cornell's ornithologists list several triggers for fall departure and name shortening days as the most important [3]. Weather then adjusts the schedule by days, and food decides how the trip goes. The National Park Service notes that northward flights of hummingbirds correspond with the flowering of native plants where they are heading, and that a changing climate may upset the match [4].",
        "In Colorado that has been measured. Over four decades the gap between the first Broad-tailed Hummingbird and the first glacier lily closed by 13 days, because the flowers moved and the birds did not [5]. A date built on 2021 to 2025 therefore describes the present. It should be recalculated, not carved in stone.",
      ],
    },
    {
      heading: "Using a date sensibly",
      paragraphs: [
        "Treat it as the center of a window. The range column tells you how wide that window has been, usually three to ten days. Then shade it for your own yard:",
      ],
      list: [
        "Live in the south of your state, or near the coast? Lean toward the early end.",
        "Live high in the mountains? Expect to wait, sometimes for weeks.",
        "Want to catch the very first bird? Look at the first-regulars date on the state pages, not at typical arrival.",
        "Seen one far ahead of schedule? Report it to eBird. That is how the next set of dates improves.",
      ],
    },
    {
      heading: "What these dates are not",
      paragraphs: [
        "They are not a forecast. We do not know what the coming spring will do, and a page that promised this year's dates in advance would be guessing. They are also not a count of birds. A share of one percent means one record in a hundred was that species, whether the checklist held two individuals or twenty.",
        "Finally, records cluster where people live. A statewide figure leans toward its cities, which is one more reason to compare the regional dates when a state page offers them. For the species around you in other months, look them up in the [bird encyclopedia](/birds).",
      ],
    },
  ],
  faqHeading: "Bird migration dates: common questions",
  faq: [
    { question: "Where do the bird migration dates come from?", answer: "From eBird records for 2021 through 2025, distributed by GBIF under a Creative Commons Attribution license [1]. The calculation is our own." },
    { question: "Why is the peak in August and not at arrival?", answer: "Because arrival brings only the adults. By late summer their young are on the wing and northern birds are passing through, so far more birds are present." },
    { question: "How often are the dates updated?", answer: "They can be recalculated once another full year has been added to the open dataset. The present edition stops at the end of 2025." },
  ],
  sources: [
    { id: 1, ...EBIRD },
    { id: 2, label: "Audubon: When to Expect Hummingbirds at Your Feeders and Flowers This Spring", url: "https://www.audubon.org/news/when-expect-hummingbirds-your-yard-spring", accessed: READ },
    { id: 3, label: "Ask Extension, quoting the Cornell Lab of Ornithology on fall feeding and migration", url: "https://ask.extension.org/kb/faq.php?id=945744", accessed: READ },
    { id: 4, label: "National Park Service: Pollinators, Hummingbirds", url: "https://www.nps.gov/articles/hummingbirds.htm", accessed: READ },
    { id: 5, label: "National Science Foundation via EurekAlert: Where have all the hummingbirds gone? (2012)", url: "https://www.eurekalert.org/news-releases/733902", accessed: READ },
  ],
};

export const hummingbirdHub: MigrationHubContent = {
  keyword: "when do hummingbirds arrive",
  title: "When Do Hummingbirds Arrive? Dates for All 50 States",
  description: "When do hummingbirds arrive in your state? Typical arrival and departure dates for all 50 states from 2021–2025 records, with feeder dates, recipe and cleaning.",
  h1: "When do hummingbirds arrive in each state?",
  image: {
    ...pick({ ...groupImages["ruby-throated-hummingbird"], provider: "Wikimedia Commons" }),
    alt: "Ruby-throated Hummingbird, the species most people mean when they ask when do hummingbirds arrive",
    caption: "Ruby-throated Hummingbird, the only species that nests in the East.",
  },
  intro: [
    "When do hummingbirds arrive? On the Gulf Coast, in the second week of March. Along the Canadian border, in the first days of May. Everyone else is somewhere between, and the table below gives the typical day for each state along with the date they are nearly gone. It is the hummingbird part of our [bird migration dates](/migration).",
    "All of it is calculated from eBird records for 2021 through 2025 [1]. In short, the date marks when a spring increase has clearly begun, not when the first lone scout was seen.",
  ],
  sections: [
    {
      heading: "When hummingbirds arrive, on a map",
      paragraphs: [
        "Read it from bottom to top. The shading darkens as the weeks go by, and it crosses the eastern half of the country in about eight of them. The West is less orderly, because mountains, deserts and half a dozen species each keep their own time. Rufous Hummingbirds reach Oregon and Washington before Ruby-throats have reached Tennessee.",
      ],
      slot: "map",
    },
    {
      heading: "Arrival, departure and feeder dates for 50 states",
      paragraphs: [
        "The main migrant is the spring species with the most records in that state. Feeder out falls two weeks before typical arrival, and feeder in two weeks after the birds are nearly gone. Linked states have their own page with regional dates and local plants.",
      ],
      slot: "table",
    },
    {
      heading: "Which hummingbird should you expect?",
      paragraphs: [
        "East of the Great Plains there is really only one answer, and west of them there are several.",
      ],
      list: [
        "Ruby-throated: every state from the Plains to the Atlantic. Audubon describes it reaching the Gulf Coast in numbers by early March and filtering north over two months, males about a week before females [2].",
        "Black-chinned: the desert Southwest, Utah, Nevada, Idaho and much of Texas, usually at lower elevations.",
        "Broad-tailed: the central and southern Rockies, with a metallic wing trill that gives the males away [2].",
        "Rufous: the Pacific Northwest and Alaska in spring. Over the Rockies it appears mainly from July, already southbound.",
        "Anna's: resident along the Pacific and in southern Arizona [3]. If you have one in December, nothing is wrong.",
      ],
    },
    {
      heading: "When to put a hummingbird feeder out",
      paragraphs: [
        "Audubon suggests hanging a feeder about one week before the birds normally arrive [3]. We double that. Our arrival date is a median, so in half of all years they come sooner, and a 14-day lead covers nearly every early spring in the data. The price is a single extra change of nectar.",
        "The Smithsonian's rougher guide points the same way: mid-February in the far South, early to mid-April in the middle latitudes and early May in the North [4].",
      ],
    },
    {
      heading: "When to take it down again",
      paragraphs: [
        "Not on Labor Day, whatever the neighbors say. A full feeder does not delay migration. Birds leave when day length tells them to, and Cornell encourages people to keep nectar up for several weeks after the last one has gone, in case a straggler needs fuel [5]. Two weeks past the 99 percent date is our minimum.",
        "In the Southeast and along the Gulf there is a case for never stopping. Western species, Rufous above all, winter there in small numbers, and a maintained feeder is often how they are noticed.",
      ],
    },
    {
      heading: "Nectar: one recipe for every state",
      paragraphs: [
        "Four parts water, one part plain white sugar. That is the whole recipe, and no state, season or species of hummingbird calls for another.",
      ],
      list: [
        "Use refined white sugar only. Honey, brown sugar, raw sugar and artificial sweeteners can harm the birds [3][4].",
        "Leave out red dye. The feeder's red parts are enough to attract attention [3].",
        "Boiling is optional. Audubon brings the mix to a boil and cools it [3]; the Smithsonian says stirring until it dissolves will do [4].",
        "Refrigerate what is left over, for a week at most [4].",
      ],
      after: [
        "For an eight-ounce bottle that is a quarter cup of sugar in one cup of water. For any other size, use the [hummingbird nectar calculator](/tools/hummingbird-nectar-calculator).",
      ],
    },
    {
      heading: "Cleaning matters more than the date",
      paragraphs: [
        "Warm sugar water grows mold. Audubon's schedule is every day or two in hot weather, every three days when it is mild, and twice a week when it is cool [3]. Empty the bottle completely each time, even if nobody has touched it.",
        "Hot tap water and a brush do most of the work, with hydrogen peroxide or weak vinegar for stains. Avoid dish soap, which can leave a residue [3]. Any sign of mold, or a visibly sick bird, means washing at once. Hang the clean feeder in shade, away from windows and near a tree where a bird can perch between drinks [4]. If you are still choosing one, see our guide to the [hummingbird feeder](/feeders/hummingbird-feeder).",
      ],
    },
    {
      heading: "Why the birds disappear in June",
      paragraphs: [
        "It happens nearly everywhere, and it is the commonest reason people take a feeder down too soon. Females are incubating or feeding nestlings on insects, and wildflowers are at their best. In most eastern states the share of records in August is two to three times that of May. Keep the nectar fresh and wait for the young birds.",
      ],
    },
  ],
  faqHeading: "When do hummingbirds arrive and leave? Quick answers",
  faq: [
    { question: "Which state gets hummingbirds first?", answer: "Among states with a clear arrival, Oregon, where Rufous Hummingbirds settle in at the end of February. In the East it is Mississippi, in the second week of March." },
    { question: "Where do hummingbirds arrive last?", answer: "North Dakota, whose Ruby-throats are typically a week into May. Wyoming, South Dakota and Minnesota are only days ahead." },
    { question: "Do male or female hummingbirds come first?", answer: "Males, by about a week, to claim territory before the females get there [2]." },
    { question: "What if I see one weeks before the date for my state?", answer: "Enjoy it and put the feeder up. Scouts run well ahead of the main wave, and a few western hummingbirds winter in the East. The date describes the many, not the first." },
  ],
  sources: [
    { id: 1, ...EBIRD },
    { id: 2, label: "Audubon: When to Expect Hummingbirds at Your Feeders and Flowers This Spring", url: "https://www.audubon.org/news/when-expect-hummingbirds-your-yard-spring", accessed: READ },
    { id: 3, label: "Audubon: Hummingbird Feeding FAQs", url: "https://www.audubon.org/news/hummingbird-feeding-faqs", accessed: READ },
    { id: 4, label: "Smithsonian's National Zoo and Conservation Biology Institute: Hummingbird Nectar Recipe", url: "https://nationalzoo.si.edu/migratory-birds/hummingbird-nectar-recipe", accessed: READ },
    { id: 5, label: "Ask Extension, quoting the Cornell Lab of Ornithology on fall feeding and migration", url: "https://ask.extension.org/kb/faq.php?id=945744", accessed: READ },
  ],
};

function pick(image: { src: string; width: number; height: number; credit: string; creditUrl: string; license: string; licenseUrl: string; provider: string }) {
  const { src, width, height, credit, creditUrl, license, licenseUrl, provider } = image;
  return { src, width, height, credit, creditUrl, license, licenseUrl, provider };
}
