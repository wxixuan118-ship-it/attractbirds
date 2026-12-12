import type { MigrationContent } from "../types";
import { GBIF, READ, photo } from "./_shared";

export const newYork: MigrationContent = {
  state: "new-york",
  keyword: "hummingbirds arrive in New York",
  title: "When Do Hummingbirds Arrive in New York? NYC to Adirondacks",
  description: "Hummingbirds arrive in New York about {arrive}: {south.arrive} around the city and Long Island, {north.arrive} in the Adirondacks. Fall dates, flowers and feeder tips.",
  h1: "When Do Hummingbirds Arrive in New York?",
  image: photo("new-york-hummingbird", "Ruby-throated Hummingbird drinking from jewelweed in Brooklyn Heights, long after hummingbirds arrive in New York in spring", "Jewelweed in Brooklyn Heights, September 16."),
  intro: [
    "Hummingbirds arrive in New York in the last week of April. Around the five boroughs and Long Island the date to circle is {south.arrive}, for the state taken whole it is {arrive}, and in the Adirondacks and the St. Lawrence Valley it is {north.arrive}. The rest of the Northeast is in the [table of hummingbird arrivals in all 50 states](/migration/hummingbirds).",
    "That order reverses in fall. The north country is finished by {north.gone}, two weeks ahead of the coast. Our numbers draw on {records} Ruby-throated Hummingbird observations made by New Yorkers from 2021 through 2025 [1]; the route from sighting to date is the subject of [our bird migration dates page](/migration).",
  ],
  facts: [
    { label: "City and Long Island", value: "{south.arrive}" },
    { label: "Whole state", value: "{arrive}" },
    { label: "Adirondacks", value: "{north.arrive}" },
    { label: "Final departures", value: "{gone}" },
  ],
  sections: [
    {
      heading: "Hummingbirds arrive in New York at sea level first",
      paragraphs: [
        "South of 41.3°N, roughly the Bear Mountain Bridge, early individuals are found from {south.first}. The Hudson then acts as the obvious route inland. Scenic Hudson, writing for valley residents, suggests watching from the middle or end of April [2], and that fits a river corridor lying between our coastal and statewide figures.",
        "North of 43.5°N the wait is longer. At Jenny Lake, in the hills of northern Saratoga County, a bander who began ringing Ruby-throats in 1973 has found males outnumbering females when the birds first come in May; by the rest of the season the balance tips the other way [3]. He also watched his birds live through a late snowstorm in mid-May 2002, with temperatures in the twenties [3].",
      ],
      table: {
        caption: "New York's two extremes",
        rowHeader: "Where",
        columns: [["Earliest regulars", "first"], ["Arrival", "arrive"], ["Most observed", "peak"], ["Final departures", "gone"]],
        noteHeader: "Takes in",
        rows: [
          { label: "Downstate", scope: "south", note: "New York City, Long Island, Westchester, Rockland" },
          { label: "North country", scope: "north", note: "Lake Placid, Plattsburgh, Watertown, the St. Lawrence shore" },
        ],
      },
    },
    {
      heading: "A city peak in September",
      paragraphs: [
        "Something odd happens to the timing of the crowds. Upstate, observations are densest around {north.peak}. Downstate that moment waits until {south.peak}, more than three weeks later, when the breeding season is long over.",
        "Birds in transit are the likely reason. The National Park Service calls Fire Island one of the region's best birding sites during spring and fall passage, set as it is on the Atlantic flyway [4]. So a Brooklyn window box full of blossoms can be busier in the middle of September than it was all summer.",
      ],
      curve: {
        title: "Ruby-throated Hummingbird in New York State by day of year",
        alt: "Line graph of hummingbirds in New York: absent until the third week of April, climbing through May and July, highest at the end of August, absent again by early October",
        caption: "Observations per 1,000 bird observations statewide; mean of five years, smoothed by week.",
        species: ["ruby-throated-hummingbird"],
      },
    },
    {
      heading: "Were recent springs earlier or later?",
      paragraphs: [
        "The first regulars hardly budge. In five years they were noted no sooner than {first.earliest} and no later than {first.latest}, a spread of {days first.earliest first.latest} days for an entire state. The following wave is looser, and 2023 again was the laggard at both ends of the season.",
      ],
      table: {
        caption: "New York State, 2021 to 2025",
        rowHeader: "Year",
        columns: [["Earliest regulars", "first"], ["Arrival", "arrive"], ["Most observed", "peak"], ["Final departures", "gone"]],
        noteHeader: "Verdict",
        rows: [
          { label: "2021", scope: "2021", note: "Crowds at their earliest" },
          { label: "2022", scope: "2022", note: "Nothing unusual" },
          { label: "2023", scope: "2023", note: "Nearly two weeks slower to finish than the median" },
          { label: "2024", scope: "2024", note: "Shortest stay" },
          { label: "2025", scope: "2025", note: "Soonest arrival" },
        ],
      },
    },
    {
      heading: "The same bird at the same feeder",
      paragraphs: [
        "New York has good evidence that individual hummingbirds come home. At Jenny Lake a female banded in July 2001 was caught again in every one of the next eight years. At Schroon Lake another, ringed in 2012, returned until June 2020 and earned the nickname The Old Lady of Schroon Lake at nine years of age [3].",
        "The same banding sessions show how badly we count by eye. One Schroon Lake host guessed that his ten feeders served about 20 birds; three and a half hours with a trap produced 86 [3].",
        "The population seems healthy as well. Between the state's first breeding bird atlas and its second, the share of survey blocks with Ruby-throats rose by 21 percent [5].",
        "Getting back takes careful budgeting. Erich Eberts, who wrote his doctoral thesis on the subject, told Scenic Hudson that in summer a Ruby-throat stays lean and slips into torpor, a nightly energy-saving state, only when its fat falls to about five percent. During migration it does so with around thirty percent still in hand, to protect the reserve [2].",
      ],
    },
    {
      heading: "Flowers from the Battery to the High Peaks",
      paragraphs: [
        "Scenic Hudson's experts are blunt about priorities: native flowers come first, and a feeder is a supplement that helps most during migration. They name wild columbine, cardinal flower and bee balm [2]. Fitted to New York's dates, that gives three jobs to fill.",
      ],
      list: [
        "Opening act: columbine, a spring bloomer whose spurred flowers feed both hummingbirds and bumblebees [6].",
        "Nesting months: bee balm, native to New York and in flower from summer toward fall [7].",
        "Going-away party: jewelweed and cardinal flower. Jewelweed blooms June to September and is noted for feeding Ruby-throats late in that span [8].",
      ],
      after: [
        "Our picture was taken in Brooklyn, not the backcountry, which makes the point that a few square feet of jewelweed will do. July is when Northeastern gardens reach full bloom, and the Park Service notes that a Ruby-throat can then take in twice its own weight in a day [9].",
      ],
    },
    {
      heading: "Feeder advice, downstate and upstate",
      paragraphs: [
        "For Queens or Suffolk County, fill up by {south.putOut} and keep going to {south.takeDown}; the September traffic is the whole point. For Saranac Lake, {north.putOut} to {north.takeDown} covers everybody. If you keep a camp up there, take the bottle with you when you close it.",
        "Four parts water to one of sugar is all they need. How we arrived at the two-week margins, and what to do about mold, wasps and stragglers, is set out in the [hummingbird feeder care section](/migration/hummingbirds).",
      ],
    },
    {
      heading: "Timetable for the Northeast",
      paragraphs: [
        "New York borders five states. The coast and the Pennsylvania valleys lead it; New England's interior trails.",
      ],
      table: {
        caption: "Arrival in states bordering New York",
        rowHeader: "State",
        columns: [["Arrival", "arrive"], ["Final departures", "gone"]],
        noteHeader: "Order",
        rows: [
          { label: "New Jersey", scope: "@new-jersey", note: "First, by nine days" },
          { label: "Pennsylvania", scope: "@pennsylvania", note: "Second" },
          { label: "Connecticut", scope: "@connecticut", note: "Third, close to downstate's date" },
          { label: "Massachusetts", scope: "@massachusetts", note: "Level with New York" },
          { label: "Vermont", scope: "@vermont", note: "Last, matching the Adirondacks" },
        ],
      },
    },
  ],
  faqHeading: "New Yorkers ask",
  faq: [
    { question: "Can you see hummingbirds in New York City?", answer: "Yes, from late April and especially in September. {south.records} of the observations behind this page come from the city, Long Island and the lower Hudson [1]." },
    { question: "When do hummingbirds leave the Adirondacks?", answer: "Early. Numbers are falling by {north.leaving} and regular observations end near {north.gone}." },
    { question: "Do hummingbirds that leave New York cross the Gulf in one flight?", answer: "Perhaps fewer than people think. An ornithologist interviewed by Scenic Hudson calls it a common misconception and says studies found young birds following the coast [2]." },
  ],
  sources: [
    GBIF(1),
    { id: 2, label: "Scenic Hudson: Up Close With New York's Only Resident Hummingbird", url: "https://www.scenichudson.org/viewfinder/flightwatch-up-close-with-new-yorks-only-resident-hummingbird/", accessed: READ },
    { id: 3, label: "Adirondack Life: Small Wonders (December 2021)", url: "https://www.adirondacklife.com/2021/12/08/small-wonders/", accessed: READ },
    { id: 4, label: "National Park Service, Fire Island National Seashore: Birds", url: "https://www.nps.gov/fiis/learn/nature/birds.htm", accessed: READ },
    { id: 5, label: "Vermont Center for Ecostudies, Second Atlas of Breeding Birds: Ruby-throated Hummingbird (reporting McGowan and Corwin 2008 for New York)", url: "https://media.vtecostudies.org/wp-content/uploads/2026/08/03141955/Ruby_throated_Hummingbird_vbba2.pdf", accessed: READ },
    { id: 6, label: "NC State Extension Plant Toolbox: Aquilegia canadensis", url: "https://plants.ces.ncsu.edu/plants/aquilegia-canadensis/", accessed: READ },
    { id: 7, label: "NC State Extension Plant Toolbox: Monarda didyma", url: "https://plants.ces.ncsu.edu/plants/monarda-didyma/", accessed: READ },
    { id: 8, label: "NC State Extension Plant Toolbox: Impatiens capensis", url: "https://plants.ces.ncsu.edu/plants/impatiens-capensis/", accessed: READ },
    { id: 9, label: "National Park Service, Northeast Temperate Network: Species Spotlight, Ruby-throated Hummingbird", url: "https://home.nps.gov/articles/netn-species-spotlight-ruby-throated-hummingbird.htm", accessed: READ },
  ],
};
