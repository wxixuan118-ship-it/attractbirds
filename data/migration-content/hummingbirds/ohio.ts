import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const ohio: MigrationContent = {
  state: "ohio",
  keyword: "hummingbirds arrive in Ohio",
  title: "When Do Hummingbirds Arrive in Ohio and When Do They Leave?",
  description: "Hummingbirds arrive in Ohio around {arrive}, about {days south.arrive north.arrive} days sooner near Cincinnati than Cleveland, and are nearly gone by {gone}. See all five years.",
  h1: "When Do Hummingbirds Arrive in Ohio?",
  image: photo("ohio-hummingbird", "Ruby-throated Hummingbird hovering at trumpet creeper flowers in Montgomery County after hummingbirds arrive in Ohio", "Trumpet creeper in June, Montgomery County."),
  intro: [
    "Hummingbirds arrive in Ohio around {arrive}. A few scouts turn up from {first}, the southern counties fill first, and the Lake Erie shore follows roughly {days south.arrive north.arrive} days later. By {gone} all but a handful have left again. That places Ohio mid-table on our list of [when hummingbirds arrive state by state](/migration/hummingbirds).",
    "Those dates come from {records} Ruby-throated Hummingbird reports that Ohio birders filed between 2021 and 2025 [1], turned into dates by [the method behind all our bird migration dates](/migration). Over those five springs the arrival date moved no further than {arrive.earliest} at one end and {arrive.latest} at the other.",
  ],
  facts: [
    { label: "Scouts", value: "{first}" },
    { label: "Arrival", value: "{arrive}" },
    { label: "Busiest week", value: "{peak}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Hummingbirds arrive in Ohio from the river to the lake",
      paragraphs: [
        "Split the state at its two ends and the spring wave becomes visible. In the counties below 39.5°N, which take in Cincinnati, Portsmouth and the Ohio River bluffs, the median date is {south.arrive}. Above 41°N, from Toledo past Cleveland to Ashtabula, it is {north.arrive}. A Columbus yard sits between the two, so the last week of April is the sensible bet there.",
        "Local naturalists describe the same calendar. Ohio writer Jim McCormac has Ruby-throats coming back in the third week of April and occupying the whole state by mid-May [2]. Holden Forests & Gardens, east of Cleveland, tells its visitors to look around the first of May, with males ahead of females because they come to claim territory before nesting begins [3].",
        "McCormac also puts the trip in perspective: a bird that has just made landfall on the Gulf Coast still has about 750 miles to fly before it reaches a garden in central Ohio [2].",
      ],
      table: {
        caption: "Ohio's two ends compared, medians for 2021–2025",
        rowHeader: "Part of Ohio",
        columns: [["Scouts", "first"], ["Arrival", "arrive"], ["Leaving", "leaving"], ["Nearly gone", "gone"]],
        noteHeader: "What it means",
        rows: [
          { label: "River counties", scope: "south", note: "Hang nectar in the first days of April" },
          { label: "Lake Erie counties", scope: "north", note: "Mid-April is soon enough, but the season also closes sooner" },
        ],
      },
    },
    {
      heading: "Five springs, one late one",
      paragraphs: [
        "Ohio is a steady state. Four of the five arrival dates fall inside a window of a few days, and the exception, 2023, ran to {2023.arrive}. The scouts that year were on schedule, with the first sustained reports on {2023.first}; it was the main body of birds that took longer to follow.",
        "Autumn is steadier still. Whatever spring did, the date by which nine tenths of the season's activity was over stayed between {leaving.earliest} and {leaving.latest}.",
      ],
      table: {
        caption: "Ruby-throated Hummingbird in Ohio, year by year",
        rowHeader: "Year",
        columns: [["Reports", "records"], ["Scouts", "first"], ["Arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Reading",
        rows: [
          { label: "2021", scope: "2021", note: "One day behind the median" },
          { label: "2022", scope: "2022", note: "Latest scouts, yet an early main wave" },
          { label: "2023", scope: "2023", note: "The slow spring" },
          { label: "2024", scope: "2024", note: "Longest autumn tail of the five" },
          { label: "2025", scope: "2025", note: "Earliest arrival and the most reports" },
        ],
      },
    },
    {
      heading: "Why August beats May at Ohio feeders",
      paragraphs: [
        "Many people take the quiet of June as a sign their birds have moved on. The curve says otherwise. The line gains only slowly through June, while females sit on eggs, then climbs to its highest point around {peak}. In August the species makes up about {share08} of every 1,000 bird reports in Ohio, against {share05} in May.",
        "Breeding explains the shape. At Holden's latitude the eggs hatch in the second half of June and the young are flying by mid-July [3], so late summer feeders serve parents, offspring and birds passing down from farther north all at once.",
        "Holden's bulletin has another figure that helps explain the appetite. Before the flight south a Ruby-throat must add half its body weight as fat, and to manage the long nights it can drop into torpor for eight to fourteen hours, its resting pulse falling from 250 beats a minute to 50 [3].",
      ],
      curve: {
        title: "Ruby-throated Hummingbird through the Ohio year",
        alt: "Line chart of when hummingbirds arrive in Ohio: no reports until mid-April, a rise through May, a peak around {peak} and a steep fall to nothing in early October",
        caption: "Ruby-throated Hummingbird reports per 1,000 bird reports in Ohio, 7-day average, 2021–2025.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "What is in flower when they land",
      paragraphs: [
        "Late April is thin on nectar in Ohio, which is why Metroparks Toledo suggests having sugar water ready that month, before insects and blossoms are plentiful, and again in September and October as the birds go [4]. The same article gives a native planting sequence for the northwest of the state, and it maps neatly onto the dates above:",
      ],
      list: [
        "Spring, for the arrivals: wild columbine and smooth penstemon [4].",
        "Summer, for the nesting females: bergamot, buttonbush and butterfly milkweed [4].",
        "Late summer, for the {peak} crowd: cardinal flower, blue lobelia and jewelweed [4].",
      ],
      after: [
        "Ohio State University Extension's small-garden plan for hummingbirds also relies on red columbine, foxglove beardtongue and wild bergamot, with trumpet honeysuckle trained on a fence behind them [5]. For something only a hummingbird can work, McCormac recommends royal catchfly, a scarlet prairie plant that probably has no other suitable pollinator [2].",
        "Two natives help with water instead of nectar. The clasping leaves of cup plant hold rain, and the waxy leaves of sassafras carry heavy dew; Toledo's naturalists have seen hummingbirds drink from both [4].",
      ],
    },
    {
      heading: "Feeder dates for an Ohio yard",
      paragraphs: [
        "Counting back from the statewide median gives {putOut} for hanging the first feeder and {takeDown} for bringing the last one in; the [hummingbird nectar recipe and feeder timing](/migration/hummingbirds) are explained once for all states. A household on the river can start five days sooner.",
        "Fill only one small bottle in April, so that the nectar is used up before it spoils, then scale up for August, when the traffic roughly triples. [Cardinal flower](/plants/cardinal-flower) and [wild bergamot](/plants/wild-bergamot) beside the feeder will take some of the load.",
      ],
    },
    {
      heading: "Ohio against its neighbors",
      paragraphs: [
        "Latitude does most of the work. Kentucky sees its birds {days @kentucky.arrive arrive} days before Ohio does, while Michigan waits {days arrive @michigan.arrive} days longer. Indiana and Pennsylvania, on either side, are within a couple of days.",
      ],
      table: {
        caption: "Typical dates in the states around Ohio",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Compared with Ohio",
        rows: [
          { label: "Kentucky", scope: "@kentucky", note: "The source of Ohio's first arrivals, across the river" },
          { label: "West Virginia", scope: "@west-virginia", note: "Ahead in spring, level in autumn" },
          { label: "Indiana", scope: "@indiana", note: "Practically the same spring, a longer autumn" },
          { label: "Pennsylvania", scope: "@pennsylvania", note: "Two days ahead, and done sooner" },
          { label: "Michigan", scope: "@michigan", note: "The next stop north" },
        ],
      },
    },
  ],
  faqHeading: "Ohio hummingbird questions",
  faq: [
    { question: "When should I put my hummingbird feeder out in Ohio?", answer: "{putOut} covers the state as a whole. Near Cincinnati aim for {south.putOut}; along Lake Erie {north.putOut} is early enough." },
    { question: "How many kinds of hummingbird live in Ohio?", answer: "One. The Ruby-throated Hummingbird is the only species that breeds in the state [5], and it accounts for more than 98 of every 100 hummingbird reports in the 2021–2025 data [1]. Anything else is a stray worth photographing." },
    { question: "Do Ohio hummingbirds leave before the first frost?", answer: "Mostly. Nine tenths of the season's activity is finished by {leaving} and the last regular sightings end around {gone}. A later bird is always possible, so an extra fortnight of clean nectar is cheap insurance." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Jim McCormac, Ohio Birds and Biodiversity: Nature: To fuel hummingbirds, think native plants (2021)", url: "https://jimmccormac.blogspot.com/2021/05/nature-to-fuel-hummingbirds-think.html", accessed: READ },
    { id: 3, label: "Holden Forests & Gardens: Landscape Bulletin #9, Hummingbirds", url: "https://holdenfg.org/wp-content/uploads/2021/04/Hummingbirds2.pdf", accessed: READ },
    { id: 4, label: "Metroparks Toledo: Humming Along (2020)", url: "https://metroparkstoledo.com/discover/blog/posts/humming-along/", accessed: READ },
    { id: 5, label: "Ohio State University, Plant by Numbers: Hummers and Singers (for the Birds!)", url: "https://u.osu.edu/plantbynumbers/files/2024/04/2023-Hummers-and-Singers-FINAL-67e631c2dd4151ed.pdf", accessed: READ },
  ],
};
