import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const wisconsin: MigrationContent = {
  state: "wisconsin",
  keyword: "hummingbirds arrive in Wisconsin",
  title: "When Do Hummingbirds Arrive in Wisconsin? North & South",
  description: "Hummingbirds arrive in Wisconsin around {arrive}, {north.arrive} in the Northwoods, where they are gone by {north.gone}. Year-by-year dates, feeders and native plants.",
  h1: "When Do Hummingbirds Arrive in Wisconsin?",
  image: photo("wisconsin-hummingbird", "Ruby-throated Hummingbird feeding at brilliant red cardinal flower, the native plant that blooms long after hummingbirds arrive in Wisconsin", "At cardinal flower in a Wisconsin garden."),
  intro: [
    "Hummingbirds arrive in Wisconsin with the first of May. Milwaukee, Madison and Janesville reach the typical date on {south.arrive}; Hayward, Eagle River and the Lake Superior shore on {north.arrive}. They are in no hurry to come and, in the north, in a great hurry to leave. Only a handful of states rank later on the [national hummingbird arrival list](/migration/hummingbirds).",
    "All told, {records} Ruby-throated Hummingbird observations from 2021 through 2025 went into these dates [1]. Readers curious about the arithmetic will find it under [how bird migration dates are calculated](/migration).",
  ],
  facts: [
    { label: "Southern Wisconsin", value: "{south.arrive}" },
    { label: "Northwoods", value: "{north.arrive}" },
    { label: "Northwoods vacant", value: "{north.gone}" },
    { label: "South vacant", value: "{south.gone}" },
  ],
  sections: [
    {
      heading: "The DNR timetable, checked against the records",
      paragraphs: [
        "Wisconsin's Department of Natural Resources has published its own rule of thumb. Southern counties begin to see Ruby-throats in the last week of April, northern counties in the first week of May, and real numbers hold off until the middle of the month [2]. The records agree on both counts. Forerunners show from {south.first} below 43.5°N and from {north.first} above 45.5°N.",
        "Mid-May is also what experts recommend to spectators. Mickey O'Connor, a Milwaukee County Zoo bird keeper and one of only a few licensed hummingbird banders in the state, told Wisconsin Public Radio that the middle or end of May is usually the peak for watching in spring [3].",
      ],
      table: {
        caption: "Wisconsin's south and north",
        rowHeader: "Band",
        columns: [["Forerunners", "first"], ["Arrival", "arrive"], ["Greatest numbers", "peak"], ["Vacant", "gone"]],
        noteHeader: "Season length",
        rows: [
          { label: "South of 43.5°N", scope: "south", note: "{days south.arrive south.gone} days from arrival to vacant" },
          { label: "North of 45.5°N", scope: "north", note: "{days north.arrive north.gone} days" },
        ],
      },
    },
    {
      heading: "Four months up north",
      paragraphs: [
        "The spring lag between Madison and the Northwoods is small, only {days south.arrive north.arrive} days. The fall lag is nearly three weeks. Around Lake Superior, numbers top out on about {north.peak}, before school starts, and nine tenths of the year's activity is over by {north.leaving}. In the south the top comes {days north.peak south.peak} days later.",
        "Cabin owners will recognize the pattern. The porch is loud with wings at the beginning of August, and by Labor Day weekend few are left. The DNR describes it in similar terms: many linger to mid-September in the north and to early October in the far south [2].",
      ],
      curve: {
        title: "Ruby-throated Hummingbird numbers in Wisconsin through the year",
        alt: "Season curve showing when hummingbirds arrive in Wisconsin, at the very end of April, with a first shoulder in late May, a high in late August and an abrupt drop in September",
        caption: "Observations per 1,000 bird observations in Wisconsin; smoothed over seven days; average of five years.",
        species: ["ruby-throated-hummingbird"],
      },
      after: [
        "As a proportion of everything Wisconsin birders note, the species goes from {share05} in 1,000 in May to {share08} in August, and to a mere {share10} in October.",
      ],
    },
    {
      heading: "Where do Wisconsin hummingbirds spend the winter?",
      paragraphs: [
        "Nobody can say precisely. O'Connor has explained that very little banding was done in the state, so the link between a Wisconsin yard and a particular Central American forest is missing. She and a colleague had marked thousands of birds over the years in the hope that banders in the South would catch some of them again [3].",
        "Handling so many has taught her about their hazards too. Some had dented or damaged bills, possibly from fights or from hitting windows, and others had legs tangled in spider silk or bits of plant. The great majority were in fine condition [3].",
      ],
    },
    {
      heading: "Did hummingbirds arrive in Wisconsin late in any recent year?",
      paragraphs: [
        "Yes, in 2023, and it was late all round: forerunners on {2023.first}, the typical mark on {2023.arrive}. The year 2025 was the opposite. Yet the closing date hardly noticed, staying between {gone.earliest} and {gone.latest} throughout.",
      ],
      table: {
        caption: "Wisconsin, one line per year",
        rowHeader: "Year",
        columns: [["Forerunners", "first"], ["Arrival", "arrive"], ["Greatest numbers", "peak"], ["Vacant", "gone"]],
        noteHeader: "Judgment",
        rows: [
          { label: "2021", scope: "2021", note: "Typical in all four columns" },
          { label: "2022", scope: "2022", note: "Forerunners nine days ahead of the pack" },
          { label: "2023", scope: "2023", note: "Late from start to summit" },
          { label: "2024", scope: "2024", note: "A shade early, and first to finish" },
          { label: "2025", scope: "2025", note: "Earliest on three counts, latest on the fourth" },
        ],
      },
    },
    {
      heading: "Holding a hummingbird",
      paragraphs: [
        "Banding one takes special training. A male weighs no more than a penny, and O'Connor compares the feeling in the hand to a big dragonfly [3]. She began with songbirds in 1997 and added hummingbirds years later [3].",
        "The public has an easier way to help. Enter the first and last bird of your year in eBird, with the date and the town. Dates from the sparsely covered counties between Wausau and the Michigan line are worth more than another from Madison: the northern band on this page rests on {north.records} observations, the southern one on {south.records}.",
      ],
    },
    {
      heading: "Wisconsin plants with the right shape",
      paragraphs: [
        "Tim Vargo of Milwaukee's Urban Ecology Center tells gardeners to look for tubular flowers and names wild bergamot and native bee balm first [4]. Extend the season on either side and the birds have a reason to stay all summer.",
      ],
      list: [
        "May: wild columbine, spring-blooming and native in Wisconsin [5].",
        "June to August: [wild bergamot](/plants/wild-bergamot) and bee balm [4].",
        "June to September: jewelweed, in wet shade [6].",
        "Late summer: [cardinal flower](/plants/cardinal-flower), the plant in our photograph, whose spike opens from the bottom up [7].",
      ],
    },
    {
      heading: "Running a feeder in Wisconsin",
      paragraphs: [
        "Southern households should be open for business by {south.putOut} and northern ones by {north.putOut}. Nectar ferments quickly when it stands in warm sun. O'Connor recommends cleaning every two to three days [3], and the DNR's outside limit is three to four [2].",
        "At a summer cottage, do not leave a full feeder behind when you drive home on Sunday. An empty hook does less harm than a week-old bottle. Mix only what a weekend needs with our [nectar calculator](/tools/hummingbird-nectar-calculator), and look at [easy-clean hummingbird feeders](/feeders/hummingbird-feeder) if scrubbing has become a chore.",
      ],
    },
    {
      heading: "Across the lake and over the river",
      paragraphs: [
        "Wisconsin's dates sit between those of Illinois and Minnesota, as its place on the map suggests.",
      ],
      table: {
        caption: "Upper Midwest arrivals",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Vacant", "gone"]],
        noteHeader: "Beside Wisconsin",
        rows: [
          { label: "Illinois", scope: "@illinois", note: "Seven days ahead, twelve days longer in fall" },
          { label: "Iowa", scope: "@iowa", note: "Four days ahead" },
          { label: "Michigan", scope: "@michigan", note: "One day ahead" },
          { label: "Minnesota", scope: "@minnesota", note: "Two days behind" },
        ],
      },
    },
  ],
  faqHeading: "Wisconsin: common hummingbird questions",
  faq: [
    { question: "Is April too early for a hummingbird feeder in Milwaukee?", answer: "Not its second half. Vargo says mid-April is the soonest a bird could be spotted there, though May is the regular month [4]." },
    { question: "When should I take the feeder down at a cabin near Minocqua?", answer: "Around {north.takeDown}. The north is vacant by {north.gone}, and two more weeks allow for latecomers from Canada." },
    { question: "Do any Rufous Hummingbirds come to Wisconsin?", answer: "A few each year. The DNR says there are typically several sightings, far fewer than of the Ruby-throat [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "TMJ4 Milwaukee: Ruby-throated hummingbirds coming to Wisconsin soon, quoting the Wisconsin Department of Natural Resources", url: "https://www.tmj4.com/news/local-news/ruby-throated-hummingbirds-coming-to-wisconsin-soon", accessed: READ },
    { id: 3, label: "Wisconsin Public Radio: Hummingbirds Return To Wisconsin, Some Now Wearing Bands", url: "https://wpr.org/hummingbirds-return-wisconsin-some-now-wearing-bands", accessed: READ },
    { id: 4, label: "Milwaukee Magazine: The Hummingbirds Are Coming, Here's How to See Them", url: "https://www.milwaukeemag.com/the-hummingbirds-are-coming-heres-how-to-see-them/", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Aquilegia canadensis", url: "https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Impatiens capensis", url: "https://plants.ces.ncsu.edu/plants/impatiens-capensis/", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Lobelia cardinalis", url: "https://plants.ces.ncsu.edu/plants/lobelia-cardinalis/", accessed: READ },
  ],
};
