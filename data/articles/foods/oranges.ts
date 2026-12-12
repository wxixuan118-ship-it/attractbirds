import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "oranges",
  food: "oranges",
  foodSlug: "oranges",
  keyword: "can birds eat oranges",
  title: "Can Birds Eat Oranges? Orioles, Tanagers and Peel",
  description: "Can birds eat oranges? Yes, cut in half so they can reach the pulp. When to hang them, which birds come besides orioles, and why whole oranges fail.",
  h1: "Can Birds Eat Oranges?",
  image: photo("food-oranges", "An orange with a wedge cut away to show the pulp, for readers asking can birds eat oranges", "An orange with one wedge cut out."),
  intro: [
    "Can birds eat oranges? Yes: a fresh orange cut in half is a safe and well-tried food for wild birds, and orioles will sip the juice and eat the flesh [1]. The peel stays behind as a ready-made cup. If you are new to fruit feeding, begin here and then read our wider guide to [what to feed birds](/bird-food).",
    "Oranges are seasonal bait more than a year-round staple. Hung in the right two or three weeks of spring, one half can stop a migrating oriole. Hung in late July, it may mostly feed wasps.",
  ],
  sections: [
    {
      heading: "Timing: oranges belong to spring",
      paragraphs: [
        "Minnesota's wildlife agency wants orange halves on the tray by the first of May, together with jelly and bananas [2]. Farther south, the birds pass sooner, so the fruit should go out sooner. Arkansas's extension service suggests orange halves during spring migration and considers fruit feeding unnecessary in the warm months, when native berries are ripe and ants and wasps are about [3].",
        "The color is part of the pitch. Minnesota's advice is to set a half near the feeder because the orange hue helps catch an oriole's eye [4]. For arrival dates where you live, look at our [Baltimore Oriole guide](/how-to-attract/baltimore-oriole).",
      ],
    },
    {
      heading: "Not just orioles: who eats oranges",
      paragraphs: ["Orioles get the credit, but a longer list of birds has been recorded at cut oranges by agencies and bird groups."],
      table: {
        caption: "Birds reported at oranges, and by whom",
        headers: ["Bird", "Setting", "Reported by"],
        rows: [
          ["[Baltimore Oriole](/birds/baltimore-oriole)", "Halves at feeders", "Minnesota DNR [4], Audubon [5]"],
          ["Red-bellied Woodpecker", "Halves at feeders", "Minnesota DNR [4]"],
          ["Red-headed Woodpecker", "Halves at feeders", "Minnesota DNR [4]"],
          ["Tanagers", "Halves on a spike, sliced fruit on boards", "Audubon [6], NC State Extension [7]"],
          ["Scarlet Tanager", "Halves, for a few days in May", "Readers of Birds & Blooms [8]"],
        ],
      },
      after: [
        "One bird is left off the table on purpose. Great-tailed Grackles peck holes in oranges and grapefruit in south Texas, but the USDA explains that they are after oils in the peel, which they spread on their feathers to kill parasites [9]. It is grooming more than dining. It also shows that rind can be opened by a strong bill, while most visitors need you to do the cutting.",
        "Tanagers are less dependable than orioles. The naturalist who answers readers at Birds & Blooms says they do not flock to oranges in the same way, and that early males back from the tropics may try fruit when insects are scarce [8]. Count one as luck.",
      ],
    },
    { heading: "Oranges: the verdict in detail", slot: "verdict", paragraphs: ["Several independent sources describe particular species eating cut oranges, so this counts as species-level evidence for those birds. For seed eaters such as finches and sparrows it is merely harmless."] },
    {
      heading: "How to fix an orange half so birds can use it",
      paragraphs: [
        "A bird needs to grip something and lean in. An orange that swings or rolls will be tried once and then left. Audubon's method is simple enough for a child, apart from the knife work [5]:",
      ],
      ordered: true,
      list: [
        "Cut one ripe orange across its middle. A single half is enough at a time.",
        "Push a skewer or thin stick through the center of the half.",
        "Lay the stick against a branch or railing so the two make a cross, and bind it with strong cord, wrapped back and forth in an X.",
        "Tug it. If it slips under your finger it will slip under an oriole.",
      ],
      after: [
        "Alternatives work too. Tap a nail partway into a post or the roof of a feeder and press the half onto it [4], or lay slices flesh side up on a board in a tree [7]. Choose a spot in the open where a bird passing overhead will see the cut face. The fruit is finished when only white pith is left or the surface has dried to leather. In warm weather that can be the next day.",
      ],
    },
    {
      heading: "Can birds eat oranges with the peel, pips and pith?",
      paragraphs: [
        "They eat around all three. We found no source that calls orange peel poisonous to birds, and none that recommends it as food. Its smell is a different matter: the RSPB mentions citrus peel as a scent to try if you want cats to avoid part of a garden [10]. Leaving a spent shell at the foot of the pole does no harm for a day or so.",
        "Once the pulp is gone you may be tempted to fill the cup with grape jelly. A spoonful is all right in cool weather. Arkansas limits jelly to very small amounts because it is sticky and turns sour in heat [3].",
        "Watch for blue or green fuzz around the stem end. Project FeederWatch asks people to throw away any fruit that molds, because certain molds produce toxins that harm birds [1].",
      ],
    },
    {
      heading: "Juice, clementines, marmalade and other orange foods",
      paragraphs: [
        "Clementines, tangerines and blood oranges can be served like any other orange. We saw no feeder advice on grapefruit, lemons or limes, for or against, so there is no reason to buy them for birds.",
        "Do not pour orange juice into a hummingbird feeder. Those birds need the plain mix of one part white sugar to four parts water, with nothing added [6]. Marmalade is boiled sugar with bitter peel. Candied orange and orange-flavored chocolate are not bird food at all.",
      ],
    },
    {
      heading: "If the oranges go untouched",
      paragraphs: [
        "First check the calendar, then the view from above. Give it ten days with a fresh half every other day. Baltimore Orioles nest in tall deciduous trees [11], so a yard without any nearby has longer odds. Other fruit may suit the birds you do have: [apples](/bird-food/apples) for robins and jays, [grapes](/bird-food/grapes) for mockingbirds. Once orioles are nesting they live mostly on caterpillars and other insects [11], and interest in fruit drops even where it was strong in May.",
      ],
    },
  ],
  faqHeading: "Orange questions",
  faq: [
    { question: "Do hummingbirds drink from orange halves?", answer: "We found no agency that recommends oranges for them. They may hover near the fruit for the small flies it draws. Sugar water does the job better." },
    { question: "Is the acid in oranges bad for birds?", answer: "None of the bird organizations we read raises acidity as a concern with ripe oranges, and orioles return to them daily in spring. Pet birds differ, so ask an avian veterinarian about a parrot." },
    { question: "How many oranges should I put out?", answer: "One half at a time is Audubon's suggestion [5]. Two halves on opposite sides of the yard help if one bird keeps the others away from the first." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Orange halves are safe for wild birds, and orioles, tanagers and some woodpeckers eat the pulp.",
    preparation: "Cut across the middle and fix cut side up on a nail, spike or skewer. Leave the peel on.",
    amount: "One or two halves at a time, replaced when dry or moldy.",
    evidence: "Species-level",
    sourceIds: [1, 4, 5],
    reviewedAt: null,
  },
  relatedFoods: ["apples", "grapes", "bananas", "watermelon"],
  sources: [
    { id: 1, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 2, label: "Minnesota Department of Natural Resources: Spring bird feeding tips", url: "https://www.dnr.state.mn.us/birdfeeding/spring.html", accessed: READ },
    { id: 3, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 4, label: "Minnesota Department of Natural Resources: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 5, label: "Audubon: Make an Orange Feeder for Orioles", url: "https://www.audubon.org/news/make-orange-feeder-orioles", accessed: READ },
    { id: 6, label: "Audubon Guide to Bird Feeding (PDF)", url: "https://media.audubon.org/audubon_guide_to_bird_feeding.pdf", accessed: READ },
    { id: 7, label: "NC State Extension: Managing Backyards and Other Urban Habitats for Birds", url: "https://content.ces.ncsu.edu/managing-backyards-and-other-urban-habitats-for-birds", accessed: READ },
    { id: 8, label: "Birds & Blooms: Do Scarlet Tanagers Eat Oranges?", url: "https://www.birdsandblooms.com/birding/attracting-birds/feeding-birds/scarlet-tanagers-oranges/", accessed: READ },
    { id: 9, label: "USDA APHIS, Wildlife Damage Management Technical Series: Grackles (April 2020)", url: "https://www.aphis.usda.gov/wildlife_damage/reports/Wildlife%20Damage%20Management%20Technical%20Series/Grackles_WDM%20Technical%20Series_April%202020.pdf", accessed: READ },
    { id: 10, label: "RSPB: Top tips for feeding birds in autumn", url: "https://www.rspb.org.uk/whats-happening/news/top-tips-for-feeding-birds-in-autumn", accessed: READ },
    { id: 11, label: "Audubon Field Guide: Baltimore Oriole", url: "https://www.audubon.org/field-guide/bird/baltimore-oriole", accessed: READ },
  ],
};
