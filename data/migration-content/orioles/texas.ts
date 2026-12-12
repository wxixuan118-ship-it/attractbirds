import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const texas: MigrationContent = {
  state: "texas",
  keyword: "orioles arrive in Texas",
  title: "When Do Orioles Arrive in Texas? Dates for Seven Species",
  description: "Orchard Orioles arrive in Texas around {arrive} and Baltimores around {baltimore-oriole.arrive}. Two species never leave, and September beats spring for Baltimores.",
  h1: "When Do Orioles Arrive in Texas?",
  image: photo("texas-oriole", "Male Orchard Oriole in a shrub on the coast in early April, the weeks when orioles arrive in Texas", "A male Orchard Oriole at Lafitte's Cove, Texas, April 7."),
  intro: [
    "Texas has seven regular orioles, so there are several answers. The most reported, the Orchard Oriole, is in by {arrive}. Baltimore Orioles come {days arrive baltimore-oriole.arrive} days later, on {baltimore-oriole.arrive}. And when those orioles arrive in Texas, Altamira and Audubon's Orioles are already there, because they live in the south of the state all year. Where each state's first date falls is shown on the [oriole migration map](/migration/orioles).",
    "The figures draw on {records} Orchard and {baltimore-oriole.records} Baltimore Oriole reports from 2021 through 2025 [1]. How reports become a date is explained under [spring arrivals and departures for migrating birds](/migration).",
  ],
  facts: [
    { label: "Orchard Oriole", value: "{arrive}" },
    { label: "Baltimore Oriole", value: "{baltimore-oriole.arrive}" },
    { label: "Dallas and north", value: "{north.arrive}" },
    { label: "Baltimore fall peak", value: "{baltimore-oriole.peak}" },
  ],
  sections: [
    {
      heading: "Texas orioles sorted by season",
      paragraphs: [
        "Texas Parks and Wildlife magazine counts seven orioles that belong to the state, missing only Florida's introduced Spot-breasted among the regular North American species [2]. This is what a year looks like for the ones that migrate.",
      ],
      table: {
        caption: "Migratory orioles in Texas, median dates",
        rowHeader: "Species",
        columns: [["Back by", "arrive"], ["Most reported", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "Where",
        rows: [
          { label: "Scott's", scope: "scotts-oriole", note: "Big Bend, the Trans-Pecos and the Edwards Plateau" },
          { label: "Orchard", scope: "", note: "Most of the state, thickest toward Louisiana" },
          { label: "Bullock's", scope: "bullocks-oriole", note: "West and south, in mesquite and cottonwood" },
          { label: "Baltimore", scope: "baltimore-oriole", note: "Passing through, mainly east of the 100th meridian" },
        ],
      },
      after: [
        "Hooded Orioles are the awkward case. Most return to South Texas in mid-March [3], but enough are reported in winter that our method treats them as present all year and gives no date. Altamira Orioles never leave at all. They are found in the United States only in semiarid South Texas, chiefly the Lower Rio Grande Valley [4].",
      ],
    },
    {
      heading: "When Orchard Orioles arrive in Texas, coast first and Dallas later",
      paragraphs: [
        "Orchard and Baltimore Orioles cross the Gulf of Mexico in spring, and a sudden cold front can drop Baltimores into coastal woodlots all at once [2]. The coast therefore hears the news first. South of 30°N, from San Antonio and Houston to the water, Orchard Orioles are settled by {south.arrive}. North of 32°N, in Dallas, Fort Worth and Tyler, the date is {north.arrive}, {days south.arrive north.arrive} days behind.",
        "Late summer shows hardly any gap. Northern counties are nearly empty by {north.gone} and southern ones by {south.gone}, since birds from farther up the continent are still filtering through.",
      ],
    },
    {
      heading: "Two humps for the Baltimore Oriole",
      paragraphs: [
        "Follow the Baltimore Oriole through the year and you get a camel's back. In April it makes up {baltimore-oriole.share04} of every 1,000 Texas bird reports. By June that falls to {baltimore-oriole.share06} and in July to {baltimore-oriole.share07}. Then in September it jumps to {baltimore-oriole.share09}, higher than in any spring month.",
        "The hollow in the middle is real. Few pairs stay to nest, and those that do are limited to north Texas below the Red River and the northeast corner of the Panhandle [5]. Everyone else is bound for the Midwest, the Northeast or Canada in spring, and for the tropics in fall. The state atlas puts the bulk of southbound birds between late August and early October [5].",
        "For a yard in Houston or Corpus Christi this matters more than any spring date. Fresh fruit and nectar in the first half of September meet the largest wave of Baltimore Orioles the year has to offer.",
      ],
      curve: {
        title: "Orchard and Baltimore Orioles through the Texas year",
        alt: "Two-line chart of when orioles arrive in Texas: both species jump in April, then Orchard peaks again in August and Baltimore climbs to its yearly high in September",
        caption: "Reports per 1,000 bird reports in Texas, seven-day average, five years combined.",
        species: ["orchard-oriole", "baltimore-oriole"],
      },
      after: [
        "The [Orchard Oriole](/birds/orchard-oriole) has a double peak of its own, just earlier: {share04} per 1,000 in April and {share08} in August, with a dip while pairs are nesting.",
      ],
    },
    {
      heading: "Five Texas springs side by side",
      paragraphs: [
        "Arrival hardly budges. The earliest and latest of the five Orchard Oriole dates, {arrive.earliest} and {arrive.latest}, are less than a week apart.",
      ],
      table: {
        caption: "Orchard Oriole in Texas, 2021 to 2025",
        rowHeader: "Year",
        columns: [["Vanguard", "first"], ["Back by", "arrive"], ["Nearly gone", "gone"], ["Sightings", "records"]],
        noteHeader: "Note",
        rows: [
          { label: "2021", scope: "2021", note: "Gone a few days sooner than usual" },
          { label: "2022", scope: "2022", note: "The slowest to fill in" },
          { label: "2023", scope: "2023", note: "Joint earliest, and the most sightings" },
          { label: "2024", scope: "2024", note: "First vanguard, yet a fortnight until the rest came" },
          { label: "2025", scope: "2025", note: "Late vanguard, then everyone within days" },
        ],
      },
    },
    {
      heading: "Trees that hold an oriole in Texas",
      paragraphs: [
        "The Orchard Oriole is misnamed here. Texas pairs nest most often in mesquite, usually 10 to 20 feet up, and often close to a kingbird, whose fierce defense of its own nest may protect theirs too [6]. The Texas ornithologist Harry Oberholser called it the little mesquite oriole [2]. So before you clear a mesquite, look for a small grass basket in it.",
        "They need the help. Survey data showed the Texas nesting population shrinking by more than five percent a year from 1966 to 2003, with the strongest numbers left along the Louisiana line [6].",
        "One backyard near downtown Pharr shows what planting can do. The National Wildlife Federation described a once nearly bare yard filled with more than 20 kinds of tree and 40 kinds of shrub, where Baltimore, Orchard, Hooded and Altamira Orioles had all turned up [7]. Useful choices, with a source for each:",
      ],
      list: [
        "Mesquite, hackberry and cedar elm for cover and insects. Altamira Orioles hang recent Valley nests in sugar hackberry, cedar elm and Mexican ash [4].",
        "Mulberry and citrus for fruit. Orioles in Texas take ripe mulberries, loquats and citrus [2]. Pick [red mulberry](/plants/red-mulberry), the native one.",
        "Native honeysuckle, crossvine or trumpet creeper for nectar, since an oriole has to perch to drink and a woody vine gives it a seat [7].",
        "Sabal palm in the far south, where Hooded Orioles look for palms to nest in [7].",
      ],
    },
    {
      heading: "A Texas feeder calendar in two parts",
      paragraphs: [
        "Run it as two short seasons. For spring, the Gulf Coast Bird Observatory says feeders hung in late March or early April will catch the first migrants, with orange wedges and smooth grape jelly as bait [8]. Our data suggests going a little earlier, {putOut}, in the southern half. In Dallas {north.putOut} is fine.",
        "Through June and July expect little. Orchard Orioles are feeding chicks on insects and most Baltimores are far to the north, so this is the time for mealworms if you offer anything, or for an empty, clean feeder.",
        "Restart in the last week of August. Use sugar water at one part to six, offer small portions because jelly and fruit spoil fast in Texas heat, and keep going until about {baltimore-oriole.takeDown}. The Observatory also leaves its feeders up until late fall for southbound birds [8].",
      ],
    },
    {
      heading: "Across the Texas border",
      paragraphs: [
        "Louisiana is the twin of coastal Texas in spring. Everywhere else the main oriole, whichever it is, comes in mid-April.",
      ],
      table: {
        caption: "Neighboring states and their main oriole",
        rowHeader: "State",
        columns: [["Back by", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Species to expect",
        rows: [
          { label: "Louisiana", scope: "@louisiana", note: "Orchard, but leaving much sooner than in Texas" },
          { label: "Arkansas", scope: "@arkansas", note: "Baltimore" },
          { label: "Oklahoma", scope: "@oklahoma", note: "Baltimore" },
          { label: "New Mexico", scope: "@new-mexico", note: "Bullock's" },
        ],
      },
    },
  ],
  faqHeading: "Texas oriole questions",
  faq: [
    { question: "Which orioles can I see in Texas in January?", answer: "Altamira and Audubon's Orioles, both in South Texas, plus a few Hooded. Baltimore and Bullock's are rare then, at a tenth of one report in a thousand or fewer [1]." },
    { question: "Is the oriole in my yard a Baltimore or a Bullock's?", answer: "East of the 100th meridian lean Baltimore, west of it Bullock's. A male Bullock's has a black line through the eye and a broad white wing patch; a male Baltimore wears a full black hood with one slim white bar [2]." },
    { question: "How large is an Altamira Oriole?", answer: "Nearly as big as a Blue Jay. It is the largest oriole in North America, and both sexes are the same orange and black [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Texas Parks & Wildlife magazine: The Magnificent Seven (May 2007)", url: "https://tpwmagazine.com/archive/2007/may/ed_4/", accessed: READ },
    { id: 3, label: "Texas Breeding Bird Atlas, Texas A&M: Hooded Oriole", url: "https://txtbba.tamu.edu/species-accounts/hooded-oriole", accessed: READ },
    { id: 4, label: "Texas Breeding Bird Atlas, Texas A&M: Altamira Oriole", url: "https://txtbba.tamu.edu/species-accounts/altamira-oriole", accessed: READ },
    { id: 5, label: "Texas Breeding Bird Atlas, Texas A&M: Baltimore Oriole", url: "https://txtbba.tamu.edu/species-accounts/baltimore-oriole", accessed: READ },
    { id: 6, label: "Texas Breeding Bird Atlas, Texas A&M: Orchard Oriole", url: "https://txtbba.tamu.edu/species-accounts/orchard-oriole", accessed: READ },
    { id: 7, label: "National Wildlife Federation: How to Brighten Your Garden with Orioles (2005)", url: "https://www.nwf.org/Magazines/National-Wildlife/2005/Attracting-Orioles", accessed: READ },
    { id: 8, label: "Gulf Coast Bird Observatory: Orioles", url: "https://www.gcbo.org/wp-content/uploads/2023/02/Orioles.pdf", accessed: READ },
  ],
};
