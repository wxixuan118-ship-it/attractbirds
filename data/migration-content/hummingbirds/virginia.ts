import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const virginia: MigrationContent = {
  state: "virginia",
  keyword: "hummingbirds arrive in Virginia",
  title: "When Do Hummingbirds Arrive in Virginia? Coast to Blue Ridge",
  description: "Hummingbirds arrive in Virginia around {arrive}, with Tidewater and the southwest only two days apart. Five-year dates, early flowers, feeders and fall.",
  h1: "When Do Hummingbirds Arrive in Virginia?",
  image: photo("virginia-hummingbird", "Ruby-throated Hummingbird approaching a cardinal flower spike in August, long after hummingbirds arrive in Virginia", "Closing in on cardinal flower, August 22."),
  intro: [
    "Hummingbirds arrive in Virginia in the first ten days of April, and {arrive} is the median. The surprise is how evenly they spread. Norfolk and the Eastern Shore reach the mark on {tidewater.arrive}; Roanoke, Blacksburg and the far southwest, higher and colder, on {west.arrive}. Several states in our [guide to hummingbird arrival by state](/migration/hummingbirds) show a far wider internal gap.",
    "We worked from {records} Ruby-throated Hummingbird sightings logged by Virginians over five years [1]. What turns sightings into a day on the calendar is covered by the [explanation of our bird migration dates](/migration).",
  ],
  facts: [
    { label: "Tidewater", value: "{tidewater.arrive}" },
    { label: "Blue Ridge and southwest", value: "{west.arrive}" },
    { label: "Statewide median", value: "{arrive}" },
    { label: "Mostly departed", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Two routes meet in Virginia",
      paragraphs: [
        "A two-day gap between sea level and the highlands calls for an explanation, and geography offers one. Birds can come up the coastal plain from the Carolinas, or up the valleys from Tennessee, whose typical date is {@tennessee.arrive}. Southwest Virginia touches Tennessee. It is fed from the side as well as from below. We offer this as a reading of the numbers, not as a proven route.",
        "The two ends differ more in fall. Records from the coast thin out sooner, with nine tenths of the year done by {tidewater.leaving}, against {west.leaving} in the mountains. On the other hand Tidewater keeps a few birds through the cold months, at just under a tenth of its spring level. That is the most of any region to which we still assign a date.",
      ],
      table: {
        caption: "Virginia's two ends",
        rowHeader: "End of the state",
        columns: [["Arrival", "arrive"], ["Highest share", "peak"], ["Nine tenths done", "leaving"], ["Mostly departed", "gone"]],
        noteHeader: "Boundary used",
        rows: [
          { label: "Tidewater", scope: "tidewater", note: "Everything east of 77°W" },
          { label: "West", scope: "west", note: "Everything west of 79.5°W, from Roanoke to Cumberland Gap" },
        ],
      },
    },
    {
      heading: "Pinxter azalea, fire pink and the first meal",
      paragraphs: [
        "The Virginia Department of Forestry names the plants that meet the vanguard: pinxter azalea, a wild pink shrub that dusts a feeding bird's belly with pollen, and fire pink, a low woodland flower [2]. Red columbine belongs with them. Just over the Potomac, University of Maryland Extension observes that it opens in step with the birds in April, a month when little else is in flower [3].",
      ],
      list: [
        "April: pinxter azalea and fire pink for light shade [2], columbine beside a path [3].",
        "Summer: bee balm in sun [2], and wild bergamot, another on the Department of Wildlife Resources' list of favorites [4].",
        "Late summer: cardinal flower, happy in sun or shade provided the soil is moist [2].",
        "On a trellis: coral honeysuckle, which stays within bounds, unlike the invasive Japanese species. Trumpet vine is just as popular with the birds but needs a great deal of room [2].",
      ],
    },
    {
      heading: "When hummingbirds arrive in Virginia, how fast do they build?",
      paragraphs: [
        "Slowly. In April they make up {share04} of every 1,000 bird sightings in the state and in May {share05}. The real growth comes after the first nests succeed, with {share07} in July and {share08} in August.",
        "So much for the idea that spring is the best time to watch. If you can only take one week off for hummingbirds, take the last one in August. State biologists add a detail for patient watchers: up to half of what a Ruby-throat eats is insects, snapped up between visits to flowers [5].",
      ],
      curve: {
        title: "Ruby-throated Hummingbirds across the Virginia year",
        alt: "Curve of hummingbirds in Virginia: close to zero all winter, rising in the second week of April, cresting at the end of August, falling away by early October",
        caption: "Sightings for each 1,000 bird sightings in Virginia, running weekly mean, 2021–2025.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "One bird, a whole summer's work",
      paragraphs: [
        "Every hummingbird nest in Virginia is the work of a single parent. The female chooses the site, builds, incubates and feeds alone. Her mate defends flowers, and not politely: Virginia's biologists say the sexes are equally ready to chase off rivals, insects and much larger birds [2].",
        "That is useful to know when you plan a garden. A long single row of bee balm can be held by one male. The same number of plants in three clumps, with a shrub or the corner of a house between them, will feed three birds. It also helps to let some spiders be, because their silk holds the nest together [4].",
      ],
    },
    {
      heading: "Year-to-year swings",
      paragraphs: [
        "Six days cover all five springs. The two early years, 2023 and 2025, were separated by a more ordinary one, and the late year, 2022, still delivered its birds by {2022.arrive}. Departure is tighter than that: except for 2023 every season closed between {2021.gone} and {2022.gone}.",
      ],
      table: {
        caption: "Five seasons in Virginia",
        rowHeader: "Year",
        columns: [["Arrival", "arrive"], ["Highest share", "peak"], ["Mostly departed", "gone"], ["Sightings", "records"]],
        noteHeader: "At a glance",
        rows: [
          { label: "2021", scope: "2021", note: "On the median, with the latest peak" },
          { label: "2022", scope: "2022", note: "Slowest spring" },
          { label: "2023", scope: "2023", note: "Earliest peak, latest farewell" },
          { label: "2024", scope: "2024", note: "One day off the median" },
          { label: "2025", scope: "2025", note: "Fastest spring, largest count" },
        ],
      },
    },
    {
      heading: "Setting up a Virginia yard",
      paragraphs: [
        "Nectar should be out by {putOut}. The state wildlife agency's recipe is a quarter cup of table sugar to one cup of water, uncolored, changed before it turns cloudy [4]; scale it up with our [hummingbird nectar ratio tool](/tools/hummingbird-nectar-calculator). Leave the feeder until {takeDown}, or all winter if you live near the Chesapeake and enjoy surprises.",
        "Place matters as well. The agency lists the summer haunts of the species as deciduous woods, forest edges, meadows, streamsides, orchards and old fields [4], so a feeder near a tree line will be found sooner than one in the middle of a lawn. The birds weigh about as much as a penny [5], and a gust that rattles an exposed bottle is a real obstacle to them. Our [hummingbird feeder page](/feeders/hummingbird-feeder) goes into height and shade.",
      ],
    },
    {
      heading: "Virginia among its neighbors",
      paragraphs: [
        "Five states ring the commonwealth, and the arrival dates around it rise in order from south to north.",
      ],
      table: {
        caption: "Around Virginia's borders",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Mostly departed", "gone"]],
        noteHeader: "Days from Virginia",
        rows: [
          { label: "North Carolina", scope: "@north-carolina", note: "Eight earlier" },
          { label: "Tennessee", scope: "@tennessee", note: "Seven earlier" },
          { label: "Kentucky", scope: "@kentucky", note: "Three later" },
          { label: "West Virginia", scope: "@west-virginia", note: "Seven later" },
          { label: "Maryland", scope: "@maryland", note: "Eight later" },
        ],
      },
    },
  ],
  faqHeading: "Virginia questions, brief answers",
  faq: [
    { question: "When do hummingbirds reach Northern Virginia?", answer: "Allow a few days beyond the state median of {arrive}. Maryland, just across the river, has a typical date of {@maryland.arrive}." },
    { question: "Could a hummingbird in Virginia be anything but a Ruby-throat?", answer: "Occasionally. The Department of Forestry mentions the Rufous as a possible migrant [2], but more than 99 in 100 reports are Ruby-throats [1]." },
    { question: "What does a Virginia hummingbird nest look like?", answer: "Like a knot on a branch about two inches across. It is woven from plant fiber and spider web and lined with soft down [4]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Virginia Department of Forestry: Native Plants for Hummingbirds", url: "https://dof.virginia.gov/native-plants-for-hummingbirds", accessed: READ },
    { id: 3, label: "University of Maryland Extension, Maryland Grows: Hummingbirds Add Grace to the Garden (March 2021)", url: "https://marylandgrows.umd.edu/2021/03/26/hummingbirds-add-grace-to-the-garden/", accessed: READ },
    { id: 4, label: "Virginia Department of Wildlife Resources: Ruby-throated Hummingbirds", url: "https://dwr.virginia.gov/blog/ruby-throated-hummingbirds/", accessed: READ },
    { id: 5, label: "Virginia Department of Wildlife Resources: Plant Native Flowers for Hummingbirds and Other Pollinators and Birds", url: "https://dwr.virginia.gov/blog/plant-native-flowers-for-hummingbirds-and-other-pollinators-and-birds", accessed: READ },
  ],
};
