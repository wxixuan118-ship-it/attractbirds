import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "blueberries",
  food: "blueberries",
  foodSlug: "blueberries",
  keyword: "can birds eat blueberries",
  title: "Can Birds Eat Blueberries? Fresh, Frozen or on the Bush",
  description: "Can birds eat blueberries? Yes, whole and raw. See which backyard birds take them, how to serve frozen berries in winter, and how to share a bush.",
  h1: "Can Birds Eat Blueberries?",
  image: photo("food-blueberries", "Two cupped hands full of fresh blueberries, for readers asking can birds eat blueberries", "A handful of freshly picked blueberries."),
  intro: [
    "Can birds eat blueberries? Yes, and of all the fruit in your refrigerator this is the one that needs the least preparation: rinse it, put it in a dish, done. The berries are safe raw, they are a native food in eastern North America, and the main catch is the price. Our overview of [what to feed birds](/bird-food) covers cheaper everyday choices.",
    "Nobody has to wonder whether birds like them. Farmers spend a good deal of money on keeping birds out.",
  ],
  sections: [
    {
      heading: "What blueberry growers know about birds",
      paragraphs: [
        "When researchers surveyed blueberry growers in 1992, 49 replies came back from 16 states and provinces. Starlings, robins and grackles caused the most concern overall, and growers in Florida, Georgia, Texas and Washington added the Cedar Waxwing. One limited check of early berries in Florida put the loss between 17 and 75 percent, mostly to waxwings [1]. Oregon State University reckons growers lose about 10 to 20 percent of their blueberries to birds, damage worth an estimated $11.2 million in 2013 [2].",
        "Those are complaints from a farmer's point of view. Read from yours, they are the strongest evidence you could ask for that wild birds eat this fruit by choice and in quantity. Birds recorded at blueberry bushes include:",
      ],
      list: [
        "Frequent visitors in northern New England: American Robin, Blue Jay, Cedar Waxwing, European Starling, grackles and Gray Catbird [3].",
        "Less regular there: Wild Turkey, northern (Baltimore) oriole, Scarlet Tanager, Red-winged Blackbird and thrushes [3].",
        "Also on NC State University's list for the plant: [Eastern Bluebird](/birds/eastern-bluebird), Northern Mockingbird, Brown Thrasher, towhees and Northern Cardinal [4].",
      ],
      after: ["You can often tell who has been in. Robins and grackles take berries whole [5], while a waxwing may leave a V-shaped beak mark in fruit it fails to pull off [1]. House Finches start at the top of the bush and peck one berry after another, spoiling many [5]."],
    },
    { heading: "Verdict: blueberries for wild birds", slot: "verdict", paragraphs: ["Evidence does not get much better than this for a kitchen food, because the records concern wild American species eating this very fruit. What we could not find is official advice on quantity, so the portion below is our own modest suggestion."] },
    {
      heading: "Fresh, frozen, dried or baked?",
      paragraphs: ["The berry is fine in two of its supermarket forms and gets steadily worse after that. Check the ingredient line: it should read \"blueberries\" and stop."],
      table: {
        caption: "Blueberry products judged as bird food",
        headers: ["Form", "Offer it?", "What to do"],
        rows: [
          ["Fresh", "Yes", "Rinse. Soft or wrinkled berries are fine, furry ones are not"],
          ["Frozen, unsweetened", "Yes", "Thaw in a sieve until no ice is left in the middle, then serve"],
          ["Dried", "Only if unsweetened", "Soak overnight in plain water and drain"],
          ["Canned in syrup or pie filling", "No", "Added sugar, and sticky on feathers"],
          ["Muffins and pancakes", "No", "A little fruit in a lot of flour, sugar and salt"],
        ],
      },
      after: [
        "Frozen fruit has the backing of the University of Arkansas, whose extension service lists frozen berries among the things that may draw birds in winter and spring [6]. A bag of small \"wild\" berries stretches further than a clamshell of jumbo ones, and the size is easier on a small beak.",
      ],
    },
    {
      heading: "Can birds eat blueberries whole?",
      paragraphs: [
        "Thrushes, jays and starlings can, and do. We found no warning about choking on blueberries from any wildlife body. If chickadees, wrens or finches are the birds you hope to help, squash a few berries with a fork so the pulp is exposed. Very large cultivated berries can be cut in half for the same reason.",
      ],
    },
    {
      heading: "Where to put the dish",
      paragraphs: [
        "Use a shallow saucer with a rim so the berries do not roll. Project FeederWatch names mockingbirds, catbirds, bluebirds, robins and waxwings as the likeliest fruit customers [7]. Most of them feed low or like cover close by, so set the dish on a stump, a low table or a railing a few steps from shrubs. Berries on a patio get stepped on and leave purple stains, as will the droppings. Keep the dish off pale decking.",
        "Begin with a dozen berries in the early morning. Once birds have found them, a small handful a day is plenty. Take away anything left by nightfall and wash the saucer, since some molds on fruit make toxins that can hurt birds [7].",
        "Bluebirds may need help noticing. If yours already come to mealworms, scatter four or five berries among the worms for a week. Our notes on [attracting bluebirds](/how-to-attract/bluebirds) explain the rest of the setup.",
      ],
    },
    {
      heading: "Plant blueberries and let birds pick their own",
      paragraphs: [
        "A bush does this job better than a saucer ever will. Highbush blueberry is native to eastern North America, reaches 6 to 12 feet, and feeds bees in spring and songbirds in summer. It wants acid soil, with a pH near 5.0. By mixing early, middle and late varieties, you can have fruit from June to the middle of September [4].",
        "To share the crop, net one bush for your kitchen and leave its neighbor open. Build a simple frame and hang the net from it, as growers do with highbush plants, instead of draping it over the branches; seven or eight feet is the usual height [3]. Check it every day for trapped birds. If your soil is not acid, a [serviceberry](/plants/canadian-serviceberry) is an easier source of early fruit.",
      ],
    },
  ],
  faqHeading: "Blueberry questions",
  faq: [
    { question: "Do hummingbirds eat blueberries?", answer: "No source we read lists them. Hummingbirds live on nectar and tiny insects, so a feeder of plain sugar water is the right offer." },
    { question: "Can I give blueberries to a baby bird I found?", answer: "Please don't. Young robins, for example, are fed mainly insects and earthworms by their parents [8]. Ring a licensed wildlife rehabilitator before giving any food." },
    { question: "Are blueberries a safe choice if I have a dog?", answer: "They avoid the kidney problem tied to [grapes](/bird-food/grapes) and raisins, which makes them a sensible swap in a yard with a dog. Your veterinarian can advise on amounts for the dog itself." },
    { question: "Why did the birds strip my bush before the fruit was ripe?", answer: "New England growers see trouble begin as soon as the first berries turn blue, and turkeys will even eat green ones off the ground [3]. Have the net up before any color shows." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Blueberries are safe for wild birds raw and whole, and robins, waxwings, jays, catbirds and bluebirds all eat them.",
    preparation: "Rinse and serve in a rimmed dish. Thaw frozen berries. Mash a few for small birds.",
    amount: "A dozen to start, then up to a small handful a day.",
    evidence: "Species-level",
    sourceIds: [1, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["strawberries", "grapes", "apples", "raisins"],
  sources: [
    { id: 1, label: "USDA APHIS, Wildlife Damage Management Technical Series: Cedar Waxwings", url: "https://usbiotechnologyregulation.mrp.usda.gov/sites/default/files/Cedar-Waxwings.pdf", accessed: READ },
    { id: 2, label: "Oregon State University Extension: Nonlethal Bird Deterrent Strategies (EM 9286)", url: "https://extension.oregonstate.edu/sites/default/files/documents/em9286.pdf", accessed: READ },
    { id: 3, label: "University of New Hampshire Cooperative Extension: Bird Damage Prevention for Northern New England Fruit Growers", url: "https://extension.unh.edu/resources/files/Resource001797_Rep2514.pdf", accessed: READ },
    { id: 4, label: "NC State Extension Plant Toolbox: Vaccinium corymbosum", url: "https://plants.ces.ncsu.edu/plants/vaccinium-corymbosum/", accessed: READ },
    { id: 5, label: "Penn State Extension: Controlling Birds on Fruit Crops", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 6, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 7, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 8, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
  ],
};
