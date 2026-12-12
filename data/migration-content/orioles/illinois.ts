import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const illinois: MigrationContent = {
  state: "illinois",
  keyword: "orioles arrive in Illinois",
  title: "Orioles Arrive in Illinois: Dates from Cairo to Chicago",
  description: "Orioles arrive in Illinois around {south.arrive} in the Shawnee Hills and {north.arrive} near Chicago. Year-by-year dates and what to offer them at home.",
  h1: "When Do Orioles Arrive in Illinois?",
  image: photo("illinois-oriole", "Male Baltimore Oriole on a mossy branch in late May, a month after orioles arrive in Illinois", "A male Baltimore Oriole in Illinois, May 26."),
  intro: [
    "Orioles arrive in Illinois over about nine days. They are in the far south by {south.arrive} and in the Chicago suburbs by {north.arrive}; the date for the state as a whole, {arrive}, falls between. That long north-south shape makes Illinois one of the better places to see the wave described on our [oriole migration map](/migration/orioles) in miniature.",
    "Two species are involved. Birders sent in {records} Baltimore Oriole and {orchard-oriole.records} Orchard Oriole records in 2021 to 2025 [1]. If you want to know how a pile of checklists becomes a calendar date, read [about our migration dates](/migration).",
  ],
  facts: [
    { label: "Southern Illinois", value: "{south.arrive}" },
    { label: "Northern Illinois", value: "{north.arrive}" },
    { label: "Oranges out, statewide", value: "{putOut}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Southern Illinois gets its orioles before April is over",
      paragraphs: [
        "The Illinois Department of Natural Resources magazine describes the advance in words that match the numbers: southern Illinois by the middle or end of April, and song all over the state by early May [2]. Below the 39th parallel, around Carbondale and the Shawnee Hills, regular sightings begin on {south.first}. Above 41.5°N they begin on {north.first}.",
        "The south also keeps its birds longer. Its orioles are nearly gone on {south.gone}, two weeks after the northern counties reach that point on {north.gone}. Add both ends together and a Carbondale garden enjoys more than three extra weeks of oriole season.",
      ],
      curve: {
        title: "A year of orioles in Illinois",
        alt: "Weekly chart of reports after orioles arrive in Illinois: the Baltimore Oriole peaks in May and dips in July, the Orchard Oriole peaks in June and is gone in August",
        caption: "How many of every 1,000 Illinois bird reports were of each oriole. Five years averaged, smoothed by week.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Which of the two orioles comes first?",
      paragraphs: [
        "The magazine says the Orchard Oriole arrives a little after the Baltimore [2]. Our records point the other way. In all five years the Orchard reached its arrival mark first, by one to three days, and the median is {orchard-oriole.arrive}. The gap is too small to notice from a porch. It may only mean that both are there in the same week.",
        "Departure is not close at all. Nine tenths of Orchard reports are in by {orchard-oriole.leaving}, against {leaving} for the Baltimore. An old state fact sheet mentions September as the start of Orchard migration [3], but in present-day records only a trace remains after {orchard-oriole.gone}.",
        "The Orchard was once the commoner bird in the southern half of the state. It declined as orchards were cleared, and has since pushed north. Try the levees of Union County State Fish and Wildlife Area, or Illinois Beach State Park in the other corner [2]. [Orchard Oriole identification](/birds/orchard-oriole) is worth a look first, because a first-year male is yellow with a black bib.",
      ],
    },
    {
      heading: "Five years of arrivals in Illinois",
      paragraphs: [
        "Departure in Illinois is remarkably steady. In each of five years the 90 percent point fell on August 17 or 18. Spring has more play in it.",
      ],
      table: {
        caption: "Baltimore Oriole records in Illinois by year",
        rowHeader: "Year",
        columns: [["First regulars", "first"], ["Arrival", "arrive"], ["Top of the curve", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "Spring in a phrase",
        rows: [
          { label: "2021", scope: "2021", note: "A late crest, after the middle of May" },
          { label: "2022", scope: "2022", note: "Exactly average arrival" },
          { label: "2023", scope: "2023", note: "Ten days from first regulars to arrival" },
          { label: "2024", scope: "2024", note: "Quick crest, early finish" },
          { label: "2025", scope: "2025", note: "Earliest arrival, {2025.records} records" },
        ],
      },
    },
    {
      heading: "Making a yard ready when orioles arrive in Illinois",
      paragraphs: [
        "Use your own latitude. Near Cairo or Carbondale put fruit out by {south.putOut}. Around Springfield the statewide {putOut} is about right, and in Rockford or Chicago {north.putOut} will do. The Forest Preserve District of Will County warns that timing decides whether you see them at all, since the stay is a short one [4].",
      ],
      list: [
        "Berries, raisins, oranges, mealworms and jelly are all taken from an open platform, according to a scientist at the Illinois Natural History Survey [5]. A plain tray is therefore enough to start.",
        "Both Illinois species also drink from hummingbird feeders [2]. A dedicated bottle should hold the thinner mix: one cup of sugar to six cups of water.",
        "Keep jelly to a smear. Orchards visit feeders less often than Baltimores [4], so there is no need to fill a dish for them.",
        "Once there are nestlings, adults carry insects and spiders to them, not fruit [2]. That is the moment for mealworms.",
        "In August some parents bring fledglings back to the feeder [2]. Leave the nectar up until {takeDown}.",
      ],
      after: [
        "For cleaning and for the arguments about jelly, go to the [all-states oriole guide](/migration/orioles).",
      ],
    },
    {
      heading: "Cottonwoods, yarn and cowbirds",
      paragraphs: [
        "Illinois orioles like cottonwoods. The state's wild bird pages add elm, willow, apple and maple, with nests anywhere from six to sixty feet up and built in four to eight days [6]. Naturalists in Will County once found one near Channahon made wholly of synthetic fiber [4]. Natural material is better. Leave milkweed stalks and grapevine standing until June and the female can strip what she needs.",
        "The weaving does more than hold eggs. Brown-headed Cowbirds try to slip their own egg into other birds' nests, and Baltimore Orioles recognize it and throw it out [5]. Orchards are less fortunate: the state lists them as frequent hosts [3].",
      ],
    },
    {
      heading: "Illinois shrubs and trees that feed an oriole",
      paragraphs: [
        "University of Illinois Extension calls serviceberry one of the first native fruits to ripen, and says it soon disappears into robins, waxwings, catbirds and orioles. Its leaves raise insects for nestlings before the fruit is even ready. [Elderberry](/plants/american-elderberry) follows in the second half of summer, on moist ground, with brambles in between [7].",
        "Late in the season young orioles learn to take nectar from trumpet creeper and to eat mulberries and chokecherries [2]. A fence line with all of these will outlast any feeder.",
      ],
    },
    {
      heading: "Illinois and its neighbors on one list",
      paragraphs: [
        "Five states touch Illinois, and they fan out neatly from south to north.",
      ],
      table: {
        caption: "Baltimore Oriole arrival and exit near Illinois",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "Relative to Illinois",
        rows: [
          { label: "Missouri", scope: "@missouri", note: "A week ahead, and later to empty" },
          { label: "Kentucky", scope: "@kentucky", note: "Also a week ahead" },
          { label: "Indiana", scope: "@indiana", note: "Three days ahead" },
          { label: "Iowa", scope: "@iowa", note: "One day behind" },
          { label: "Wisconsin", scope: "@wisconsin", note: "Three days behind" },
        ],
      },
    },
  ],
  faqHeading: "Common oriole questions in Illinois",
  faq: [
    { question: "Why did my orioles leave after one month?", answer: "A reader in northern Illinois put the same question to the state's magazine [2]. Most birds have turned to insects and gone quiet. Reports do not bottom out until July, and they rise again in August." },
    { question: "Could it be a Bullock's Oriole?", answer: "Very unlikely. One photographed in Morgan County in April 2021 was only the fifth ever recorded in the state [2]. Look for a large white wing patch and an orange face." },
    { question: "Is the first of May too late to put out oranges?", answer: "Not for Chicago, where the peak is about {north.peak}. In the Shawnee Hills the birds have been settled for nearly two weeks by then." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Outdoor Illinois Journal, Sheryl DeVore: Orioles of Illinois", url: "https://outdoor.wildlifeillinois.org/articles/orioles-of-illinois-they-build-hanging-pouch-nests-visit-backyard-feeders-and-add-color-to-springtime", accessed: READ },
    { id: 3, label: "Illinois Department of Natural Resources, Wild About Birds: Orchard Oriole", url: "https://dnr.illinois.gov/education/wildaboutpages/wildaboutbirds/wildaboutbirdsblackbirds/waborchardoriole.html", accessed: READ },
    { id: 4, label: "Forest Preserve District of Will County: Five things to know about our beloved Baltimore orioles", url: "https://www.reconnectwithnature.org/News-Events/The-Buzz/5-things-know-about-baltimore-orioles", accessed: READ },
    { id: 5, label: "Outdoor Illinois, Jeffery Walk: Baltimore Orioles (May 2005)", url: "https://dnr.illinois.gov/content/dam/soi/en/web/dnr/oi/documents/june05orioles.pdf", accessed: READ },
    { id: 6, label: "Illinois Department of Natural Resources, Wild About Birds: Baltimore Oriole", url: "https://dnr.illinois.gov/education/wildaboutpages/wildaboutbirds/wildaboutbirdsblackbirds/wabbaltimoreoriole.html", accessed: READ },
    { id: 7, label: "Illinois Extension, ILRiverHort: Native fruits for birds year-round (October 30, 2026)", url: "https://extension.illinois.edu/blogs/ilriverhort/2026-10-30-serviceberries-winterberries-native-fruits-birds-year-round", accessed: READ },
  ],
};
