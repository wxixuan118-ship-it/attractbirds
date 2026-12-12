import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const michigan: MigrationContent = {
  state: "michigan",
  keyword: "orioles arrive in Michigan",
  title: "When Do Orioles Arrive in Michigan? Detroit to the U.P.",
  description: "Orioles arrive in Michigan around {arrive} in the south and {upper.arrive} in the Upper Peninsula. Five years of dates, the jelly debate and local plants.",
  h1: "When Do Orioles Arrive in Michigan?",
  image: photo("michigan-oriole", "Baltimore Oriole beside a cup of jelly in a roofed feeder, days after orioles arrive in Michigan", "A Baltimore Oriole at a feeder with a jelly cup in Michigan, May 3."),
  intro: [
    "Orioles arrive in Michigan in two steps. Detroit, Ann Arbor and Kalamazoo have Baltimore Orioles by {south.arrive}. Marquette and the rest of the Upper Peninsula wait until {upper.arrive}, a full {days south.arrive upper.arrive} days more. Because most reports come from the south, the statewide date is also {arrive}. The [list of oriole dates for every state](/migration/orioles) shows where that stands nationally.",
    "These are medians for 2021 through 2025 drawn from {records} Baltimore Oriole reports [1], and they follow the same rules as all our [arrival and departure dates](/migration).",
  ],
  facts: [
    { label: "Southern Michigan", value: "{south.arrive}" },
    { label: "Upper Peninsula", value: "{upper.arrive}" },
    { label: "Peak", value: "{peak}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "North of the bridge, orioles come with the trilliums",
      paragraphs: [
        "Betsy Bloom writes a nature column from Six Mile Lake in Dickinson County, at the Wisconsin border. In 2024 her first tropical migrants came on the first weekend of May, with the Baltimore Orioles ahead of the grosbeaks, hummingbirds and buntings. Trilliums and fruit trees were just opening [2]. The peninsula's five-year range, {upper.arrive.earliest} to {upper.arrive.latest}, includes that weekend. Her orioles ignored no food on offer that spring. They took oranges and jelly, worked the suet, and learned to drink from the hummingbird feeders [2].",
        "The northern season is compressed. Peak reporting follows arrival by only {days upper.arrive upper.peak} days in the Upper Peninsula. South of the 43rd parallel the gap is {days south.arrive south.peak}.",
      ],
      table: {
        caption: "Southern Michigan and the Upper Peninsula",
        rowHeader: "Where",
        columns: [["Earliest birds", "first"], ["Arrival", "arrive"], ["Peak", "peak"], ["Winding down", "leaving"]],
        noteHeader: "Plan for",
        rows: [
          { label: "South of 43°N", scope: "south", note: "Feeder up on {south.putOut}" },
          { label: "North of 45.8°N", scope: "upper", note: "Feeder up on {upper.putOut}; bears are awake too" },
        ],
      },
      after: [
        "Between the two lies most of the Lower Peninsula. From Saginaw Bay to the Straits, assume a date somewhere in the first days of May.",
      ],
    },
    {
      heading: "When orioles arrive in Michigan in a cold spring, or a warm one",
      paragraphs: [
        "Among the Great Lakes states Michigan has one of the widest spreads: {days arrive.earliest arrive.latest} days between its earliest and latest arrival. The last birds do not share that looseness. Every year the season wound up between {gone.earliest} and {gone.latest}.",
      ],
      table: {
        caption: "Baltimore Oriole, Michigan, 2021 to 2025",
        rowHeader: "Season",
        columns: [["Earliest birds", "first"], ["Arrival", "arrive"], ["Peak", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "Comment",
        rows: [
          { label: "2021", scope: "2021", note: "Slow to build, with the latest peak" },
          { label: "2022", scope: "2022", note: "A week from scouts to main group" },
          { label: "2023", scope: "2023", note: "The only May arrival" },
          { label: "2024", scope: "2024", note: "Peak came soonest" },
          { label: "2025", scope: "2025", note: "Soonest arrival by two days" },
        ],
      },
    },
    {
      heading: "The grape jelly question in Michigan",
      paragraphs: [
        "Few foods divide oriole watchers like grape jelly, and the U.P. has had the argument in print. In 2025 Bloom passed on the advice of Duluth author Laura Erickson: small containers, no artificial sweetener or color, and the simplest ingredient list you can find. Erickson had once found a nuthatch stuck up to its eyes in a bowl she had filled [3].",
        "A year later the columnist corrected herself. Erickson had changed her mind in 2023, after a rehabilitation center in Antigo, Wisconsin, took in three hummingbirds coated in jelly. The center's position is that nobody should feed it, and that oranges carry less risk [4].",
        "Our suggestion for a Michigan yard is simple enough:",
      ],
      list: [
        "Use orange halves as the main attraction from {putOut} to early June.",
        "Add sugar water, one part sugar in six of water, in a feeder with a perch. The [mixing tool](/tools/hummingbird-nectar-calculator) does the sums.",
        "If you do serve jelly, spread a thin layer in an empty orange peel and stop once nesting begins. Bloom does both [4].",
        "Try a dish of mealworms after that, for parents who are hunting insects anyway.",
        "Where bears roam, take feeders in at night. A bear emptied and bent the suet cage at Six Mile Lake in 2025 [3].",
      ],
      after: [
        "The mixing ratio, the cleaning schedule and the reasons behind both are on our [oriole overview](/migration/orioles).",
      ],
    },
    {
      heading: "Orchard Orioles in Michigan: same start, earlier finish",
      paragraphs: [
        "Michigan's second species shows up on the same median day, {orchard-oriole.arrive}. It is far less common, with one report for every nine or ten of the Baltimore. The month to find one is May, at {orchard-oriole.share05} per 1,000 bird reports. By August that has dropped to {orchard-oriole.share08}, and {orchard-oriole.gone} closes its season, {days orchard-oriole.gone gone} days ahead of the Baltimore.",
        "Note the bump in the Baltimore line during August. Parents and fledglings are about then, and the University of Michigan's BioKIDS project says adults that use a feeder will bring their young to it [5]. The [Baltimore Oriole profile](/birds/baltimore-oriole) describes the dull first-year plumage you are likely to see.",
      ],
      curve: {
        title: "Michigan orioles over twelve months",
        alt: "Chart of two lines: orioles arrive in Michigan at the end of April, reach a high in mid-May, and Baltimore Orioles show a second smaller rise in early August",
        caption: "Reports of each oriole per 1,000 bird reports in Michigan, weekly, averaged over five years.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "What to plant for Michigan orioles",
      paragraphs: [
        "Start from the nest. BioKIDS lists elms, maples, willows and apples as preferred trees, with the pouch slung 25 to 30 feet up [5]. An old apple tree by the garage qualifies. Males come a few days before females [5], so the bird singing over your lawn in the first week has probably not chosen a tree yet. She does the building, and starts a fresh nest every year.",
        "Next comes food on the branch. Orioles are a useful enemy of the forest tent caterpillar, taking both larvae and pupae [5], so leave a tent or two where you can stand it. For fruit, Nebraska Extension notes that orioles love dark kinds such as mulberry, serviceberry, grape and dark red cherry, and it names pin cherry and chokecherry among the wild ones [6]. Chokecherry was blooming near Iron Mountain as the 2025 orioles came in [3].",
        "[Red mulberry](/plants/red-mulberry) is recorded from Michigan, too [7]. Keep it away from the drive, because the dropped fruit stains.",
      ],
    },
    {
      heading: "Michigan and the states around it",
      paragraphs: [
        "Orioles reach Indiana and Ohio first, as you would expect. Wisconsin, across the lake, runs on virtually the same clock.",
      ],
      table: {
        caption: "Main oriole dates in the region",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Seen from Michigan",
        rows: [
          { label: "Indiana", scope: "@indiana", note: "Five days ahead" },
          { label: "Ohio", scope: "@ohio", note: "Four days ahead" },
          { label: "Illinois", scope: "@illinois", note: "Two days ahead" },
          { label: "Wisconsin", scope: "@wisconsin", note: "One day behind" },
          { label: "Minnesota", scope: "@minnesota", note: "Three days behind" },
        ],
      },
    },
  ],
  faqHeading: "More about Michigan orioles",
  faq: [
    { question: "Is Mother's Day a good time for orioles in Michigan?", answer: "It is the best time. The statewide peak is {peak}, and in the five years it fell between {peak.earliest} and {peak.latest}." },
    { question: "When can I stop feeding orioles?", answer: "Traffic at fruit usually ends in June. Anyone keeping nectar going can wash up for good around {takeDown}." },
    { question: "Where can I hear one without a feeder?", answer: "Try a city arboretum in May. Birders on a Thursday walk at Nichols Arboretum in Ann Arbor heard a male sing in 2018, then watched two males court one female [8]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Iron Mountain Daily News, Betsy Bloom: Neotropical migrants arrive (May 11, 2024)", url: "https://www.ironmountaindailynews.com/news/local-news/2024/05/neotropical-migrants-arrive/", accessed: READ },
    { id: 3, label: "Iron Mountain Daily News, Betsy Bloom: Migration wave makes for a colorful UP spring (May 2025)", url: "https://www.ironmountaindailynews.com/news/local-news/2025/05/migration-wave-makes-for-a-colorful-up-spring/", accessed: READ },
    { id: 4, label: "Iron Mountain Daily News, Betsy Bloom: A case against grape jelly for the birds (May 2026)", url: "https://www.ironmountaindailynews.com/news/local-news/2026/05/a-case-against-grape-jelly-for-the-birds/", accessed: READ },
    { id: 5, label: "University of Michigan, BioKIDS: Icterus galbula", url: "https://www.biokids.umich.edu/critters/Icterus_galbula", accessed: READ },
    { id: 6, label: "Nebraska Extension in Lancaster County: Attracting Baltimore Orioles to Your Landscape", url: "https://lancaster.unl.edu/attracting-baltimore-orioles-your-landscape", accessed: READ },
    { id: 7, label: "NC State Extension Gardener Plant Toolbox: Morus rubra (distribution and fruit)", url: "https://plants.ces.ncsu.edu/plants/morus-rubra/", accessed: READ },
    { id: 8, label: "Michigan Public: Mornings in Michigan, the early birder gets the warblers, chickadees, and orioles (May 23, 2018)", url: "https://www.michiganpublic.org/environment-science/2018-05-23/mornings-in-michigan-the-early-birder-gets-the-warblers-chickadees-and-orioles", accessed: READ },
  ],
};
