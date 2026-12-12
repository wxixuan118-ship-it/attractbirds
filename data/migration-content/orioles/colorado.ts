import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const colorado: MigrationContent = {
  state: "colorado",
  keyword: "orioles arrive in Colorado",
  title: "When Orioles Arrive in Colorado (and Why They Leave in July)",
  description: "Bullock's Orioles arrive in Colorado around {arrive} and start south in July. Dates for the Front Range and Western Slope, plus what to feed and plant.",
  h1: "When Orioles Arrive in Colorado",
  image: photo("colorado-oriole", "Bullock's Oriole beside a mullein stalk near Bellvue, the species people mean when orioles arrive in Colorado", "A Bullock's Oriole beside Highway 14 at Bellvue, Colorado, June 22."),
  intro: [
    "When orioles arrive in Colorado, the calendar usually says {arrive}. Most of them are Bullock's Orioles, the orange-faced western cousin of the Baltimore. In five years the date stayed between {arrive.earliest} and {arrive.latest}. To see which species leads in each state, open the [North American oriole dates](/migration/orioles).",
    "Nine in ten Colorado oriole records are of this one bird, {records} of them since 2021 [1]. The same public records, handled the same way, feed our [migration timing pages](/migration).",
  ],
  facts: [
    { label: "Western Slope", value: "{west.arrive}" },
    { label: "Front Range", value: "{east.arrive}" },
    { label: "Reports crest", value: "{peak}" },
    { label: "Most have left", value: "{leaving}" },
  ],
  sections: [
    {
      heading: "Colorado's orioles keep a short summer",
      paragraphs: [
        "Eastern readers may be surprised by the far end of this curve. Nine tenths of the year's records are in by {leaving}. Audubon's field guide says many Bullock's Orioles quit northern nesting areas by the end of July [2], and the five Colorado seasons agree to within {days leaving.earliest leaving.latest} days.",
        "The reason is feathers. Bullock's Orioles put off their yearly molt until they are partway south. Birds tagged in British Columbia with tiny light loggers were found to spend about two months in northwestern Mexico and the neighboring Southwest, where summer monsoon rains bring a burst of insects and fruit. Scientists think dry late summers in the interior West push them out and the rains pull them in [3].",
        "So an empty cottonwood in August is normal here. A Baltimore Oriole in Ohio would still be around.",
      ],
      curve: {
        title: "Bullock's and Orchard Orioles in Colorado",
        alt: "Line graph of weekly reports: Bullock's Orioles arrive in Colorado in late April, crest in May, thin out through July and are almost absent by September, with Orchard Orioles a low line beneath",
        caption: "Reports per 1,000 bird reports in Colorado for the two regular orioles, weekly means for five years.",
        species: ["bullocks-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Western Slope orioles have a small lead",
      paragraphs: [
        "Grand Junction sees them before Denver does, but not by much. West of 106.5°W the arrival date is {west.arrive}; along the Front Range and its foothills it is {east.arrive}. The larger gap is in the crest. Western reports top out on {west.peak}, eastern ones on {east.peak}.",
        "Treat both as dates for plains and river valleys. Neither figure is split by elevation, and a mountain town may well run later.",
      ],
      table: {
        caption: "Bullock's Oriole on either side of the Rockies",
        rowHeader: "Side",
        columns: [["Pioneers", "first"], ["Arrived", "arrive"], ["Crest", "peak"], ["Most have left", "leaving"]],
        noteHeader: "Hang fruit and nectar",
        rows: [
          { label: "Western Slope", scope: "west", note: "{west.putOut}" },
          { label: "Front Range and foothills", scope: "east", note: "{east.putOut}" },
        ],
      },
    },
    {
      heading: "Dates orioles arrive in Colorado, 2021 to 2025",
      paragraphs: [
        "The pioneers are punctual. In five years their date moved by {days first.earliest first.latest} days. Arrival of the main group moved by {days arrive.earliest arrive.latest}.",
      ],
      table: {
        caption: "Bullock's Oriole in Colorado by year",
        rowHeader: "Year",
        columns: [["Pioneers", "first"], ["Arrived", "arrive"], ["Crest", "peak"], ["Most have left", "leaving"]],
        noteHeader: "Remark",
        rows: [
          { label: "2021", scope: "2021", note: "Slowest buildup of the five" },
          { label: "2022", scope: "2022", note: "Soonest arrival and soonest crest" },
          { label: "2023", scope: "2023", note: "Ordinary in every column" },
          { label: "2024", scope: "2024", note: "Five days from pioneers to arrival" },
          { label: "2025", scope: "2025", note: "Crest near the end of May" },
        ],
      },
    },
    {
      heading: "Where to look for orioles in Colorado",
      paragraphs: [
        "Follow water. Jeff Birek of the Rocky Mountain Bird Observatory told public radio station KVNF that Bullock's Orioles both pass through and breed in the state, and that they like the land along rivers [4]. Plains cottonwood grows between 3,500 and 6,500 feet [5], which makes a fair guide to oriole country too. They also accept farmyards, leafy suburbs and isolated groves [2]. The nest is a pouch slung from the thin tips of a tall tree, usually 10 to 25 feet up [2].",
        "The same birds come back. At Chico Basin Ranch, banders caught a male on May 29, 2026 that had been banded as an adult in May 2023, making him at least six years old. Two male Orchard Orioles chased each other into a net the same morning [6].",
      ],
    },
    {
      heading: "Colorado's less common orioles",
      paragraphs: [
        "The Orchard Oriole is the only other species with steady numbers. It is due {orchard-oriole.arrive} and nearly gone by {orchard-oriole.gone}. Males are dark chestnut, and [this profile](/birds/orchard-oriole) helps with the yellow-green females. Reports run at {orchard-oriole.share05} per 1,000 in May, against {share05} for Bullock's.",
        "Scott's Oriole, lemon yellow and black, has spread into western Colorado as a breeder since the 1970s. Look in open juniper and pinyon [7]. Out on the Plains, Baltimore and Bullock's Orioles interbreed where their ranges meet [2], and a bird with mixed features may be exactly that.",
      ],
    },
    {
      heading: "Feeding orioles when they arrive in Colorado",
      paragraphs: [
        "Start on {putOut}. There may still be frost at night, so take nectar in and put it back at breakfast. Audubon confirms that Bullock's Orioles visit both sugar water and fruit at feeders [2].",
      ],
      list: [
        "Berries and orange halves. Bird Conservancy of the Rockies favors natural, unprocessed food and names these two as things orioles enjoy [8].",
        "Nectar at one part sugar to six of water. Use our [ratio calculator](/tools/hummingbird-nectar-calculator), and do not dye it.",
        "Mealworms in late May and June. Insects, caterpillars above all, are the bulk of the summer diet [2].",
        "Jelly in tiny amounts only, or not at all. The [main page on orioles](/migration/orioles) sets out the case against it.",
      ],
      after: [
        "You can stop early. With most birds gone by the first of August there is little reason to keep a fruit feeder going, although nectar until {takeDown} may catch a straggler from farther north.",
      ],
    },
    {
      heading: "Native plants for a Colorado oriole yard",
      paragraphs: [
        "Colorado State University Extension lists western chokecherry, golden currant and Saskatoon serviceberry among shrubs native to the state, and notes that they need extra water only until established [9]. For flowers, the Colorado Native Plant Society's bird list matches orioles with columbine, Indian paintbrush, Rocky Mountain bee plant and showy milkweed [10]. If there is room and a ditch nearby, a cottonwood will do more than any of them.",
      ],
    },
    {
      heading: "Orioles in the states around Colorado",
      paragraphs: [
        "To the south and west the leading bird is also Bullock's. To the east it changes to the Baltimore, so compare those two rows with care.",
      ],
      table: {
        caption: "Leading oriole in nearby states",
        rowHeader: "State",
        columns: [["Arrived", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Species and gap",
        rows: [
          { label: "New Mexico", scope: "@new-mexico", note: "Bullock's, two weeks ahead" },
          { label: "Utah", scope: "@utah", note: "Bullock's, three days ahead" },
          { label: "Wyoming", scope: "@wyoming", note: "Bullock's, three days behind" },
          { label: "Nebraska", scope: "@nebraska", note: "Baltimore, three days ahead" },
          { label: "Kansas", scope: "@kansas", note: "Baltimore, nine days ahead" },
        ],
      },
    },
  ],
  faqHeading: "Colorado orioles, briefly",
  faq: [
    { question: "Are there Baltimore Orioles in Colorado?", answer: "A few. The two species meet on the western Great Plains [2]. An orange oriole in Denver or Grand Junction is far more likely a Bullock's. Check for an orange cheek and a big white patch on the wing." },
    { question: "Should I worry if my orioles vanish in July?", answer: "No. They finish nesting and head for the monsoon country to grow new feathers [3]." },
    { question: "What is the stocking hanging in my cottonwood in winter?", answer: "Probably last summer's oriole nest. A Montana naturalist describes finding them still firmly tied on after a season of blizzards [11]. Pairs seldom use one twice, so an old one can be left to the wind or cut down for a closer look." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Audubon Field Guide: Bullock's Oriole", url: "https://www.audubon.org/field-guide/bird/bullocks-oriole", accessed: READ },
    { id: 3, label: "The Tyee: Here come the songbirds, and why some leave early (March 22, 2021)", url: "https://thetyee.ca/News/2021/03/22/Here-Come-Songbirds-Leave-Early/", accessed: READ },
    { id: 4, label: "KVNF Public Radio, iSeeChange: interview with Jeff Birek, Rocky Mountain Bird Observatory (May 10, 2015)", url: "https://www.kvnf.org/environment/2015-05-10/iseechange-birds-not-thrown-off-by-warm-temps", accessed: READ },
    { id: 5, label: "Colorado State Forest Service: Colorado's major tree species", url: "https://csfs.colostate.edu/colorado-trees/colorados-major-tree-species/", accessed: READ },
    { id: 6, label: "Bird Conservancy of the Rockies, Chico Basin Ranch banding report, May 29, 2026 (COBirds list)", url: "https://groups.google.com/g/cobirds/c/zhWhEx4kSAU", accessed: READ },
    { id: 7, label: "Audubon Field Guide: Scott's Oriole", url: "https://www.audubon.org/field-guide/bird/scotts-oriole", accessed: READ },
    { id: 8, label: "Bird Conservancy of the Rockies: Creating your bird-friendly home habitat", url: "https://www.birdconservancy.org/resources/live-bird-friendly/noco_habitat/", accessed: READ },
    { id: 9, label: "Colorado State University Extension 7.422: Native Shrubs for Colorado Landscapes", url: "https://extension.colostate.edu/topic-areas/yard-garden/native-shrubs-for-colorado-landscapes-7-422/", accessed: READ },
    { id: 10, label: "Colorado Native Plant Society and Denver Audubon: Native plants for birds", url: "https://conps.org/native-plants-for-birds-final", accessed: READ },
    { id: 11, label: "Montana Natural History Center: Oriole nests, relics of summer", url: "https://www.montananaturalist.org/blog-post/oriole-nests-relics-of-summer/", accessed: READ },
  ],
};
