import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const texas: MigrationContent = {
  state: "texas",
  keyword: "hummingbirds arrive in Texas",
  title: "When Do Hummingbirds Arrive in Texas and When Do They Go?",
  description: "Migrating hummingbirds arrive in Texas in the second week of March: Black-chinned about {black-chinned-hummingbird.arrive}, Ruby-throated about {arrive}. Fall peaks near {peak}.",
  h1: "When Do Hummingbirds Arrive in Texas?",
  image: photo("texas-hummingbird", "Ruby-throated Hummingbird beside Turk's cap flowers in Houston, months after hummingbirds arrive in Texas for spring", "Houston, early October, with Turk's cap in bloom."),
  intro: [
    "Two waves of hummingbirds arrive in Texas in the second week of March. Black-chinned Hummingbirds reach their typical date on {black-chinned-hummingbird.arrive} and Ruby-throated Hummingbirds on {arrive}. The bigger spectacle, though, is the return trip: Ruby-throat reports crest around {peak}. Only five states come sooner in the [national table of hummingbird arrival dates](/migration/hummingbirds).",
    "Texas is also a place where some hummingbirds never leave, so a March date here means the moment migrants pull clear of the winter background, not the moment an empty sky fills; the page on [how bird migration dates are worked out](/migration) explains the subtraction. The figures rest on {records} Ruby-throated and {black-chinned-hummingbird.records} Black-chinned reports from 2021 to 2025 [1].",
  ],
  facts: [
    { label: "Black-chinned reach Texas", value: "{black-chinned-hummingbird.arrive}" },
    { label: "Ruby-throated reach Texas", value: "{arrive}" },
    { label: "Fall rush", value: "{peak}" },
  ],
  sections: [
    {
      heading: "Two migrants, opposite calendars",
      paragraphs: [
        "Texas Parks and Wildlife ran its Hummingbird Roundup for two decades, and volunteers logged Ruby-throats more than 39,000 times and Black-chins nearly 24,000 times, far ahead of every other species [2]. Those two birds share the state but use it differently, and the curve below shows how.",
        "Black-chins come to breed. Their line climbs from March, stays high all summer and tops out near {black-chinned-hummingbird.peak}; by {black-chinned-hummingbird.leaving} the season is ninety percent spent. Ruby-throats pass through in April, thin out in June, then pour back. In September they make up about {share09} of every 1,000 bird reports in Texas, more than three times their April level of {share04}.",
      ],
      curve: {
        title: "Ruby-throated and Black-chinned Hummingbirds through the Texas year",
        alt: "Two-line chart of hummingbirds in Texas: Black-chinned high from May to August, Ruby-throated with a small April rise and a tall September peak",
        caption: "Reports per 1,000 bird reports in Texas, averaged over seven days and over 2021–2025.",
        species: ["ruby-throated-hummingbird", "black-chinned-hummingbird"],
      },
      after: [
        "Audubon's field guide explains the autumn bulge: while some Ruby-throats cross the Gulf of Mexico, many go around it, along the Texas coast [3]. That funnels eastern birds through a state where comparatively few of them nested.",
      ],
    },
    {
      heading: "When hummingbirds arrive in Texas north and south",
      paragraphs: [
        "Distance matters in a state this tall. North of 32°N, a band that includes Fort Worth, Dallas and Tyler, wintering birds are all but absent and spring can be read cleanly: the first sustained reports come on {north.first}, the typical arrival on {north.arrive}, and the place is empty again by {north.gone}.",
        "South of 30°N the same calculation breaks down, and we would rather say so than print a misleading date. From Houston and San Antonio to the Rio Grande, winter Ruby-throats already reach about an eighth of the spring level, so no single day marks the change. Audubon makes the general point for the Gulf region, where hummingbirds are increasingly likely all year and numbers can be greater in winter [4].",
        "Two more species add to that coastal winter mix. Rufous Hummingbirds are at least as frequent in the Texas winter as in spring, and the Buff-bellied, a specialty of the far south that nests from April to August and favors Turk's cap and red salvia [5], is recorded in every month.",
      ],
    },
    {
      heading: "Year by year, 2021 to 2025",
      paragraphs: [
        "Spring arrival has been almost boringly reliable: after {2021.arrive} in 2021, the next four years landed on two adjacent dates. What wanders is the September crest, which came as early as {peak.earliest} and as late as {peak.latest}.",
        "That wandering is familiar on the Coastal Bend. When the Rockport-Fulton HummerBird Celebration held its 25th edition in 2013, a writer for the state's own magazine found a few hundred stragglers in place of the usual thousands, because a cool front had gone through just before the weekend [6].",
      ],
      table: {
        caption: "Ruby-throated Hummingbird dates in Texas",
        rowHeader: "Year",
        columns: [["Arrival", "arrive"], ["September crest", "peak"], ["Last regular birds", "gone"]],
        noteHeader: "Remark",
        rows: [
          { label: "2021", scope: "2021", note: "Ahead of the pack by four days" },
          { label: "2022", scope: "2022", note: "Crest held off until month's end" },
          { label: "2023", scope: "2023", note: "Most reports of any year, {2023.records}" },
          { label: "2024", scope: "2024", note: "Dead on the median in fall" },
          { label: "2025", scope: "2025", note: "Crest at its earliest" },
        ],
      },
    },
    {
      heading: "Rockport and the fall staging ground",
      paragraphs: [
        "If you want to see migration rather than just read about it, go to the live oaks of Rockport and Fulton in the third week of September. Thousands of Ruby-throats pause there for two or three weeks, feeding on insects before a nonstop flight of about 500 miles over open water [7]. A festival organizer credits the trees, which are scarce on a coast made mostly of marsh and which hold both insects and shelter [7].",
        "Out west the interest is variety instead of numbers. In the 2013 Roundup, Brewster and Jeff Davis counties led the state with nine species apiece [8].",
      ],
    },
    {
      heading: "Plants Texans actually see them use",
      paragraphs: [
        "Roundup volunteers noted which plants their hummingbirds visited. The department is careful to say this is not proof of preference, since nobody recorded what else was growing, but as a list of what works in Texas yards it is hard to beat [2]. Near the top, and worth planting:",
      ],
      list: [
        "Sages (Salvia), the most reported group of all [2].",
        "Turk's cap, third on the list [2]; it flowers in summer and fall [9], in time for the southbound crowd.",
        "Coral honeysuckle and crossvine, two native climbers, both in the volunteers' top fifteen [2].",
        "Flame acanthus, desert willow and beardtongue for drier ground [2].",
      ],
    },
    {
      heading: "Managing feeders around a Texas calendar",
      paragraphs: [
        "North Texans can keep to a season: nectar up by {north.putOut}, down around {north.takeDown}. Farther south there is little reason to take it down at all, and a clean feeder in January may draw a Rufous or a Buff-bellied. Our [hummingbird feeder cleaning schedule](/migration/hummingbirds) covers mixing and washing; in Texas heat the washing is the part to take seriously.",
        "Expect to refill most often in September. If one bottle causes fights, hang a second where the bully cannot see it, and let [trumpet honeysuckle](/plants/trumpet-honeysuckle) feed the rest.",
      ],
    },
    {
      heading: "Across the state line",
      paragraphs: [
        "Compared on the same terms, the neighbors show how early Texas is, and how Louisiana shares its winter-bird problem.",
      ],
      table: {
        caption: "Texas and the states it borders",
        rowHeader: "State",
        columns: [["Main migrant arrives", "arrive"], ["Last regular birds", "gone"]],
        noteHeader: "Why it differs",
        rows: [
          { label: "New Mexico", scope: "@new-mexico", note: "Black-chinned country, higher and later" },
          { label: "Oklahoma", scope: "@oklahoma", note: "Ruby-throats need almost four more weeks" },
          { label: "Arkansas", scope: "@arkansas", note: "About a week behind Dallas" },
          { label: "Louisiana", scope: "@louisiana", note: "No date: too many stay for winter" },
        ],
      },
    },
  ],
  faqHeading: "Texans also ask",
  faq: [
    { question: "What month is best for seeing hummingbirds in Texas?", answer: "September. Ruby-throat reports crest around {peak}, with Rockport and Fulton the classic place to watch them gather before the Gulf crossing [7]." },
    { question: "Will a feeder left up in October stop them migrating?", answer: "No. Texas Parks and Wildlife takes that call almost weekly in late fall, and its newsletter answers that a feeder holds no bird back, in September or in December [8]." },
    { question: "Is the hummingbird at my Houston feeder in January lost?", answer: "Probably not. Ruby-throated, Rufous and Buff-bellied Hummingbirds are all reported along the coast in winter [1], and western migrants can linger into the new year [8]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Texas Parks and Wildlife Department: Texas Hummingbird Roundup Final Report", url: "https://tpwd.texas.gov/huntwild/wild/wildlife_diversity/texas_nature_trackers/texas_hummingbird_roundup/publications/Hummingbird_final_report.pdf", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Ruby-throated Hummingbird", url: "https://www.audubon.org/field-guide/bird/ruby-throated-hummingbird", accessed: READ },
    { id: 4, label: "Audubon: When to Expect Hummingbirds at Your Feeders and Flowers This Spring", url: "https://www.audubon.org/news/when-expect-hummingbirds-your-yard-spring", accessed: READ },
    { id: 5, label: "Audubon Field Guide: Buff-bellied Hummingbird", url: "https://www.audubon.org/field-guide/bird/buff-bellied-hummingbird", accessed: READ },
    { id: 6, label: "Texas Parks & Wildlife magazine: Hummingbirds on Parade in Rockport (June 2014)", url: "https://tpwmagazine.com/archive/2014/jun/threedays_rockport/", accessed: READ },
    { id: 7, label: "Texas Highways: Rockport-Fulton's HummerBird Celebration Welcomes Migrating Hummingbirds", url: "https://texashighways.com/travel-news/rockport-fultons-hummerbird-celebration-welcomes-an-awesome-arrival-of-migrating-hummingbirds/", accessed: READ },
    { id: 8, label: "Texas Parks and Wildlife Department: Texas Hummer newsletter, Hummingbird Roundup 2013 (April 2014)", url: "https://tpwd.texas.gov/publications/pwdpubs/media/pwd_br_w7000_242j_04_14.pdf", accessed: READ },
    { id: 9, label: "NC State Extension Plant Toolbox: Malvaviscus arboreus var. drummondii", url: "https://plants.ces.ncsu.edu/plants/malvaviscus-arboreus-var-drummondii/", accessed: READ },
  ],
};
