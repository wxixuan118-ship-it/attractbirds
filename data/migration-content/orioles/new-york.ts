import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const newYork: MigrationContent = {
  state: "new-york",
  keyword: "orioles arrive in New York",
  title: "When Orioles Arrive in New York, City to Adirondacks",
  description: "Orioles arrive in New York around {arrive}, five days sooner near the city than in the Adirondacks. Regional dates, five springs, and when to hang fruit.",
  h1: "When Do Orioles Arrive in New York?",
  image: photo("new-york-oriole", "Male Baltimore Oriole on a bough beside Central Park in mid-May, after orioles arrive in New York", "A male Baltimore Oriole beside Central Park West, New York City, May 15."),
  intro: [
    "Baltimore orioles arrive in New York around {arrive}. Long Island and the city see them from about {south.arrive}, the Adirondacks and the St. Lawrence Valley closer to {north.arrive}. The rarer Orchard Oriole beats them all, with a statewide date of {orchard-oriole.arrive}. New York sits toward the later end of our [oriole migration calendar](/migration/orioles).",
    "No state has more Baltimore Oriole records. Birders entered {records} between 2021 and 2025, and {orchard-oriole.records} for the Orchard [1]. How we turn such records into one date is described with our [spring migration dates](/migration).",
  ],
  facts: [
    { label: "Statewide", value: "{arrive}" },
    { label: "NYC and Long Island", value: "{south.arrive}" },
    { label: "North country", value: "{north.arrive}" },
    { label: "Nearly gone", value: "{gone}" },
  ],
  sections: [
    {
      heading: "A county that has timed its orioles since 1885",
      paragraphs: [
        "Dutchess County, halfway up the Hudson, has an unusually long bird-arrival diary. Researchers Jessica Vitale and William Schlesinger joined up club notebooks, diaries and online lists covering 123 springs, from 1885 to 2008. Of 44 species, 40 were turning up significantly earlier than they used to [2].",
        "The Baltimore Oriole is one of the 40. Its first arrival crept forward by 0.152 of a day per year, about 15 days in a century [2]. That is the first bird each spring and not the main arrival, so it cannot be laid directly over our dates. It does tell you that a grandparent's rule of thumb may be out of date.",
        "The Waterman Bird Club, whose members kept many of those notes, gives April 26 to September 1 as the normal season for Baltimores in the county. Arrivals in numbers come in the first week of May. One exceptional female was at Stormville on April 10, 1994 [3].",
      ],
    },
    {
      heading: "Orioles arrive in New York City five days before the Adirondacks",
      paragraphs: [
        "Spring is only a small part of the difference between the two ends of the state. The larger part is autumn. Near the city, below 41.3°N, the season is nine tenths over on {south.leaving}. In the north, above 43.5°N, that day is {north.leaving}. The last few percent stretch the gap further.",
      ],
      table: {
        caption: "Downstate and north country, medians of five years",
        rowHeader: "Region",
        columns: [["Arrival", "arrive"], ["Busiest", "peak"], ["Mostly left", "leaving"], ["Nearly gone", "gone"]],
        noteHeader: "Length of season",
        rows: [
          { label: "City, Long Island, lower Hudson", scope: "south", note: "About five months, with a few winter birds" },
          { label: "Adirondacks and St. Lawrence", scope: "north", note: "About four months" },
        ],
      },
      after: [
        "City readers do not need a garden. NYC Bird Alliance lists the Baltimore Oriole among the migrants that stay to nest in the larger parks. It also points out that orioles crowding the park oaks in spring are after caterpillars, not acorns [4].",
      ],
    },
    {
      heading: "Five New York springs side by side",
      paragraphs: [
        "The state's Hudson River Almanac caught the mood in 2022. In the issue for April 30 to May 6, naturalist Tom Lake wrote that the orioles had come in earnest that week, and that he could not remember a spring without one in the woods during the first week of May [5]. Our 2022 date, {2022.arrive}, is just ahead of his.",
      ],
      table: {
        caption: "Baltimore Oriole in New York, each year",
        rowHeader: "Year",
        columns: [["First birds", "first"], ["Arrival", "arrive"], ["Busiest", "peak"], ["Nearly gone", "gone"]],
        noteHeader: "Character of the year",
        rows: [
          { label: "2021", scope: "2021", note: "First birds only two days ahead of the rest" },
          { label: "2022", scope: "2022", note: "Joint latest arrival" },
          { label: "2023", scope: "2023", note: "Also late, after an early first bird" },
          { label: "2024", scope: "2024", note: "Stragglers into October" },
          { label: "2025", scope: "2025", note: "Earliest arrival and earliest exit" },
        ],
      },
    },
    {
      heading: "Do not wait for the Orchard Oriole in August",
      paragraphs: [
        "Only about one in ten New York oriole reports is an Orchard. It is mostly a bird of open or shrubby places with a few large trees, and it stays, in the Waterman club's phrase, just long enough to nest [3]. About three quarters of its season is packed into May and June. By {orchard-oriole.leaving} nine tenths of its records are in, and {orchard-oriole.gone} marks the practical end.",
        "Pairs do return to a good spot. One Dutchess household had them in the yard from 1979 to at least 1985 [3]. Our [Orchard Oriole page](/birds/orchard-oriole) describes the chestnut male and the greenish female.",
      ],
      curve: {
        title: "New York orioles from January to December",
        alt: "Graph of the year in which orioles arrive in New York in late April, crest in mid-May and thin out through August, with a trace of Baltimores all winter",
        caption: "Each species' reports per 1,000 bird reports statewide, weekly average for 2021 to 2025.",
        species: ["baltimore-oriole", "orchard-oriole"],
      },
    },
    {
      heading: "Setting a table for New York orioles",
      paragraphs: [
        "Work from your own region, not the state average. Downstate, food can go out around {south.putOut}. Near Lake Placid or Massena, {north.putOut} is soon enough, and overnight frost will be less trouble.",
      ],
      list: [
        "First fortnight: orange halves, cut side out, plus sugar water at the weaker oriole strength of one part to six [6].",
        "Mid-May, around {peak}: this is the one time to add a little jelly, when the most birds are moving through. Remove it when traffic drops.",
        "June to early August: a few mealworms for parents, and fresh water. Baltimore reports fall from {share05} per 1,000 in May to {share07} in July.",
        "Late August: nectar again. The rate climbs back to {share08} as families and northern migrants move.",
      ],
      after: [
        "If an oriole is still visiting in December, keep going. The Waterman club records a few stragglers at that season, including one in a Rhinebeck yard at the end of February 1992 [3]. General care for feeders is on the [main oriole page](/migration/orioles).",
      ],
    },
    {
      heading: "Native trees for orioles, from Bedford to Buffalo",
      paragraphs: [
        "Elms were the favorite until disease took most of them in the 1960s. Dutchess birds then turned to other big deciduous trees [3]. If you have a tall maple, oak or sycamore, you own the most important thing already.",
        "Bedford Audubon's list of native plants for New York gardens fills in the lower layers. Serviceberry, also called shadbush, gives summer berries and feeds 124 kinds of caterpillar. [Red mulberry](/plants/red-mulberry) draws 59 species of birds to its fruit. The list names orioles among the birds that eat blueberries, and puts them on red maples too, where insects are handy [7].",
      ],
    },
    {
      heading: "Across the New York line",
      paragraphs: [
        "Vermont makes the sharpest contrast: its orioles come later than New York's and are nearly finished before September.",
      ],
      table: {
        caption: "Baltimore Oriole in the states that touch New York",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Nearly gone", "gone"]],
        noteHeader: "How it differs",
        rows: [
          { label: "Pennsylvania", scope: "@pennsylvania", note: "A little earlier at both ends" },
          { label: "New Jersey", scope: "@new-jersey", note: "One day earlier in spring" },
          { label: "Connecticut", scope: "@connecticut", note: "The same day" },
          { label: "Massachusetts", scope: "@massachusetts", note: "Two days later, similar autumn" },
          { label: "Vermont", scope: "@vermont", note: "Shortest season of the five" },
        ],
      },
    },
  ],
  faqHeading: "Orioles in New York: reader questions",
  faq: [
    { question: "Is an oriole in mid-April a mistake?", answer: "Not necessarily, but it is early. Regular first sightings begin around {first}, and Orchard Orioles can precede that by several days." },
    { question: "Where do orioles nest in Manhattan and Brooklyn?", answer: "In the larger parks, according to NYC Bird Alliance [4]. Look up at the ends of long branches after the leaves fall and you may find the empty pouch." },
    { question: "When should the oranges come down?", answer: "Fruit can go once it is ignored, often in June. Nectar is worth keeping until {takeDown} if you can keep it clean." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "J. Vitale and W. H. Schlesinger, Northeastern Naturalist 18(3): Historical Analysis of the Spring Arrival of Migratory Birds to Dutchess County, New York (2011)", url: "https://www.eaglehill.us/NENAonline/articles/NENA-18-3/15-Schlessinger.shtml", accessed: READ },
    { id: 3, label: "S. DeOrsey and B. A. Butler for the Ralph T. Waterman Bird Club: The Birds of Dutchess County (2006), species accounts", url: "https://watermanbirdclub.org/wp-content/uploads/2013/05/BDC-3.pdf", accessed: READ },
    { id: 4, label: "NYC Bird Alliance: Plants for Birds", url: "https://nycbirdalliance.org/our-work/conservation/habitat-protection/plants-for-birds", accessed: READ },
    { id: 5, label: "New York State Department of Environmental Conservation: Hudson River Almanac, April 30 to May 6, 2022", url: "https://content.govdelivery.com/accounts/NYSDEC/bulletins/3176909", accessed: READ },
    { id: 6, label: "National Aviary: How to attract orioles to your yard this spring", url: "https://www.aviary.org/news/how-to-attract-orioles-to-your-yard-this-spring/", accessed: READ },
    { id: 7, label: "Bedford Audubon Society: Native Plants for Habitat Gardening", url: "https://bedfordaudubon.org/?p=4968", accessed: READ },
  ],
};
