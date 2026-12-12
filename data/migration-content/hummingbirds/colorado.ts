import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const colorado: MigrationContent = {
  state: "colorado",
  keyword: "hummingbirds arrive in Colorado",
  title: "When Do Hummingbirds Arrive in Colorado? 4 Species, Dated",
  description: "Hummingbirds arrive in Colorado twice: Broad-tailed and Black-chinned in late April, Rufous and Calliope in early July. Dates, altitude and flowers.",
  h1: "When Do Hummingbirds Arrive in Colorado?",
  image: photo("colorado-hummingbird", "Broad-tailed Hummingbird at scarlet gilia in Gunnison County in July, weeks after hummingbirds arrive in Colorado", "Scarlet gilia in Gunnison County, July 14."),
  intro: [
    "Hummingbirds arrive in Colorado in two separate pulses. Broad-tailed Hummingbirds lead on {arrive} and Black-chinned follow on {black-chinned-hummingbird.arrive}; both stay to breed. Then, at the height of summer, Rufous appear on {rufous-hummingbird.arrive} and Calliope on {calliope-hummingbird.arrive}, already heading south. Most states on the [national hummingbird arrival calendar](/migration/hummingbirds) have one wave to wait for, not two.",
    "Taken together the four produced nearly all of the state's hummingbird reports in 2021 to 2025, with the Broad-tailed alone contributing {records} [1]. Knowing which one you are waiting for changes the answer by ten weeks. What counts as an arrival is defined in [how we date bird migration](/migration).",
  ],
  facts: [
    { label: "Broad-tailed", value: "{arrive}" },
    { label: "Black-chinned", value: "{black-chinned-hummingbird.arrive}" },
    { label: "Rufous", value: "{rufous-hummingbird.arrive}" },
    { label: "Calliope", value: "{calliope-hummingbird.arrive}" },
  ],
  sections: [
    {
      heading: "Which hummingbirds arrive in Colorado, and when",
      paragraphs: [
        "Altitude sorts the two nesting species. A federal habitat guide for the region puts breeding Broad-tails above 6,000 feet, mostly up to 10,000, and says they seldom overlap with the lower-living Black-chinned [2]. Walk the canyons of Colorado National Monument near Grand Junction and you can find both breeding; the Rufous comes through there in mid to late summer [3].",
        "The other pair are travelers on the second half of a loop. Audubon describes the Rufous moving northwest in early spring through the Pacific lowlands and returning southeast from late June, chiefly along the Rockies [4]. Calliopes take a similar circuit [5]. That is why neither has a Colorado spring to speak of.",
      ],
      table: {
        caption: "Colorado's four regular hummingbirds",
        rowHeader: "Species",
        columns: [["Vanguard", "first"], ["Arrives", "arrive"], ["Most numerous", "peak"], ["Cleared", "gone"]],
        noteHeader: "Role",
        rows: [
          { label: "Broad-tailed", scope: "", note: "Nests in the mountains" },
          { label: "Black-chinned", scope: "black-chinned-hummingbird", note: "Nests lower down" },
          { label: "Rufous", scope: "rufous-hummingbird", note: "Southbound visitor" },
          { label: "Calliope", scope: "calliope-hummingbird", note: "Southbound visitor, the least common" },
        ],
      },
    },
    {
      heading: "East slope and west slope keep the same time",
      paragraphs: [
        "You might expect the Continental Divide to matter. It barely does. Broad-tails settle in west of 106.5°W on {west.arrive} and east of 105.5°W on {east.arrive}, effectively the same day. Autumn opens a small gap: the Western Slope is cleared by {west.gone}, the Front Range and its foothills by {east.gone}.",
        "Elevation is the stronger brake. Writing from Gilpin County, a Colorado State University horticulturist remarked that birds already reported along the Front Range would still need weeks to come up to her own altitude [6]. Extension's mountain guide allows the Broad-tailed either April or May above 7,500 feet [7]. A Denver date, then, is a floor and not a forecast for Leadville.",
      ],
    },
    {
      heading: "July is the loudest month",
      paragraphs: [
        "Follow the two lines in the chart and the second pulse jumps out. In June the Rufous barely registers. In July it makes up {rufous-hummingbird.share07} of every 1,000 bird reports, in August {rufous-hummingbird.share08}, while Broad-tails hold near {share07} and {share08}.",
        "The result is friction. Federal biologists describe the Rufous as small yet aggressive, often chasing bigger hummingbirds from nectar [2]. The Gilpin County horticulturist quoted above treats July 4 as her cue, the point when a garden's tally can jump to four species [6].",
      ],
      curve: {
        title: "Broad-tailed and Rufous Hummingbirds through the Colorado year",
        alt: "Two lines showing when hummingbirds arrive in Colorado: Broad-tailed from mid-April to late September, Rufous only from July to September",
        caption: "Reports per 1,000 bird reports in Colorado, averaged by week and over five years.",
        species: ["broad-tailed-hummingbird", "rufous-hummingbird"],
      },
    },
    {
      heading: "Glacier lilies and a closing gap",
      paragraphs: [
        "Colorado is where scientists measured what an unchanged arrival date can cost. At Gothic, near Crested Butte, more than thirty years of notes show Broad-tails turning up at about the same time as ever [8]. The glacier lilies and dwarf larkspur they depend on do not wait. Both now open 17 days sooner than in the 1970s [8].",
        "The interval between first bird and first bloom has shrunk by 13 days in four decades, and in some years lilies were open before any hummingbird landed. If that continued, the researchers calculated in 2012, the birds would miss the first flowers altogether within about twenty years [9].",
        "Our five years are too few to test any trend, but they do support the steadiness: Broad-tailed arrival never left the window from {arrive.earliest} to {arrive.latest}.",
      ],
      table: {
        caption: "Broad-tailed Hummingbird, season by season",
        rowHeader: "Season",
        columns: [["Vanguard", "first"], ["Arrives", "arrive"], ["Most numerous", "peak"], ["Cleared", "gone"]],
        noteHeader: "Observation",
        rows: [
          { label: "2021", scope: "2021", note: "Last to settle in" },
          { label: "2022", scope: "2022", note: "First to settle in" },
          { label: "2023", scope: "2023", note: "Earliest summit of the five" },
          { label: "2024", scope: "2024", note: "Cleared soonest" },
          { label: "2025", scope: "2025", note: "Biggest sample, {2025.records} reports" },
        ],
      },
    },
    {
      heading: "Planting by elevation",
      paragraphs: [
        "A mountain garden and a plains garden need different lists. Extension's Gilpin guide argues that above 7,500 feet you can skip feeders altogether if you provide windbreaks, conifers, shallow water and tubular flowers spread over the season [7]. Bloom months below come from the regional habitat guide [2]:",
      ],
      list: [
        "Golden currant, April and May, and wax currant, April to July: among the first flowers available to spring birds [2][7].",
        "Beardlip penstemon, May to July, for foothills and dry slopes [2].",
        "Scarlet gilia, June to August, in the very color our photographed bird is visiting [2].",
        "Colorado columbine, June and July, for moist shade, and fireweed, July to September, for cool high ground [2].",
      ],
    },
    {
      heading: "Feeder dates, with a warning about bears",
      paragraphs: [
        "On the plains and in the foothills, {putOut} is early enough for the vanguard. The last Rufous and Broad-tails justify nectar until about {takeDown}. In between, add a second feeder in late June, out of sight of the first, before the Rufous start policing it.",
        "The bear warning is a legal one. Colorado Parks and Wildlife states that leaving a hummingbird feeder where bears can get at it breaks state law, and sometimes local ordinances on top [10]. In bear country hang it out of reach, or rely on plants. For recipes and hygiene see [hummingbird feeder basics](/migration/hummingbirds), and for the bird itself the [Broad-tailed Hummingbird profile](/birds/broad-tailed-hummingbird).",
      ],
    },
    {
      heading: "Elsewhere in the Rockies",
      paragraphs: [
        "The main spring migrant changes from state to state, so compare dates with care.",
      ],
      table: {
        caption: "Earliest main migrant in nearby states",
        rowHeader: "State",
        columns: [["Arrives", "arrive"], ["Cleared", "gone"]],
        noteHeader: "Species and context",
        rows: [
          { label: "New Mexico", scope: "@new-mexico", note: "Black-chinned, sixteen days ahead" },
          { label: "Utah", scope: "@utah", note: "Black-chinned again, two weeks ahead" },
          { label: "Wyoming", scope: "@wyoming", note: "Broad-tailed, two weeks behind" },
          { label: "Nebraska", scope: "@nebraska", note: "Ruby-throated: here the East begins" },
        ],
      },
    },
  ],
  faqHeading: "Colorado hummingbird questions",
  faq: [
    { question: "What makes the trilling sound I hear in April?", answer: "A male Broad-tailed. His wing feathers produce a loud metallic trill as he dives to advertise a territory [8]." },
    { question: "Is the orange hummingbird at my feeder in August a Rufous?", answer: "Most likely. The species is at its most numerous around {rufous-hummingbird.peak} and is cleared out by {rufous-hummingbird.gone}. Males are largely rufous with a white breast patch [3]." },
    { question: "Do any hummingbirds spend the winter in Colorado?", answer: "Not regularly. The winter level of all four species in the data is zero to three decimal places [1], and the breeding birds go to Mexico [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Pollinator Partnership and U.S. Forest Service: Maintaining and Improving Habitat for Hummingbirds in Colorado, Wyoming, and South Dakota", url: "https://www.pollinator.org/PDFs/Guides/Hummingbird_Guide_CO-WY-SD.pdf", accessed: READ },
    { id: 3, label: "National Park Service, Colorado National Monument: Hummingbirds", url: "https://www.nps.gov/colm/learn/nature/hummingbirds.htm", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Rufous Hummingbird", url: "https://www.audubon.org/field-guide/bird/rufous-hummingbird", accessed: READ },
    { id: 5, label: "Audubon Field Guide: Calliope Hummingbird", url: "https://www.audubon.org/field-guide/bird/calliope-hummingbird", accessed: READ },
    { id: 6, label: "CO-Horts, Colorado State University Extension: Natural nectar for hummingbirds (April 2015)", url: "https://csuhort.blogspot.com/2015/04/natural-nectar-for-hummingbirds_13.html", accessed: READ },
    { id: 7, label: "Colorado State University Extension, Gilpin County: How to Create a Hummingbird Garden above 7,500 feet", url: "https://extension.colostate.edu/gilpin/?p=243", accessed: READ },
    { id: 8, label: "Colorado Arts and Sciences Magazine, University of Colorado Boulder: Broad-tailed hummingbirds need to return to Colorado sooner (May 2021)", url: "https://www.colorado.edu/asmagazine/2021/05/25/broad-tailed-hummingbirds-need-return-colorado-sooner", accessed: READ },
    { id: 9, label: "National Science Foundation via EurekAlert: Where have all the hummingbirds gone? (2012)", url: "https://www.eurekalert.org/news-releases/733902", accessed: READ },
    { id: 10, label: "Colorado Parks and Wildlife: Living with Bears", url: "https://cpw.state.co.us/living-bears", accessed: READ },
  ],
};
