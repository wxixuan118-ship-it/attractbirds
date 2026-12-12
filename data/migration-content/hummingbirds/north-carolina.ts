import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const northCarolina: MigrationContent = {
  state: "north-carolina",
  keyword: "hummingbirds arrive in North Carolina",
  title: "When Do Hummingbirds Arrive in North Carolina? NC Dates",
  description: "Hummingbirds arrive in North Carolina about {arrive} and reach the mountains by {mountains.arrive}. On the Outer Banks some stay all winter. Dates, plants and feeders.",
  h1: "When Do Hummingbirds Arrive in North Carolina?",
  image: photo("north-carolina-hummingbird", "Ruby-throated Hummingbird among cardinal flowers in Raleigh, four months after hummingbirds arrive in North Carolina", "Cardinal flower in a Raleigh garden, August 10."),
  intro: [
    "Hummingbirds arrive in North Carolina as March ends. {arrive} is the statewide date, the Blue Ridge and the Smokies are a few days later at {mountains.arrive}, and the beaches play by other rules, since a share of their birds never goes away. For the whole country, open the [list of hummingbird arrival dates](/migration/hummingbirds).",
    "Behind this page are {records} Ruby-throated Hummingbird reports, more than any other eastern state we cover [1]. Winter birds are subtracted before a date is read, as explained with our [bird migration date method](/migration).",
  ],
  facts: [
    { label: "NC as a whole", value: "{arrive}" },
    { label: "Mountains", value: "{mountains.arrive}" },
    { label: "Migrants gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Where the Gulf Stream keeps hummingbirds in January",
      paragraphs: [
        "East of 78°W, a line near Wilmington and Rocky Mount, the winter level of Ruby-throats is more than a third of the spring level. With that many residents no arrival day can be picked out, and we do not print one for the coast.",
        "This is a recent discovery. Until the mid-1990s nobody suspected that the birds were there, writes a North Carolina researcher who studies them; she puts their survival down to air warmed by the Gulf Stream, and finds them defending late-blooming shrubs far from any feeder [2]. The first wintering group was documented in Dare County. Another holds out inland at Lake Mattamuskeet, where water and thick vegetation supply insects [3].",
        "Are these the same birds you feed in July? Probably not all of them. Susan Campbell, the researcher behind much of this work, has said that summer birds still go south and that the winter ones come from farther north [3]. She has also found signs that a few on the Outer Banks may now be permanent [2]. The winter flock is fluid: birds wander during the season, some are replaced by others, and a few hold one garden and come back to it the next year [2].",
      ],
    },
    {
      heading: "Hummingbirds arrive in North Carolina's mountains and Piedmont",
      paragraphs: [
        "West of 82°W the picture is simple. The slate is clean in winter, early birds register from {mountains.first}, the typical day is {mountains.arrive}, and everything is over by {mountains.gone}.",
        "The Piedmont sits between the two. Raleigh naturalist Mike Dunn describes the species as a resident of his area from early April through September, with an occasional October straggler, and adds that local females may raise a second brood as late as the end of July or the first days of August [4].",
      ],
      table: {
        caption: "Ruby-throated Hummingbird in North Carolina, each season",
        rowHeader: "Season",
        columns: [["Arrival", "arrive"], ["Busiest", "peak"], ["Migrants gone", "gone"], ["Reports", "records"]],
        noteHeader: "How it compared",
        rows: [
          { label: "2021", scope: "2021", note: "First by a day" },
          { label: "2022", scope: "2022", note: "Near the middle on every measure" },
          { label: "2023", scope: "2023", note: "Busy as early as August 11, yet the last to finish" },
          { label: "2024", scope: "2024", note: "Four days off the pace of 2021" },
          { label: "2025", scope: "2025", note: "Same arrival as the year before" },
        ],
      },
    },
    {
      heading: "The long climb to late August",
      paragraphs: [
        "A four-day spread in five years makes spring here easy to plan. The season then builds for almost five months: from {share04} per 1,000 bird reports in April to {share06} in June, {share07} in July and {share08} in August.",
        "Notice that the line in the chart never touches the axis in January. That thin layer is the coast.",
      ],
      curve: {
        title: "A year of Ruby-throated Hummingbirds in North Carolina",
        alt: "Chart of North Carolina hummingbird reports: a low winter layer, a rise when hummingbirds arrive at the end of March, a late-August crest and a fall in early October",
        caption: "Reports per 1,000 of all bird reports in North Carolina, smoothed by week, five-year mean.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "A native succession for Carolina gardens",
      paragraphs: [
        "Extension Master Gardeners in Lee County, between Raleigh and Fayetteville, sort their recommendations by layer instead of by color [5]. It is a good way to think, because the birds need somewhere to perch and nest as well as drink.",
      ],
      list: [
        "Trees: red buckeye, hawthorn and yellow poplar, each giving both blossom and nest sites [5].",
        "Shrubs: wild azalea and rhododendron early, buttonbush in midsummer [5].",
        "Vines: coral honeysuckle and trumpet vine [5].",
        "Perennials: bee balm, jewelweed and cardinal flower [5]. The last is what the Raleigh bird in our picture came for.",
      ],
      after: [
        "NC State advises planting in fall so roots are established before the heat, and siting the bed in sun [6]. If you garden near the sound, evergreen cover matters too; it hides small birds from cold wind and from sharp-shinned hawks [2].",
      ],
    },
    {
      heading: "Who visits in December?",
      paragraphs: [
        "Not only Ruby-throats. The Carolina Bird Club says cool-season hummingbirds turn up across both Carolinas, uncommon but widespread, and that most of those examined proved to be Rufous. Away from the immediate coast very few were Ruby-throats. Ten species in all have been documented in North Carolina outside the breeding season [7].",
        "Identification is hard. Most are dull-plumaged females or youngsters that differ by the color or width of a few feathers [7]. A sharp photograph of the spread tail does more good than a page of notes.",
      ],
    },
    {
      heading: "Finding a nest in a North Carolina yard",
      paragraphs: [
        "It can be done, with patience. Dunn recalls a naturalist in Edenton who located nests almost every year. He watched which way the females flew from his feeders, walked that way as far as he had been able to follow, waited for the next one to pass overhead, and repeated the exercise until he reached the tree [4]. Look for a downward-sloping branch and a cup the size of a large walnut, then back away if she scolds.",
      ],
    },
    {
      heading: "Feeder timing from Manteo to Murphy",
      paragraphs: [
        "In Asheville and Boone, hang the first bottle by {mountains.putOut} and retire it after {mountains.takeDown}. In Charlotte and Raleigh, {putOut} is a safe start. On the barrier islands consider a feeder permanent, and look at it most carefully on icy mornings when insects are scarce [2].",
        "For the recipe see [how to mix hummingbird nectar](/tools/hummingbird-nectar-calculator), and for models that come apart easily the page on [hummingbird feeders](/feeders/hummingbird-feeder).",
      ],
    },
    {
      heading: "On either side of North Carolina",
      paragraphs: [
        "The state lies exactly where the Southeast hands over to the Mid-Atlantic.",
      ],
      table: {
        caption: "Dates next door",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Migrants gone", "gone"]],
        noteHeader: "Relation",
        rows: [
          { label: "Georgia", scope: "@georgia", note: "Thirteen days ahead" },
          { label: "South Carolina", scope: "@south-carolina", note: "Six days ahead, also with coastal winterers" },
          { label: "Tennessee", scope: "@tennessee", note: "The same week, across the mountains" },
          { label: "Virginia", scope: "@virginia", note: "Eight days behind" },
        ],
      },
    },
  ],
  faqHeading: "Asked by North Carolinians",
  faq: [
    { question: "Should I worry about a hummingbird on the Outer Banks at Christmas?", answer: "No. Small numbers winter there every year [2]. Keep the nectar from freezing and report the bird, because such records drive the research." },
    { question: "When do hummingbirds leave Charlotte?", answer: "Activity is nine tenths over by {leaving}, and the last migrants are through around {gone}." },
    { question: "Do feeders stop Ruby-throats from migrating?", answer: "The Carolina Bird Club calls that idea false. Shortening days trigger the move, and some leave as early as late July [7]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Salt Magazine: Wintering ruby-throated hummingbirds", url: "https://saltmagazinenc.com/?p=812", accessed: READ },
    { id: 3, label: "Coastal Review, North Carolina Coastal Federation: hummingbirds wintering on the coast", url: "https://coastalreview.org/?p=8173", accessed: READ },
    { id: 4, label: "Walter Magazine: Flying Jewels, The Hummingbirds of Summer, by Mike Dunn", url: "https://waltermagazine.com/home/flying-jewels-the-hummingbirds-of-summer/", accessed: READ },
    { id: 5, label: "N.C. Cooperative Extension, Lee County: Plants to Attract Hummingbirds (April 2021)", url: "https://lee.ces.ncsu.edu/2021/04/plants-to-attract-hummingbirds", accessed: READ },
    { id: 6, label: "NC State Extension Publications: Hummingbirds and Butterflies", url: "https://content.ces.ncsu.edu/hummingbirds-and-butterflies", accessed: READ },
    { id: 7, label: "Carolina Bird Club: Winter Hummingbirds", url: "https://carolinabirdclub.org/misc/hummingbirds/winterhummingbirds.html", accessed: READ },
  ],
};
