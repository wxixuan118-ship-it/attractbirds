import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "american-robin",
  food: "blueberries",
  foodSlug: "blueberries",
  bird: { slug: "american-robin", plural: "robins" },
  keyword: "can robins eat blueberries",
  title: "Can Robins Eat Blueberries? Yes, and They Will Find Yours",
  description: "Can robins eat blueberries? Yes, whole. Farm counts in Michigan, seed studies and a bird's odd trouble with table sugar explain why blueberries suit robins.",
  h1: "Can Robins Eat Blueberries?",
  image: photo("ask-blueberries-american-robin", "American Robin on a twig hung with small red fruit, a sign of the answer to can robins eat blueberries", "An American Robin in a tree full of small red fruit."),
  intro: [
    "Can robins eat blueberries? Yes. Robins swallow blueberries whole, they eat them wild and on farms, and the National Wildlife Federation suggests putting them on a tray feeder for this very bird [1][2]. Of all the fruit in a kitchen this is the closest to what a robin picks for itself. General points, such as frozen or cultivated berries, are covered under [blueberries for birds](/bird-food/blueberries).",
    "The harder question for many gardeners is how to keep some for the pie. That gets its own section below.",
  ],
  sections: [
    {
      heading: "What Michigan blueberry farms show about robins",
      paragraphs: [
        "Researchers at Michigan State University sat beside commercial 'Bluecrop' fields and logged which fruit-eating birds flew in. In ordinary plots, 22.4 percent of the visits they could identify were by robins, second to European starlings at 40.7 percent [3]. Plots with inflatable tube men drew 10.8 percent robins, but total bird activity there was not significantly lower.",
        "When four fields were half sprayed with a bird repellent, only two species were identified on the treated side. One was the robin [3]. A bird that will work through a sprayed row wants the berry.",
      ],
      table: {
        caption: "Robins among identified bird visits to Michigan blueberry plots [3]",
        headers: ["Plot", "Robins", "Most frequent visitor"],
        rows: [
          ["No scare device", "22.4%", "European starling, 40.7%"],
          ["Inflatable tube men", "10.8%", "European starling, 70.9%"],
          ["Unsprayed half, repellent trial", "18.8%", "Northern flicker and tufted titmouse, 25.0% each"],
        ],
      },
    },
    {
      heading: "Verdict: blueberries for robins",
      slot: "verdict",
      paragraphs: [
        "This one rests on records of the bird itself, not on guesswork from its relatives. The farm counts above, stomach records from the federal Biological Survey that put blueberries among the robin's important wild fruits [4], and Penn State's note that robins eat them whole [1] all point the same way.",
      ],
    },
    {
      heading: "The sugar in blueberries is the kind a robin can use",
      paragraphs: [
        "Robins have an unusual limit. Like starlings and other thrush relatives they lack sucrase, the gut enzyme that splits table sugar. In cage tests birds of these families chose glucose and fructose over sucrose and refused strong sucrose solutions [5].",
        "Blueberries, grapes and cherries carry mainly glucose and fructose, with sucrose at very low concentration [5]. So a plain blueberry gives a robin sugar it can absorb at once, while a blueberry rolled in sugar, baked in a muffin or spooned out of pie filling gives it sugar it cannot. That is a better reason than tidiness for serving the fruit plain.",
      ],
    },
    {
      heading: "From bush to lawn: robins plant blueberries too",
      paragraphs: [
        "A highbush berry is about 0.3 to 0.4 inch across and holds a number of tiny seeds [6]. The pulp hurries through: in birds without a crop it seldom stays in the gut more than 20 minutes [6]. The seeds come out in the droppings, usually not far from the parent bush [6].",
        "For lowbush blueberry, the wild kind of Maine barrens, the US Forest Service names the robin and the black bear as the effective long-distance carriers in New England and the Maritimes [7]. If a small blueberry comes up under your power line, you can guess who was sitting there.",
      ],
    },
    {
      heading: "How to offer blueberries to robins",
      paragraphs: ["Fresh or thawed, the preparation takes a minute. The amounts are our suggestion for a yard with a pair or two."],
      list: [
        "Rinse the berries and throw away any with fuzz or a fermented smell.",
        "Leave ordinary berries whole. Halve the giant ones, anything wider than about half an inch.",
        "Use a wide, shallow dish with drainage holes, set on the ground or a low table with open grass around it. Robins do not cling to tube feeders.",
        "Start with a dozen berries in the early morning. Add more only when the dish is empty by noon.",
        "Thaw frozen ones first, so the bird is not warming ice in a cold spell.",
        "Wash the dish every day it is used; blue droppings build up fast.",
      ],
      after: [
        "In July your dish competes with serviceberries, mulberries and the neighbor's cherries. Interest is usually greater in late fall and winter, when robins live largely on fruit [8].",
      ],
    },
    {
      heading: "Keeping enough berries for yourself",
      paragraphs: [
        "Penn State calls netting the most effective protection for small fruit, and for tall highbush plants it recommends a frame with the net hung over it [1]. The frame matters for the bird as well as the berries, because loose mesh lying on a shrub can trap a robin by the foot or wing. Pull it tight, close it at the ground and check it daily.",
        "One old idea still holds: give them something they like better. Federal biologists advised planting wild fruit that ripens at the same time as the crop, and praised mulberry most [4]. A [serviceberry](/plants/canadian-serviceberry) or a [red mulberry](/plants/red-mulberry) at the far end of the yard does that job. Both ripen early, so treat them as a partial decoy and net the bushes anyway.",
      ],
    },
    {
      heading: "When can robins eat blueberries, and when do they need something else?",
      paragraphs: [
        "Adults can have them in any month. The caution concerns the nest. Robins raise their chicks primarily on insects and earthworms [9], and no one should try to replace that with fruit. If you see parents carrying your blueberries away in June, there is no harm in it; just do not make the fruit dish the easiest meal in the yard. An unsprayed, damp patch of lawn is worth more at that stage.",
      ],
    },
  ],
  faqHeading: "More about blueberries and robins",
  faq: [
    { question: "Do robins eat blueberries off the bush?", answer: "Yes, and early. They also knock some down. If your bushes are few, robins can take a large share, since small plantings usually lose more than big ones [1]." },
    { question: "Can robins have dried blueberries?", answer: "Only unsweetened ones, soaked until soft. Most dried blueberries in shops are sugared, often with sucrose, which robins digest badly [5]. [Raisins for robins](/bird-food/raisins/american-robin) explains the soaking." },
    { question: "Will blueberries stain or hurt a young robin?", answer: "Stains, yes. A fledgling following its parents can manage a small soft berry. A chick that is still naked or half feathered should be left to its parents, or taken to a licensed wildlife rehabilitator if it is hurt." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Robins eat blueberries whole, both wild and cultivated, and the fruit's sugars are ones they can digest.",
    preparation: "Plain, rinsed, ripe; thawed if frozen, with the largest berries halved. Never sugared or baked.",
    amount: "About a dozen berries a day for a pair, as an extra beside worms and wild fruit.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["strawberries", "grapes", "raisins"],
  sources: [
    { id: 1, label: "Penn State Extension: Controlling Birds on Fruit Crops (2005)", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 2, label: "National Wildlife Federation blog: Bird of the Week, American Robin", url: "https://blog.nwf.org/?p=17007", accessed: READ },
    { id: 3, label: "Lindell, Hannay and Hawes: Bird Management in Blueberries and Grapes, Agronomy 8 (2018)", url: "https://doi.org/10.3390/agronomy8120295", accessed: READ },
    { id: 4, label: "F. E. L. Beal, USDA Farmers' Bulletin 630: Some Common Birds Useful to the Farmer (1926 edition), Project Gutenberg", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 5, label: "Martinez del Rio, Avery and Brugger: Sucrose as a Feeding Deterrent for Fruit-Eating Birds (1995), abstract, USDA National Wildlife Research Center", url: "https://digitalcommons.unl.edu/nwrcrepellants/13", accessed: READ },
    { id: 6, label: "US Forest Service, Fire Effects Information System: Vaccinium corymbosum (highbush blueberry)", url: "https://www.fs.usda.gov/database/feis/plants/shrub/vaccor/all.html", accessed: READ },
    { id: 7, label: "US Forest Service, Fire Effects Information System: Vaccinium angustifolium (lowbush blueberry)", url: "https://www.fs.usda.gov/database/feis/plants/shrub/vacang/all.html", accessed: READ },
    { id: 8, label: "Georgia DNR: Out My Backdoor, Winter Robins", url: "https://georgiawildlife.com/out-my-backdoor-winter-robins", accessed: READ },
    { id: 9, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
  ],
};
