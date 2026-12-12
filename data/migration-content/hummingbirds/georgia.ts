import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const georgia: MigrationContent = {
  state: "georgia",
  keyword: "hummingbirds arrive in Georgia",
  title: "When Do Hummingbirds Arrive in Georgia? Spring & Fall Dates",
  description: "Hummingbirds arrive in Georgia about {arrive}, in the mountains about {north.arrive}, and most are gone by {gone}. Coast versus mountains, feeders and plants.",
  h1: "When Do Hummingbirds Arrive in Georgia?",
  image: photo("georgia-hummingbird", "Ruby-throated Hummingbird feeding at cardinal flower in Decatur, five months after hummingbirds arrive in Georgia", "Cardinal flower in late August, North Decatur."),
  intro: [
    "Hummingbirds arrive in Georgia in the middle of March. The statewide median is {arrive}, and gardens north of Gainesville catch up one week later, near {north.arrive}. The exodus is finished around {gone}, apart from a scattering of winter guests. Georgia is among the first seven states where [hummingbirds arrive each spring](/migration/hummingbirds).",
    "To get there we lined up {records} sightings of the Ruby-throated Hummingbird against everything else Georgia birders reported in the same weeks of 2021 through 2025 [1], a comparison described on the [bird migration dates](/migration) page. The earliest of those springs began {arrive.earliest}, the latest {arrive.latest}.",
  ],
  facts: [
    { label: "Georgia median", value: "{arrive}" },
    { label: "North Georgia", value: "{north.arrive}" },
    { label: "Mostly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "A mountain spring and a coastal winter",
      paragraphs: [
        "Georgia holds two different hummingbird calendars. In the strip above 34°N, from Rome across to Clayton, hardly anyone reports a Ruby-throat in midwinter, so the season has crisp edges: first sustained sightings on {north.first}, typical arrival on {north.arrive}, and an end date of {north.gone}.",
        "Below 32.5°N the edges blur. Along the Coastal Plain from Savannah to Valdosta a few birds remain through December and January, enough to amount to about a sixth of the spring level, and we therefore give that region no arrival date. The state's Wildlife Resources Division describes the pattern in its own words: Ruby-throats are rare past October 31, and most of those that do winter are found along the coast [2].",
        "University of Georgia Extension in Fannin and Gilmer counties tells mountain gardeners that birds reach south Georgia in late February and the north in late March or April [3]. Our median for the north sits at the early edge of that range.",
      ],
    },
    {
      heading: "Does the date hold from one year to the next?",
      paragraphs: [
        "Within a week, yes. The slowest of the five was 2023; the quickest were 2021 and 2025, which tie. Nothing suggests a trend in so short a run, and a change of two or three days is well inside what a cold front can do.",
        "Late summer is far less punctual. The day of the highest count slid from {2023.peak} in one year to {2025.peak} in another, which is a warning against reading too much into a single busy weekend at the feeder.",
      ],
      table: {
        caption: "Five Georgia seasons of the Ruby-throated Hummingbird",
        rowHeader: "Season",
        columns: [["Arrived", "arrive"], ["Highest count", "peak"], ["Mostly gone", "gone"], ["Sightings", "records"]],
        noteHeader: "In short",
        rows: [
          { label: "2021", scope: "2021", note: "Tied for quickest" },
          { label: "2022", scope: "2022", note: "Textbook spring" },
          { label: "2023", scope: "2023", note: "Slow start, very early summit, long goodbye" },
          { label: "2024", scope: "2024", note: "Over soonest" },
          { label: "2025", scope: "2025", note: "Quick start, September summit" },
        ],
      },
    },
    {
      heading: "How hummingbird numbers build across a Georgia summer",
      paragraphs: [
        "The shape of the Georgia year is a long ramp. In April about {share04} of every 1,000 bird sightings are Ruby-throats. That share keeps growing through nesting, reaches {share08} in August and is still {share09} in September before it collapses to {share10} in October.",
        "Georgia females can raise two broods in one summer, in walnut-sized nests set on a small limb that slopes downward [2]. Each brood adds new customers, and travelers from farther north join them in August and September. Anyone whose feeder goes quiet in May should simply keep it clean and wait.",
      ],
      curve: {
        title: "Ruby-throated Hummingbird across the Georgia calendar",
        alt: "Area chart showing that hummingbirds arrive in Georgia in mid-March, increase all summer, reach a plateau in August and September and drop off in early October",
        caption: "Sightings per 1,000 of all bird sightings in Georgia; weekly smoothing, five-year mean.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Native nectar, in the order Georgia opens it",
      paragraphs: [
        "Extension staff in north Georgia note that spring birds move up the map behind early bloomers such as azaleas, rhododendrons and columbine [3]. The state's plant list marks which garden favorites are native and which are imports [2]. Picking only natives, a year of flowers looks like this:",
      ],
      list: [
        "For spring: yellow jasmine, red buckeye and crossvine, all native and on the state list [2]. Buckeye's red spikes last about a month [4].",
        "For nesting time: Indian pink, beebalm and coral honeysuckle [2].",
        "For the August surge: trumpet creeper, jewelweed and cardinal flower [2]. Cardinal flower opens from the bottom of its spike upward through summer and into fall [5], which is what the bird in our photograph is doing business with.",
      ],
    },
    {
      heading: "The second season: Georgia's winter hummingbirds",
      paragraphs: [
        "Eleven hummingbird species have been recorded in Georgia, yet only the Ruby-throat nests there. Most of the others turn up in the cold months, and the Rufous is the one seen most often; biologists documented more than a hundred in a single winter [2]. Some arrive as early as August.",
        "That is why the Wildlife Resources Division asks residents to leave at least one feeder hanging all year and to report any hummingbird they see between October and the end of February [2]. It also answers the old worry directly: birds respond to shortening days, not to the food on your porch, so sugar water will not talk them out of leaving [2].",
      ],
    },
    {
      heading: "When to hang a feeder before hummingbirds arrive in Georgia",
      paragraphs: [
        "Working from the median, {putOut} is the day to have nectar out statewide, and {north.putOut} will do in the mountains. Paulding County's Extension office, northwest of Atlanta, says mid-March [6]; the earlier date costs you one extra refill and catches the scouts. Proportions and scrubbing are in the [hummingbird nectar and feeder guide](/migration/hummingbirds).",
        "Mountain households have one more duty. Extension agents warn that black bears treat nectar as readily as seed, and advise carrying feeders indoors at night [3].",
      ],
    },
    {
      heading: "How Georgia fits into the Southeast",
      paragraphs: [
        "Birds cross Georgia on a northeast slant. Alabama, closer to the central Gulf, runs {days @alabama.arrive arrive} days ahead; Tennessee waits a further {days arrive @tennessee.arrive}.",
      ],
      table: {
        caption: "The same measurement in adjoining states",
        rowHeader: "State",
        columns: [["Arrived", "arrive"], ["Mostly gone", "gone"]],
        noteHeader: "Next to Georgia",
        rows: [
          { label: "Alabama", scope: "@alabama", note: "The first of this group to fill" },
          { label: "South Carolina", scope: "@south-carolina", note: "A week later in, and the last to empty" },
          { label: "North Carolina", scope: "@north-carolina", note: "The wave needs until the end of March" },
          { label: "Tennessee", scope: "@tennessee", note: "Beyond the mountains it is April" },
          { label: "Florida", scope: "@florida", note: "Present all winter, so there is no date to give" },
        ],
      },
    },
  ],
  faqHeading: "Questions from Georgia yards",
  faq: [
    { question: "Why do I see hummingbirds in Savannah in January?", answer: "A small number of Ruby-throats winter on the Georgia coast [2], and western species such as the Rufous visit as well. Photograph the bird and tell the Wildlife Conservation Section, which collects these reports [2]." },
    { question: "When do hummingbirds leave Atlanta?", answer: "Traffic falls off after {leaving}, and by {gone} regular visits are over." },
    { question: "Do I have to dye the nectar red?", answer: "No. The state and the university both say plain sugar water is fine, because the red parts of the feeder do the advertising [2][6]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Georgia Department of Natural Resources, Wildlife Resources Division: Hummingbirds in Your Backyard", url: "https://georgiawildlife.com/hummingbirds-your-backyard", accessed: READ },
    { id: 3, label: "University of Georgia Extension, Fannin and Gilmer counties: welcoming hummingbirds back to north Georgia", url: "https://site.extension.uga.edu/fannin-gilmer/?p=313", accessed: READ },
    { id: 4, label: "NC State Extension Plant Toolbox: Aesculus pavia (red buckeye)", url: "https://plants.ces.ncsu.edu/plants/aesculus-pavia/", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Lobelia cardinalis (cardinal flower)", url: "https://plants.ces.ncsu.edu/plants/lobelia-cardinalis/", accessed: READ },
    { id: 6, label: "University of Georgia Extension, Paulding County: Ruby-throated Hummingbirds", url: "https://site.extension.uga.edu/paulding/?p=373", accessed: READ },
  ],
};
