import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "bananas",
  food: "bananas",
  foodSlug: "bananas",
  keyword: "can birds eat bananas",
  title: "Can Birds Eat Bananas? A Use for the Black Ones",
  description: "Can birds eat bananas? Yes, ripe and opened up. Use them on a spring tray for orioles and tanagers, or in a mesh bag that breeds fruit flies for hummingbirds.",
  h1: "Can Birds Eat Bananas?",
  image: photo("food-bananas", "Two ripe yellow bananas, for readers asking can birds eat bananas", "Two ripe bananas."),
  intro: [
    "Can birds eat bananas? Yes, soft ripe banana is safe for wild birds as an occasional treat, and the spotted fruit nobody in the house wants is the best kind to use. Minnesota's Department of Natural Resources recommends overripe bananas on spring tray feeders [1]. They are a specialty item, though, so set up the basics from our guide to [what to feed birds](/bird-food) first.",
    "There is also a second way to use a banana outdoors, and it feeds birds that will never touch the fruit. It involves a mesh bag and a cloud of tiny flies.",
  ],
  sections: [
    {
      heading: "Trick one: the split banana in warbler season",
      paragraphs: [
        "Cut a ripe banana lengthwise, or peel back one side, and lay it on an open tray. That is the agency's whole recipe, aimed at spring and early summer and above all at the weeks when warblers are passing through. The visitors it has in mind are Tennessee Warbler, Summer Tanager and the northern, or Baltimore, oriole [2].",
        "Why those three? Each spends the winter in warmer country and has a taste for sweet things. The Tennessee Warbler, for one, lives on nectar and berries in the tropics and sips the juice of grapes [3]. A cold May morning with few insects flying is when such birds are most likely to accept a substitute.",
        "The guidance wants the tray in place by the first of May in Minnesota [1]. In the Gulf States migrants arrive weeks earlier, so watch for the first oriole reports in your county and set the fruit out then.",
      ],
    },
    {
      heading: "Trick two: can birds eat bananas by way of fruit flies?",
      paragraphs: [
        "Hummingbirds have no use for the pulp. They need insects, and an old banana grows them. Put several overripe ones in a mesh produce bag and hang it near the sugar-water feeder. Fruit flies soon settle in, and the hummingbirds move between the feeder and the \"banana bag,\" picking off flies for protein [2].",
        "The idea stands on firm biology. Arizona State University's teaching site says hummingbirds are agile enough to catch fruit flies in midair and that one bird may take hundreds in a day [4]. Audubon Rockies counts fruit flies among the prey a female Broad-tailed Hummingbird brings to her chicks, which need insect protein to build bone and grow feathers [5].",
      ],
      list: [
        "Use two or three bananas that are already black. An onion or citrus bag has the right mesh.",
        "Hang it in shade, several feet from doors and from any table where you eat.",
        "Give it three or four days. Shake the bag gently and you should see flies rise.",
        "Swap the fruit when it dries to a husk, and drop the old batch in the compost.",
        "Take it down if bears, raccoons or hornets start visiting.",
      ],
      after: ["Never mash banana into the nectar itself. A hummingbird feeder should hold plain sugar and water, nothing else."],
    },
    { heading: "Bananas for birds: the verdict", slot: "verdict", paragraphs: ["We mark the evidence as general advice because the state agency calls its three species potential visitors. It does not publish a count. We found no warning against ripe banana from a wildlife or veterinary source, and no study of it at American feeders either."] },
    {
      heading: "From green to black: which banana to put out",
      paragraphs: ["Sugar and softness both rise as a banana ages, and a bird's bill needs the softness. Here is how we would sort the fruit bowl:"],
      table: {
        caption: "Ripeness guide for feeding bananas",
        headers: ["Stage", "For the tray", "For the fly bag"],
        rows: [
          ["Green or firm yellow", "Too hard. Wait a few days", "No"],
          ["Yellow with brown spots", "Good. Split lengthwise", "Not yet"],
          ["Brown and soft inside", "Best. Serve in its skin and remove by evening", "Yes"],
          ["Black, leaking, smells sweet", "Messy but edible for a few hours", "Ideal"],
          ["Gray or green fuzz", "Throw away", "Throw away"],
          ["Frozen, then thawed", "Fine once fully soft", "Yes"],
        ],
      },
      after: ["Fuzz is the stage to fear. Some molds that grow on fruit produce toxins that harm birds [6]."],
    },
    {
      heading: "How much banana is enough?",
      paragraphs: [
        "Half a banana covers a morning for most yards. It is a sugary fruit: among 37 kinds sold in Thai markets, ripe banana came out highest, with 20.3 grams of sugar in every 100 grams, more than four times the figure for strawberries [7]. That makes it quick fuel for a tired migrant and a poor daily diet. Birds feeding nestlings need insects far more, and mealworms or a shrub full of caterpillars will serve them better.",
        "Sweet mush also draws wasps. University of Arkansas extension staff point to ants and wasps as the usual competitors at any warm-weather fruit tray [8]. One guest may be pleased about that. Bees and wasps are a regular part of the Summer Tanager's diet [9].",
      ],
    },
    {
      heading: "Peels, chips, bread and other banana leftovers",
      paragraphs: [
        "The skin is a holder, not a food. Leave it on while the birds eat and compost it afterward. Banana chips are hard and often sweetened, so keep them for yourself. Banana bread belongs with other baked goods: it fills a bird without giving it much, as our page on [bread for birds](/bird-food/bread) explains. Check cakes and muffins for chocolate, which is [harmful to birds](/bird-food/chocolate).",
        "If the tray is ignored for a week in good migration weather, try [orange halves](/bird-food/oranges) in the same spot. They are brighter, they last longer, and more kinds of birds have been recorded at them.",
      ],
    },
  ],
  faqHeading: "Banana questions",
  faq: [
    { question: "Will a banana bag make hummingbirds sick?", answer: "We found no report of that. The birds take live flies and leave the fruit. Keep the bag a few feet from the nectar so ants and wasps are not led from one to the other." },
    { question: "Can robins and blue jays have banana?", answer: "It would not hurt them. State feeding advice suggests apple halves for both [2], and that is the surer bet." },
    { question: "Do birds peel bananas?", answer: "The small birds at a garden feeder cannot be expected to. Open the skin for them along its full length, so that several can feed at once." },
    { question: "Is banana safe for a pet bird?", answer: "This page is about wild birds. Portions for a parrot or canary depend on the rest of its diet, so put that question to an avian veterinarian." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Ripe banana is safe for wild birds as a spring treat, and old bananas can raise fruit flies for hummingbirds.",
    preparation: "Split a soft banana lengthwise in its skin on a tray, or hang black ones in a mesh bag.",
    amount: "Half a banana in the morning, removed by evening.",
    evidence: "General advice",
    sourceIds: [1, 2],
    reviewedAt: null,
  },
  relatedFoods: ["oranges", "strawberries", "grapes", "bread"],
  sources: [
    { id: 1, label: "Minnesota Department of Natural Resources: Spring bird feeding tips", url: "https://www.dnr.state.mn.us/birdfeeding/spring.html", accessed: READ },
    { id: 2, label: "Minnesota Department of Natural Resources: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Tennessee Warbler", url: "https://www.audubon.org/field-guide/bird/tennessee-warbler", accessed: READ },
    { id: 4, label: "Arizona State University, Ask A Biologist: Hummingbird foraging", url: "https://askabiologist.asu.edu/hummingbird-foraging", accessed: READ },
    { id: 5, label: "Audubon Rockies: What Do Hummingbirds Really Eat in Colorado, Utah, and Wyoming?", url: "https://www.audubon.org/rockies/news/what-do-hummingbirds-really-eat-colorado-utah-and-wyoming", accessed: READ },
    { id: 6, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 7, label: "International Journal of Food Sciences and Nutrition: Sugar profiles and dietary fiber contents of fruits in Thailand markets (2009), abstract", url: "https://europepmc.org/article/MED/19255919", accessed: READ },
    { id: 8, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 9, label: "Audubon Field Guide: Summer Tanager", url: "https://www.audubon.org/field-guide/bird/summer-tanager", accessed: READ },
  ],
};
