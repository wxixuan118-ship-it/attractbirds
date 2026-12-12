import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "strawberries",
  food: "strawberries",
  foodSlug: "strawberries",
  keyword: "can birds eat strawberries",
  title: "Can Birds Eat Strawberries? Tops, Seeds and Garden Rows",
  description: "Can birds eat strawberries? Yes, cut small and served fresh. Which birds raid the patch, whether the green tops matter, and how to protect your own row.",
  h1: "Can Birds Eat Strawberries?",
  image: photo("food-strawberries", "A metal bowl of ripe strawberries, for readers asking can birds eat strawberries", "Ripe strawberries with their green caps on."),
  intro: [
    "Can birds eat strawberries? Yes. Gardeners in June would say the harder task is stopping them: robins, blackbirds and waxwings all feed on ripe strawberries, and the fruit is safe for them raw, seeds included. For the feeder, the soft berries at the bottom of the box are ideal once cut up, and they fit in beside the staples in our guide to [what to feed birds](/bird-food).",
    "Two questions follow. How do you serve a fruit that turns to mush in an afternoon, and how do you keep some for yourself?",
  ],
  sections: [
    {
      heading: "A wild berry first, a supermarket berry second",
      paragraphs: [
        "Wild strawberry, Fragaria virginiana, is native from Newfoundland and Alberta south to Georgia and Oklahoma [1]. It is also one of the two parents of the garden strawberry. Missouri's conservation department calls it a valuable food for a long list of animals, with box turtles and birds among those that eat the fruit [2]. So the flavor is nothing new to an American bird. The size is.",
      ],
      table: {
        caption: "The strawberry birds evolved with and the one in your kitchen",
        headers: ["", "Wild strawberry", "Store or garden strawberry"],
        rows: [
          ["Width of the fruit", "About half an inch [2]", "Commonly an inch or more"],
          ["When it is ripe", "June and July in Missouri [2]", "All year in stores"],
          ["Where a bird meets it", "At ankle height in fields and wood edges [2]", "Rows on the ground, or your dish"],
          ["What a small bird can do with it", "Pick it and go", "Peck at it, unless you cut it"],
        ],
      },
    },
    { heading: "Verdict on strawberries", slot: "verdict", paragraphs: ["We rate the evidence as species-level because agricultural extension services name the birds that eat the crop. Feeder advice is thinner: the RSPCA approves soft fruit for garden birds without mentioning strawberries [3], and the serving sizes here are ours."] },
    {
      heading: "Who comes to a strawberry patch",
      paragraphs: ["Reports from fruit growers agree on the main names and differ by region:"],
      list: [
        "Kentucky: blackbirds and [robins](/birds/american-robin), which hurt the crop by pecking into the fruit [4].",
        "Northern New England: Cedar Waxwings and Wild Turkeys most of all. The waxwings go on eating while pickers work a few rows away [5].",
        "The Midwest: robins, starlings, finches, orioles and waxwings have been watched feeding in ripening fruit crops, a group that includes strawberries [6].",
      ],
      after: [
        "The plant's habit shapes the guest list. A strawberry field is low and open, and the New Hampshire specialist who wrote the regional guide thinks that probably decides which species turn up [5]. At home that points to the same choice: serve strawberries low, for birds that walk, and not in a hanging feeder.",
      ],
    },
    {
      heading: "Can birds eat strawberries with the green tops and seeds?",
      paragraphs: [
        "The seeds are the tiny grains on the outside, and a bird cannot avoid them. The green cap is harmless as far as we can tell: North Carolina's plant database lists wild strawberry as non-toxic to dogs, cats and horses, although it gives no rating for birds [1]. Most birds peck the flesh and leave the cap. Twist it off if you want a tidy dish, or leave it on so that you have something to pick up by.",
        "Rinsing is worth the ten seconds, as you would do for yourself. Cut off any gray fuzz along with the whole soft area around it, or better, throw that berry away. Gray mold is one of the common strawberry diseases [1], and Project FeederWatch warns that certain fruit molds produce toxins harmful to birds [7].",
      ],
    },
    {
      heading: "Serving strawberries in five minutes",
      ordered: true,
      paragraphs: ["Think of it as a breakfast dish that gets cleared away by lunch."],
      list: [
        "Choose two or three ripe berries. Overripe is welcome, moldy is not.",
        "Slice them into pieces around a quarter inch thick, or mash one lightly for wrens and warblers.",
        "Spread the slices on a saucer or a flat stone in the shade, within a short flight of cover.",
        "Set it out soon after sunrise. Ohio State's extension notes that birds in fruit crops begin feeding about half an hour before the sun comes up [6].",
        "Collect the leftovers at midday, rinse the saucer and let it dry.",
      ],
      after: [
        "Frozen strawberries work if they are unsweetened and fully thawed. Skip jam, strawberry yogurt, shortcake and chocolate-dipped fruit. The last of those is dangerous for the reasons on our [chocolate page](/bird-food/chocolate).",
      ],
    },
    {
      heading: "A light snack, not a meal",
      paragraphs: [
        "Strawberries taste sweeter than they are. In a laboratory comparison of 37 fruits sold in Thailand, they had the least sugar of all, 4.5 grams in 100, against 20.3 grams for a ripe banana [8]. A cold or migrating bird gets more energy from [grapes](/bird-food/grapes) or bananas, and far more from sunflower seed. Offer strawberries in summer for the pleasure of watching, not as winter fuel.",
      ],
    },
    {
      heading: "Keeping your share of the crop",
      paragraphs: [
        "A Washington State University leaflet for home gardeners weighs up the options. Netting does a good job on small plots if the mesh is a quarter inch or finer, the edges are fastened to the soil, and the net hangs clear of the leaves. Laid flat, it lets birds walk on top and pick through it [9]. Reflective tape can help in bigger plantings, but it has to be watched, repaired and replaced after about six weeks of sun [9].",
        "Cover the row when the first fruits blush, since that is when trouble starts [5]. Check the net morning and evening so that no bird or snake is trapped. Then leave the last plants in the row open. An uncovered corner gives the robins a share without a fight, and the small late berries are the ones you will miss least.",
      ],
    },
  ],
  faqHeading: "Strawberry questions",
  faq: [
    { question: "Will a dish of strawberries stop birds raiding my garden?", answer: "Do not rely on it. A dish may simply teach them the address. Ohio State says it is difficult to stop birds once they have begun feeding on a crop [6], so put the net up first and the dish out second." },
    { question: "Do orioles like strawberries?", answer: "They are among the birds seen in Midwestern fruit crops [6]. Orange halves are the better known lure in spring, and our page on [oranges](/bird-food/oranges) covers those." },
    { question: "Are strawberry leaves safe for birds?", answer: "We found nothing that suggests harm. Few birds bother with them, although turkeys scratch through the straw around the plants in winter [5]." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Fresh strawberries are safe for wild birds, seeds and all, and robins, blackbirds and waxwings eat them freely.",
    preparation: "Rinse, slice thinly or mash, and serve low in the shade. Nothing moldy or sweetened.",
    amount: "Two or three berries at a time, collected after a few hours.",
    evidence: "Species-level",
    sourceIds: [4, 5, 6],
    reviewedAt: null,
  },
  relatedFoods: ["blueberries", "grapes", "watermelon", "bananas"],
  sources: [
    { id: 1, label: "NC State Extension Plant Toolbox: Fragaria virginiana", url: "https://plants.ces.ncsu.edu/plants/fragaria-virginiana/", accessed: READ },
    { id: 2, label: "Missouri Department of Conservation Field Guide: Wild Strawberry", url: "https://mdc.mo.gov/discover-nature/field-guide/wild-strawberry", accessed: READ },
    { id: 3, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 4, label: "University of Kentucky Fruit Scouting Guide: Bird Damage in Strawberries", url: "https://fruitscout.mgcafe.uky.edu/bird-damage-strawberries", accessed: READ },
    { id: 5, label: "University of New Hampshire Cooperative Extension: Bird Damage Prevention for Northern New England Fruit Growers", url: "https://extension.unh.edu/resources/files/Resource001797_Rep2514.pdf", accessed: READ },
    { id: 6, label: "Ohio State University Extension: Protecting Berries From Birds", url: "https://u.osu.edu/bhanr/tag/birds", accessed: READ },
    { id: 7, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 8, label: "International Journal of Food Sciences and Nutrition: Sugar profiles and dietary fiber contents of fruits in Thailand markets (2009), abstract", url: "https://europepmc.org/article/MED/19255919", accessed: READ },
    { id: 9, label: "Washington State University Extension: Protecting Strawberries from Birds", url: "https://wpcdn.web.wsu.edu/wp-extension/uploads/sites/2056/2023/05/Protecting-Strawberries-from-Birds.pdf", accessed: READ },
  ],
};
