import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const kentucky: MigrationContent = {
  state: "kentucky",
  keyword: "hummingbirds arrive in Kentucky",
  title: "When Do Hummingbirds Arrive in Kentucky? West to East",
  description: "Hummingbirds arrive in Kentucky about {arrive}: {west.arrive} in the west, {east.arrive} from Lexington eastward. Yearly dates, August crowds and when to stop feeding.",
  h1: "When Do Hummingbirds Arrive in Kentucky?",
  image: photo("kentucky-hummingbird", "Ruby-throated Hummingbird drinking from red trumpet honeysuckle in August, four months after hummingbirds arrive in Kentucky", "Trumpet honeysuckle, August 8."),
  intro: [
    "Hummingbirds arrive in Kentucky in the second week of April. Paducah and Owensboro reach the typical date on {west.arrive}, Lexington, Covington and the mountains on {east.arrive}, and {arrive} serves for the commonwealth. The birds have come up from Tennessee, which is ten days ahead in our [table of state hummingbird dates](/migration/hummingbirds).",
    "These dates rest on {records} Ruby-throated Hummingbird reports by Kentucky birders between 2021 and 2025 [1], handled like every other set on the [bird migration dates](/migration) page. Never in that time did arrival stray outside {arrive.earliest} to {arrive.latest}.",
  ],
  facts: [
    { label: "Western Kentucky", value: "{west.arrive}" },
    { label: "Bluegrass and east", value: "{east.arrive}" },
    { label: "Top of the season", value: "{peak}" },
    { label: "Done by", value: "{gone}" },
  ],
  sections: [
    {
      heading: "From the Purchase to the Cumberland Plateau",
      paragraphs: [
        "Western Kentucky lies beside the Mississippi and the lower Ohio, and it fills first, with lead birds on {west.first}. Five days separate it from the country east of 85°W. After that the two halves run together, and by October they empty within {days west.gone east.gone} days of each other.",
        "Outdoors columnist Art Lander, a former writer for Kentucky Afield, says the species is found statewide from late spring through summer and is most plentiful in three regions, the Purchase, the Bluegrass and the Cumberland Plateau [2]. He cites the Kentucky Breeding Bird Atlas on where to look: mature forest, wooded borders, riverside trees, orchards, farm yards and suburban parks [2].",
      ],
      table: {
        caption: "Western and eastern Kentucky",
        rowHeader: "Part",
        columns: [["Lead birds", "first"], ["Arrival", "arrive"], ["Top of the season", "peak"], ["Done by", "gone"]],
        noteHeader: "Sample",
        rows: [
          { label: "West of 87°W", scope: "west", note: "{west.records} reports" },
          { label: "East of 85°W", scope: "east", note: "{east.records} reports" },
        ],
      },
    },
    {
      heading: "Why local sources disagree about when hummingbirds arrive in Kentucky",
      paragraphs: [
        "Ask around and you will hear anything from mid-March to late April. The naturalist site Backyard Ecology gives mid-March to early April [3]. Lander has males arriving as early as late April [2]. Both can be defended. The first describes the earliest individual anyone might see; the second is closer to what a shaded yard in the hills experiences.",
        "Our figure answers a narrower question: on which day do reports start to climb and keep climbing? Lead birds reach that stage around {first}, the population at large one week later. If you hear of a Kentucky hummingbird in March, it is real news but it is not yet a season.",
      ],
      table: {
        caption: "Kentucky's five most recent complete seasons",
        rowHeader: "Year",
        columns: [["Lead birds", "first"], ["Arrival", "arrive"], ["Top of the season", "peak"], ["Done by", "gone"]],
        noteHeader: "Distinguishing mark",
        rows: [
          { label: "2021", scope: "2021", note: "Last arrival, though by one day only" },
          { label: "2022", scope: "2022", note: "Lead birds late, followers prompt" },
          { label: "2023", scope: "2023", note: "Earliest arrival and latest end" },
          { label: "2024", scope: "2024", note: "Top of the season pushed to mid-September" },
          { label: "2025", scope: "2025", note: "Lead birds on April Fools' Day" },
        ],
      },
    },
    {
      heading: "J-shaped dives and a second family",
      paragraphs: [
        "Soon after landing the males begin to display. One swings down and up again in a long arc, as if writing the letter J in the air over and over, with a sharp chirp at the turn [3]. The female who accepts him does the rest by herself. Egg laying usually starts in late May or June, the young can fly at about 22 days, and a pair may raise a second brood [2].",
        "Their appetite shifts with the season. Nestlings need protein, so the mother brings them ants and other small insects, and their weight doubles every few days in the first two weeks [3]. That is the time of year when sugar water is ignored.",
        "It is also the prelude to the crowd. Kentucky's share of Ruby-throats climbs from {share05} in 1,000 bird reports in May to {share07} in July and {share08} in August, with September close behind at {share09}.",
      ],
      curve: {
        title: "The Kentucky season of the Ruby-throated Hummingbird",
        alt: "Line chart of hummingbirds in Kentucky: first reports in early April, steady growth from May, a high in late August and early September, none after mid-October",
        caption: "Reports per 1,000 reports of any bird in Kentucky, weekly average, five years combined.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "What to look for at the window",
      paragraphs: [
        "Adults of both sexes are metallic green above and grayish white below. The male's throat is the confusing part. Its red is a trick of the light, brilliant from one angle and dull black from most others [2], so a dark-throated bird in a Kentucky spring is usually an ordinary male seen from the wrong side. Females have a white throat and white corners to the tail.",
        "Listen too. The song is a thin, mouse-like squeaking, and the wings give the low hum that earned the family its name [2].",
      ],
    },
    {
      heading: "Kentucky natives worth a trellis or a bed",
      paragraphs: [
        "A hummingbird takes nectar at almost any blossom it can reach, but tubular flowers in red and orange are what it looks for [3]. The following grow wild in the state or close to it.",
      ],
      list: [
        "Wild columbine, a spring bloomer recorded as native in Kentucky, for a rocky slope [4].",
        "Red buckeye, also native to the state, a small tree that flowers for about a month in spring [5].",
        "Trumpet honeysuckle, flowering from the middle of spring, pollinated by hummingbirds and shown in our August photograph still at work [6].",
        "Bee balm for summer, native in Kentucky as well [7].",
      ],
      after: [
        "Plant several small groups instead of one. It spreads the birds out, for the same reason that several modest feeders beat one large one: a single bully cannot guard them all [3]. There is more on this in our plan for [attracting Ruby-throated Hummingbirds](/how-to-attract/ruby-throated-hummingbird).",
      ],
    },
    {
      heading: "A feeder calendar for Kentucky",
      paragraphs: [
        "Owensboro and points west: {west.putOut} to {west.takeDown}. Lexington, Louisville and points east: {putOut} to {takeDown}. Do not be tempted to close early. August and September are when a Kentucky feeder does most of its business, and travelers from farther north are still coming through as your own birds go.",
        "Boiled or stirred, the mix is the same everywhere; our [hummingbird sugar ratio calculator](/tools/hummingbird-nectar-calculator) converts it to any volume. If you are buying new, start with the [comparison of hummingbird feeders](/feeders/hummingbird-feeder).",
      ],
    },
    {
      heading: "Kentucky in the middle of the map",
      paragraphs: [
        "Seven states touch Kentucky. Crossing it from south to north takes the birds well over a week.",
      ],
      table: {
        caption: "Some of Kentucky's neighbors",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Done by", "gone"]],
        noteHeader: "Order",
        rows: [
          { label: "Tennessee", scope: "@tennessee", note: "Ten days ahead" },
          { label: "Virginia", scope: "@virginia", note: "Three days ahead" },
          { label: "Missouri", scope: "@missouri", note: "Three days behind" },
          { label: "West Virginia", scope: "@west-virginia", note: "Four days behind" },
          { label: "Indiana", scope: "@indiana", note: "Twelve days behind" },
          { label: "Ohio", scope: "@ohio", note: "Thirteen days behind" },
        ],
      },
    },
  ],
  faqHeading: "Kentucky hummingbird questions",
  faq: [
    { question: "Should hummingbird feeders be up by Derby Day in Kentucky?", answer: "Long before. By the first Saturday in May the birds have been in the state for about three weeks. {putOut} is the date to aim for." },
    { question: "When do the last hummingbirds leave Louisville?", answer: "Regular reports end around {gone}. Keep one clean feeder going to {takeDown} for the stragglers." },
    { question: "Does Kentucky have more than one hummingbird?", answer: "In practice, one. About 99 percent of reports are of the Ruby-throated Hummingbird [1], the only kind that nests in the eastern states [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Northern Kentucky Tribune, Art Lander's Outdoors: Hummingbirds, with their gravity-defying flight, emerge as weather warms", url: "https://nkytribune.com/?p=458856", accessed: READ },
    { id: 3, label: "Backyard Ecology: Ruby-throated Hummingbirds, a favorite summer visitor and important pollinator (April 2020)", url: "https://www.backyardecology.net/?p=778", accessed: READ },
    { id: 4, label: "NC State Extension Plant Toolbox: Aquilegia canadensis", url: "https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Aesculus pavia", url: "https://plants.ces.ncsu.edu/plants/aesculus-pavia/", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Lonicera sempervirens", url: "https://plants.ces.ncsu.edu/plants/lonicera-sempervirens/", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Monarda didyma", url: "https://plants.ces.ncsu.edu/plants/monarda-didyma/", accessed: READ },
  ],
};
