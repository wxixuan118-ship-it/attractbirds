import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const tennessee: MigrationContent = {
  state: "tennessee",
  keyword: "hummingbirds arrive in Tennessee",
  title: "When Do Hummingbirds Arrive in Tennessee? Dates by Region",
  description: "Hummingbirds arrive in Tennessee on almost the same day each year: {arrive}, give or take one. Memphis and Knoxville dates, and when they leave.",
  h1: "When Do Hummingbirds Arrive in Tennessee?",
  image: photo("tennessee-hummingbird", "Ruby-throated Hummingbird at red buckeye flowers in Overton Park, Memphis, after hummingbirds arrive in Tennessee", "At red buckeye in Overton Park, Memphis, on April 28."),
  intro: [
    "Hummingbirds arrive in Tennessee with remarkable punctuality. In each of the last five years on record the typical date was either {arrive.earliest} or {arrive.latest}, whatever the weather had been. The first few show themselves from {first}, and the state has emptied by {gone}. No row in the [50-state table of hummingbird dates](/migration/hummingbirds) has a narrower range.",
    "The evidence is a set of {records} Ruby-throated Hummingbird records submitted to eBird from Tennessee between 2021 and 2025, weighed against the total birding activity on each day [1], as for every entry under [migration dates by state](/migration).",
  ],
  facts: [
    { label: "First few", value: "{first}" },
    { label: "Tennessee's date", value: "{arrive}" },
    { label: "High point", value: "{peak}" },
    { label: "State empties", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Memphis first, Knoxville close behind",
      paragraphs: [
        "Tennessee is long from west to east rather than north to south, so the calendar tilts sideways. Early birds following the Mississippi lowlands are logged west of 87.5°W from {west.first}, nearly a week before the first run of records east of 84.5°W on {east.first}. Once the main body comes through, the gap narrows to {days west.arrive east.arrive} days.",
        "Nashville lies between the two zones. At Warner Parks, on the city's southwest edge, naturalists expect their first bird around early April [2], which is what the statewide figure would predict.",
        "University of Tennessee Extension frames the season a little more broadly: pioneers by late March, the second week of April before many households notice one, and passage continuing to the middle of May [3]. The difference is one of definition. We mark the day the increase begins in earnest; Extension describes the day an ordinary yard gets its visitor.",
      ],
      table: {
        caption: "West and East Tennessee compared",
        rowHeader: "Zone",
        columns: [["First few", "first"], ["Main arrival", "arrive"], ["High point", "peak"], ["Empty", "gone"]],
        noteHeader: "Setting",
        rows: [
          { label: "West of 87.5°W", scope: "west", note: "Memphis, Jackson and the river lowlands" },
          { label: "East of 84.5°W", scope: "east", note: "Knoxville, the Tri-Cities and the Smokies" },
        ],
      },
    },
    {
      heading: "What five identical springs tell you",
      paragraphs: [
        "An arrival date that refuses to move is useful information. It suggests that local temperature in the last week of March is not what decides when Tennessee gets its hummingbirds. By contrast the close of the season shifted by {days gone.earliest gone.latest} days between the shortest year and the longest.",
      ],
      table: {
        caption: "Tennessee dates, one row per year",
        rowHeader: "Year",
        columns: [["First few", "first"], ["Main arrival", "arrive"], ["High point", "peak"], ["Empty", "gone"]],
        noteHeader: "Comment",
        rows: [
          { label: "2021", scope: "2021", note: "Pioneers turned up early, the rest did not hurry" },
          { label: "2022", scope: "2022", note: "Shortest season" },
          { label: "2023", scope: "2023", note: "Birds lingered longest" },
          { label: "2024", scope: "2024", note: "Earliest high point" },
          { label: "2025", scope: "2025", note: "High point slipped into September" },
        ],
      },
    },
    {
      heading: "When hummingbirds arrive in Tennessee, and when they matter most",
      paragraphs: [
        "April is the exciting month, August the crowded one. Ruby-throats account for {share04} of every 1,000 Tennessee bird records in April and {share08} in August. Extension gives the same advice from experience, placing the peak between the middle of August and early September, and it adds that nobody should be discouraged by an empty feeder in May, when females are hunting protein-rich insects for themselves and their young [3].",
        "How many individuals hide behind a busy feeder? Banders working in a single Nashville yard caught and ringed 353 Ruby-throats between June 8 and September 23, 2008 [4]. Warner Parks has handled more than 2,600 since 2002, and reports as many as 25 to 40 in view together at the height of passage [2].",
        "Some of those are old friends. Ruby-throats remember the exact location of a good garden from one year to the next, according to Warner Parks, where one bird ringed in 2002 was caught again in 2006. Females in Middle Tennessee can raise two broods of two in a summer, unaided, while the males may already be on their way south by early August [2].",
      ],
      curve: {
        title: "A Tennessee year for the Ruby-throated Hummingbird",
        alt: "Chart of when hummingbirds arrive in Tennessee: a sharp start on April 1, steady growth to late August, then a drop to zero in the second week of October",
        caption: "Records per 1,000 bird records of all kinds, Tennessee, seven-day mean of five years.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Red buckeye and the plants that follow it",
      paragraphs: [
        "Extension's authors single out one small native tree: red buckeye, whose red tubular flowers northbound hummingbirds depend on for nectar [3]. Our photograph shows exactly that meal. The publication's plant table lets you build a succession around it, all from species native to the state:",
      ],
      list: [
        "Spring: red buckeye, crossvine, Carolina jessamine, wild columbine and fire pink [3].",
        "Summer: bee balm, trumpet creeper, Indian pink, butterfly weed and, for a sunny bed, royal catchfly [3].",
        "Into fall: jewelweed, cardinal flower and trumpet honeysuckle, which carries on through all three seasons [3].",
      ],
      after: [
        "In the mountains the sequence runs later. Great Smoky Mountains National Park sees its spring wildflowers peak in mid to late April at low elevation and a few weeks afterward on the highest ridges [5], so hikers can follow the nectar uphill. Flame azalea and mountain laurel, which Extension lists for the east only [3], are worth a place in a Knoxville garden.",
      ],
    },
    {
      heading: "Timing a Tennessee feeder",
      paragraphs: [
        "Because the date is so dependable, so is the advice: {putOut} for setup. Extension's own deadline is April 1 [3]. Take the feeder in after {takeDown}, or don't; the reasons for either choice, with the recipe, are in our [guide to hummingbird feeder dates](/migration/hummingbirds).",
        "Wildlife agency biologists make a point that surprises people: where a feeder hangs matters more to the bird than what color it is [4].",
      ],
    },
    {
      heading: "After October: a different hummingbird",
      paragraphs: [
        "A hummingbird at a Tennessee feeder in December is most likely a Rufous from the Northwest. Before the late 1980s the state had a single record of that species; by the winter of 2007–2008 there were more than a hundred [4]. Whether that is a real increase or the result of more people leaving nectar out is an open question, according to the agency.",
        "The Rufous can take it. It tolerates temperatures down to -4°F [6]. Extension notes that these winter visitors often choose yards with late salvias and plenty of evergreen cover [3].",
      ],
    },
    {
      heading: "Tennessee and the states it touches",
      paragraphs: [
        "With eight neighbors, Tennessee is a good place to watch the front advance. Four of them show the spread.",
      ],
      table: {
        caption: "Main arrival around Tennessee",
        rowHeader: "State",
        columns: [["Main arrival", "arrive"], ["Empty", "gone"]],
        noteHeader: "Position",
        rows: [
          { label: "Mississippi", scope: "@mississippi", note: "Three weeks ahead" },
          { label: "Georgia", scope: "@georgia", note: "Two weeks ahead" },
          { label: "Arkansas", scope: "@arkansas", note: "Neck and neck across the river" },
          { label: "Kentucky", scope: "@kentucky", note: "Ten days behind" },
        ],
      },
    },
  ],
  faqHeading: "Tennessee hummingbirds: short answers",
  faq: [
    { question: "Where in Tennessee can I find hummingbirds?", answer: "Everywhere. The Wildlife Resources Agency reports them from all counties in spring and summer and recommends suburban neighborhoods that have mature trees with shrubs nearby [4]." },
    { question: "What is the best month for a feeder in Nashville?", answer: "August, running into September. That is when adults and young of the year pass through Middle Tennessee together [2]." },
    { question: "Which hummingbirds nest in Tennessee?", answer: "Only the Ruby-throated. Seven western species had been recorded by 2008, all outside the breeding season [4]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Friends of Warner Parks: Q&A, The Ruby-throated Hummingbird", url: "https://warnerparks.org/ruby-throated-hummingbird/", accessed: READ },
    { id: 3, label: "University of Tennessee Extension, W305: hummingbirds and hummingbird plants for Tennessee", url: "https://uthort.tennessee.edu/wp-content/uploads/sites/228/2024/02/W305.pdf", accessed: READ },
    { id: 4, label: "Tennessee Wildlife Resources Agency: Ruby-throated Hummingbird", url: "https://www.tn.gov/twra/wildlife/birds/forest-birds/ruby-throated-hummingbird.html", accessed: READ },
    { id: 5, label: "National Park Service, Great Smoky Mountains: Wildflowers", url: "https://www.nps.gov/grsm/learn/nature/wildflowers.htm", accessed: READ },
    { id: 6, label: "Tennessee Wildlife Resources Agency: Rufous Hummingbird", url: "https://www.tn.gov/twra/wildlife/birds/forest-birds/rufous-hummingbird.html", accessed: READ },
  ],
};
