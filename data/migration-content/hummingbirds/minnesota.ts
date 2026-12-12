import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const minnesota: MigrationContent = {
  state: "minnesota",
  keyword: "hummingbirds arrive in Minnesota",
  title: "When Do Hummingbirds Arrive in Minnesota? May, by Region",
  description: "Hummingbirds arrive in Minnesota around {arrive}, {north.arrive} near Duluth, and are gone by {gone}. Why the window barely moves, feeder dates and native flowers.",
  h1: "When Do Hummingbirds Arrive in Minnesota?",
  image: photo("minnesota-hummingbird", "Ruby-throated Hummingbird feeding at orange jewelweed on September 19, long after hummingbirds arrive in Minnesota and close to departure", "One of the last of the year, at jewelweed on September 19."),
  intro: [
    "Hummingbirds arrive in Minnesota in the first week of May, and almost never at any other time. From the Iowa line to the Twin Cities the typical day is {south.arrive}, around Duluth and the Boundary Waters {north.arrive}, and the whole state averages {arrive}. Only the Dakotas and Wyoming are later in our [ranking of hummingbird arrival by state](/migration/hummingbirds).",
    "That conclusion rests on {records} Ruby-throated Hummingbird sightings from five consecutive years [1], processed as our [page on bird migration dates](/migration) describes.",
  ],
  facts: [
    { label: "Twin Cities and south", value: "{south.arrive}" },
    { label: "Duluth and north", value: "{north.arrive}" },
    { label: "North deserted", value: "{north.gone}" },
    { label: "State deserted", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Hummingbirds arrive in Minnesota on a four-day window",
      paragraphs: [
        "Spring weather in Minnesota is famously erratic. The hummingbirds do not seem to care much. Their typical date was never earlier than {arrive.earliest} nor later than {arrive.latest}. The Department of Natural Resources puts it bluntly in its magazine: these birds like warm weather, so do not expect any until the first week of May, when the first migrants usually reach the south of the state [2].",
        "Farther up, patience is needed for a few days more. North of 46.7°N, a line through Duluth and Moorhead, forerunners show on {north.first}, which happens to be the day southern Minnesota is already declaring the season open.",
      ],
      table: {
        caption: "Southern and northern Minnesota",
        rowHeader: "Half",
        columns: [["Forerunners", "first"], ["Arrival", "arrive"], ["Most birds", "peak"], ["Deserted", "gone"]],
        noteHeader: "Sightings used",
        rows: [
          { label: "South of 45.2°N", scope: "south", note: "{south.records}" },
          { label: "North of 46.7°N", scope: "north", note: "{north.records}" },
        ],
      },
    },
    {
      heading: "Sap first, nectar later",
      paragraphs: [
        "Birds that come before the flowers need another sugar supply, and the northern forest has one. The state's Conservation Volunteer magazine explains that arrivals are often timed to the opening of spring flowers but regularly run ahead of them, and that hummingbirds then sip sap from holes sapsuckers have drilled in tree trunks [3].",
        "So if a yellow-bellied sapsucker is working on your birch, leave both alone. The neat rows of wells are feeding more than one species.",
      ],
    },
    {
      heading: "A summer of five months at most",
      paragraphs: [
        "We like to call Ruby-throats Minnesota birds, the magazine remarks, yet they are here for only four or five months of the year [3]. The dates say less than five: {days arrive gone} days from typical arrival to the last regular sighting, and in the north {days north.arrive north.gone}.",
        "It is enough for one family, sometimes two. The female needs about a week to build the nest, two weeks for the eggs and three more until the young leave [3]. Then the numbers tell. Ruby-throats are {share05} of every 1,000 bird sightings in May, {share07} in July and {share08} in August.",
      ],
      curve: {
        title: "How the Minnesota hummingbird year unfolds",
        alt: "Curve of hummingbirds in Minnesota: a near-vertical start in the first days of May, a dip in June, a late-August high and no sightings after September",
        caption: "Sightings per 1,000 bird sightings in Minnesota, mean of five years, weekly smoothing.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Who leaves first?",
      paragraphs: [
        "Adult males go first, some from the middle of August [2], adult females after them, and the young of the year last of all, each alone and mostly by day [3]. No parent shows them the route. In the weeks before, a bird may add fifteen percent to its weight in one afternoon and double it overall [3].",
        "Our dates catch the end of that procession. Nine tenths of the year's sightings are in by {leaving}, a date that moved by a single day in five years. Northern Minnesota is deserted by {north.gone}. The DNR adds that stragglers turn up well into October in most years [2], and those are the ones a late feeder is for.",
      ],
      table: {
        caption: "Five years in Minnesota",
        rowHeader: "Year",
        columns: [["Forerunners", "first"], ["Arrival", "arrive"], ["Most birds", "peak"], ["Deserted", "gone"]],
        noteHeader: "Aside",
        rows: [
          { label: "2021", scope: "2021", note: "First by a day" },
          { label: "2022", scope: "2022", note: "Slowest, and still within the first week" },
          { label: "2023", scope: "2023", note: "Two days behind the median" },
          { label: "2024", scope: "2024", note: "Median arrival, quick ending" },
          { label: "2025", scope: "2025", note: "{2025.records} sightings, the most yet" },
        ],
      },
    },
    {
      heading: "What might eat a Minnesota hummingbird",
      paragraphs: [
        "The list is longer than you would think. The state's naturalists name sharp-shinned hawks and kestrels, but also orioles, kingbirds, pet cats, frogs and even dragonflies [3]. A cat on the deck is the one you can do something about. Hang the feeder well clear of railings and low branches from which it could jump.",
      ],
    },
    {
      heading: "Natives the Minnesota DNR recommends",
      paragraphs: [
        "The department favors flowers native to the state, though it accepts garden varieties that do not spread [2]. Its short list for children is as good as any for adults: wild columbine, wild honeysuckle, bee balm, cardinal flower and jewelweed [3]. Here is when the key ones pay off.",
      ],
      list: [
        "Columbine opens in spring and is the flower most likely to meet them [4].",
        "Wild bergamot, named with cardinal flower as a favorite [2], fills midsummer.",
        "Jewelweed blooms from June into September [5]. The bird in our photograph, on September 19, was feeding two days after the northern half of the state is normally deserted.",
      ],
      after: [
        "Trees belong in the plan. Hummingbirds feed in the open but roost and nest in denser cover, and the DNR says a yard serves as habitat as long as trees are present [2].",
      ],
    },
    {
      heading: "Feeder dates from Rochester to Ely",
      paragraphs: [
        "The magazine suggests hanging a feeder in the middle of April, in shade and out of the wind [3]. That is in step with our {south.putOut} for the south, and a week ahead of {north.putOut} for the north. Close the season on {takeDown}, or whenever the nectar has gone untouched for two weeks.",
        "For amounts use the [sugar-to-water calculator for nectar](/tools/hummingbird-nectar-calculator). For cleaning and placement read our [notes on hummingbird feeders](/feeders/hummingbird-feeder), and on frosty nights bring the bottle indoors at dusk.",
      ],
    },
    {
      heading: "Minnesota and the northern tier",
      paragraphs: [
        "Near the top of the map the dates bunch together. Eleven days cover everything from Iowa to the Canadian border.",
      ],
      table: {
        caption: "Arrival in the states beside Minnesota",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Deserted", "gone"]],
        noteHeader: "In comparison",
        rows: [
          { label: "Iowa", scope: "@iowa", note: "Six days sooner" },
          { label: "Wisconsin", scope: "@wisconsin", note: "Two days sooner" },
          { label: "South Dakota", scope: "@south-dakota", note: "Three days later, from a much smaller sample" },
          { label: "North Dakota", scope: "@north-dakota", note: "Five days later, the last in the country" },
        ],
      },
    },
  ],
  faqHeading: "Minnesota hummingbirds in brief",
  faq: [
    { question: "Should Minnesotans wait until Mother's Day to hang a feeder?", answer: "No, that is usually a week late. Southern Minnesota has its birds by {south.arrive}, so have nectar ready by {south.putOut}." },
    { question: "When do hummingbirds leave the North Shore?", answer: "Their numbers top out near {north.peak} and regular sightings cease about {north.gone}." },
    { question: "Will the same hummingbird come back to my Minnesota yard?", answer: "It may. The DNR's magazine says a bird that has adopted a summer home can return to the exact spot year after year, and that five years or more is a possible lifespan [3]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Minnesota Conservation Volunteer, Minnesota DNR: Minnesota Profile, Ruby-throated Hummingbird (May–June 2020)", url: "https://dnr.state.mn.us/mcvmagazine/issues/2020/may-jun/hummingbird.html", accessed: READ },
    { id: 3, label: "Minnesota Conservation Volunteer, Minnesota DNR: Jewels of the Sky (May–June 2022)", url: "https://dnr.state.mn.us/mcvmagazine/issues/2022/may-jun/hummingbird.html", accessed: READ },
    { id: 4, label: "NC State Extension Plant Toolbox: Aquilegia canadensis", url: "https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/", accessed: READ },
    { id: 5, label: "NC State Extension Plant Toolbox: Impatiens capensis", url: "https://plants.ces.ncsu.edu/plants/impatiens-capensis/", accessed: READ },
  ],
};
