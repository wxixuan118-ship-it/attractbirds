import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const missouri: MigrationContent = {
  state: "missouri",
  keyword: "hummingbirds arrive in Missouri",
  title: "When Do Hummingbirds Arrive in Missouri? Ozarks to Iowa Line",
  description: "Hummingbirds arrive in Missouri about {arrive}: {south.arrive} in the southern Ozarks, {north.arrive} north of Columbia. Feeder dates, native plants and fall timing.",
  h1: "When Do Hummingbirds Arrive in Missouri?",
  image: photo("missouri-hummingbird", "Male Ruby-throated Hummingbird perched on a post in Douglas County three weeks after hummingbirds arrive in Missouri", "A male in the Ozarks, Douglas County, May 3."),
  intro: [
    "Hummingbirds arrive in Missouri around {arrive}, give or take a few days. The Ozark counties along the Arkansas border see them near {south.arrive}, while Kirksville and St. Joseph are ten days behind. Nine tenths of the season is over by {leaving} and few birds remain past {gone}. Compare the [hummingbird arrival dates for every state](/migration/hummingbirds) if you are traveling.",
    "We derived these dates from {records} Ruby-throated Hummingbird entries in the eBird archive, all from Missouri and all dated 2021 to 2025 [1]. When hummingbirds arrive in Missouri depends mainly on how far south you live, less on the year. How an entry becomes a date is covered in [bird migration dates explained](/migration).",
  ],
  facts: [
    { label: "Southern Ozarks", value: "{south.arrive}" },
    { label: "Missouri overall", value: "{arrive}" },
    { label: "Northern counties", value: "{north.arrive}" },
    { label: "Few after", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Hummingbirds arrive in Missouri from the Bootheel up",
      paragraphs: [
        "Cut Missouri along 37.5°N and everything below, Springfield, Branson, West Plains and the Bootheel, forms one early block. Above 39°N, meaning Kansas City, Hannibal and the farm country up to Iowa, is the late block. The two lines lie little more than a hundred miles apart, and the birds need {days south.arrive north.arrive} days to cover it.",
        "University of Missouri Extension builds the same split into its advice. It tells southern Missourians to hang feeders in the first week of April and everyone else to wait one or two weeks more [2]. Extension also says birds usually come early to mid-April and cautions that weather can shift this considerably [2].",
      ],
      table: {
        caption: "Two Missouris, 2021–2025",
        rowHeader: "Block",
        columns: [["Vanguard", "first"], ["Typical arrival", "arrive"], ["On the way out", "leaving"], ["Few after", "gone"]],
        noteHeader: "Practical reading",
        rows: [
          { label: "South of 37.5°N", scope: "south", note: "Set up before April begins" },
          { label: "North of 39°N", scope: "north", note: "Set up in the first week of April, be done by mid-October" },
        ],
      },
    },
    {
      heading: "How much did the arrival shift between years?",
      paragraphs: [
        "A full week separates the extremes, {arrive.earliest} in 2024 and {arrive.latest} in 2021. That is more play than Tennessee shows just to the southeast. In both of those years the vanguard was early, so an April 2 sighting is no promise that the rest are coming soon.",
      ],
      table: {
        caption: "Missouri seasons side by side",
        rowHeader: "Year",
        columns: [["Vanguard", "first"], ["Typical arrival", "arrive"], ["Top day", "peak"], ["Few after", "gone"]],
        noteHeader: "What stood out",
        rows: [
          { label: "2021", scope: "2021", note: "Two weeks between vanguard and main group" },
          { label: "2022", scope: "2022", note: "Within a day of the median in every column" },
          { label: "2023", scope: "2023", note: "Top day came in August, yet birds stayed late" },
          { label: "2024", scope: "2024", note: "Everything early" },
          { label: "2025", scope: "2025", note: "Largest sample, {2025.records} entries" },
        ],
      },
    },
    {
      heading: "August belongs to the travelers",
      paragraphs: [
        "The Department of Conservation has watched this for years: numbers swell in August when birds from farther north start to move through, Missouri's own begin leaving around the middle of that month, and nearly all are gone by early October [3]. Our curve agrees on every point. The species rises from {share05} per 1,000 bird entries in May to {share08} in August, and holds {share09} in September.",
        "Nesting fills the weeks between. Females start in the middle of May, and some pairs produce a second brood [3]; Extension places that second clutch in July [2]. It also credits an adult female with up to 2,000 insects a day [2], a good argument against spraying the garden.",
        "Once hatched, the chicks need about three weeks to become independent, and a female often builds on top of her old nest the following year [2]. What she looks for is a mix: woodland to nest in, with meadow, yard or garden close by to feed in, and shallow water for bathing. Hummingbirds will fly through a lawn sprinkler, Extension notes, and they use a birdbath if a few stones make part of it shallow [2].",
      ],
      curve: {
        title: "Ruby-throated Hummingbird in Missouri, January to December",
        alt: "Season chart: hummingbirds arrive in Missouri in the second week of April, increase to a broad August and early September summit and vanish in early October",
        caption: "Entries per 1,000 bird entries in Missouri, smoothed over a week, mean of 2021–2025.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Missouri wildflowers on a hummingbird schedule",
      paragraphs: [
        "Wild columbine is the one to start with. The Department of Conservation points out that its bloom time matches the northward migration and that its native range nearly coincides with the area where Ruby-throats breed; the bird is its number one pollinator [4]. From there the state's field guide supplies bloom months for a relay:",
      ],
      list: [
        "April into July: wild columbine, native everywhere but the Southeast Lowlands [4].",
        "April through June: red buckeye, wild only in the southeast but grown in yards everywhere [5].",
        "May through October: royal catchfly, at home in the Ozarks, with hummingbirds as a primary pollinator [6].",
        "July through October: cardinal flower, for wet soil and the southbound rush [7].",
      ],
      after: [
        "Between them these four cover the whole stay. Add trumpet creeper or native honeysuckle on a fence and jewelweed in a damp corner, both on the department's list of favorites [3].",
      ],
    },
    {
      heading: "Feeder routine for a Missouri season",
      paragraphs: [
        "Our own counting gives {south.putOut} for the south, {putOut} for the middle and {north.putOut} for the north. At the other end, Extension advises leaving feeders up through October for passing migrants [2], which is a little longer than the {takeDown} our formula produces; follow whichever is easier to remember.",
        "Extension suggests several feeders set 10 to 15 feet apart, because one dominant male will try to hold a single one against all comers [2]. Mixing ratios and washing are covered once, for all states, under [hummingbird nectar and cleaning](/migration/hummingbirds).",
      ],
    },
    {
      heading: "Rufous and other late surprises",
      paragraphs: [
        "Western hummingbirds do reach Missouri. The Rufous is an occasional migrant, seen mostly in the western half of the state between July and November [3]. Most of the strays are noticed in mid to late fall, when the Ruby-throats have cleared out, and a few have survived into winter at nectar kept liquid by floodlights [3]. If a hummingbird visits you at Thanksgiving, take pictures of the spread tail.",
      ],
    },
    {
      heading: "Missouri among its neighbors",
      paragraphs: [
        "The spring front runs almost due north through the middle of the country, and the table reads like a timetable.",
      ],
      table: {
        caption: "From Arkansas to Iowa",
        rowHeader: "State",
        columns: [["Typical arrival", "arrive"], ["Few after", "gone"]],
        noteHeader: "Relative to Missouri",
        rows: [
          { label: "Arkansas", scope: "@arkansas", note: "Fifteen days sooner" },
          { label: "Kansas", scope: "@kansas", note: "Five days later" },
          { label: "Illinois", scope: "@illinois", note: "Ten days later, level with Ohio" },
          { label: "Iowa", scope: "@iowa", note: "Closes the line, nearly two weeks on" },
        ],
      },
    },
  ],
  faqHeading: "Missouri: quick questions",
  faq: [
    { question: "When do hummingbirds reach St. Louis?", answer: "St. Louis lies at 38.6°N, between our two blocks, so the statewide date of {arrive} is the best estimate. A very early bird could appear from {first}." },
    { question: "I found a hummingbird hanging motionless on a cold morning. Is it dead?", answer: "Perhaps only asleep. On chilly mornings in early spring and late fall they go into torpor, a deep energy-saving state [3]. Leave it alone and let it warm up." },
    { question: "Should I plant red buckeye in northern Missouri?", answer: "You can. It is native to the Bootheel but cultivated statewide, and hummingbirds visit the flowers often [5]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "University of Missouri Extension, G9419: ruby-throated hummingbirds in Missouri", url: "https://extension.missouri.edu/publications/g9419", accessed: READ },
    { id: 3, label: "Missouri Department of Conservation field guide: Ruby-Throated Hummingbird", url: "https://mdc.mo.gov/discover-nature/field-guide/ruby-throated-hummingbird", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation field guide: Columbine", url: "https://mdc.mo.gov/discover-nature/field-guide/columbine", accessed: READ },
    { id: 5, label: "Missouri Department of Conservation field guide: Red Buckeye", url: "https://mdc.mo.gov/discover-nature/field-guide/red-buckeye", accessed: READ },
    { id: 6, label: "Missouri Department of Conservation field guide: Royal Catchfly", url: "https://mdc.mo.gov/discover-nature/field-guide/royal-catchfly", accessed: READ },
    { id: 7, label: "Missouri Department of Conservation field guide: Cardinal Flower", url: "https://mdc.mo.gov/discover-nature/field-guide/cardinal-flower", accessed: READ },
  ],
};
