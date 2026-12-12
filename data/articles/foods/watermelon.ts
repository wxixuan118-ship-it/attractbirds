import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "watermelon",
  food: "watermelon",
  foodSlug: "watermelon",
  keyword: "can birds eat watermelon",
  title: "Can Birds Eat Watermelon? Flesh, Rind and Seeds",
  description: "Can birds eat watermelon? Yes, the red flesh is safe and the seeds can be dried as a second treat. How to serve a rind, keep wasps off and avoid spoilage.",
  h1: "Can Birds Eat Watermelon?",
  image: photo("food-watermelon", "Slices of red watermelon with dark seeds, for readers asking can birds eat watermelon", "Slices of watermelon with the rind on."),
  intro: [
    "Can birds eat watermelon? Yes: ripe red flesh is safe for wild birds, and the rind you were about to throw away makes a decent dish to serve it in. Treat it as a hot-day extra that stays out for a few hours. For food that carries birds through the week, see our guide to [what to feed birds](/bird-food).",
    "Official feeding guides say little about this fruit. What we have instead is a pair of short notes from 1930, two reports from farm country and some sensible rules about spoilage.",
  ],
  sections: [
    {
      heading: "The house finches of Bakersfield",
      paragraphs: [
        "On July 7 and 8, 1930, an observer named M. P. Skinner sat by a feeding station thirty miles north of Bakersfield, California, and watched House Finches work over some leftover watermelon rinds. They came all morning and in larger numbers in the afternoon, a steady stream of them, mostly young birds of the year with some adults of both sexes [1].",
        "His first guess was thirst. Then he saw the finches eating pulp that had nearly dried out, and changed his mind [1]. They seemed to want the fruit itself.",
        "Earlier that year the same journal, The Condor, had printed a note by J. Eugene Law under the title \"Watermelon as Warbler Food.\" The title is all we could read, so we cannot tell you which warbler or how it was offered [2].",
      ],
    },
    { heading: "Verdict on watermelon", slot: "verdict", paragraphs: ["The species-level rating rests on only a few birds: House Finches, a warbler, crows and grackles. Nobody has published a list of everything that will try a slice, and we found no report of a wild bird being harmed by one. The portion size is our own."] },
    {
      heading: "Flesh, rind, seeds: what each part is good for",
      paragraphs: ["One wedge gives you three different things, and only one of them should be served as it comes."],
      table: {
        caption: "Parts of a watermelon, sorted for birds",
        headers: ["Part", "Use", "Preparation"],
        rows: [
          ["Red flesh", "Serve fresh", "Leave half an inch on the rind, or dice it into pieces the size of a pea"],
          ["Pale inner rind", "Leave in place", "We found no advice on it; the finches above went for the pulp"],
          ["Green skin", "The bowl", "Rinse before cutting, then compost after use"],
          ["Black seeds", "Save for later", "Dry fully or bake, then chop for small birds [3]"],
          ["Soft white seed coats", "Ignore", "Leave them in the flesh"],
        ],
      },
      after: [
        "The seed advice comes from the University of Arkansas extension service, which treats pumpkin and melon seeds alike and lists Blue Jay, Northern Cardinal and possibly catbird as takers [3]. Our [pumpkin seed page](/bird-food/pumpkin-seeds) has the drying method in full. Do not salt them.",
      ],
    },
    {
      heading: "Can birds eat watermelon straight from the patch?",
      paragraphs: [
        "They do, and growers wish they would not. Utah State University reports crow damage to watermelons and pumpkins across that state: look for holes with yellow and brown spots [4]. The USDA lists watermelon and cantaloupe among the crops that grackles feed on [5].",
        "It takes a heavy bill to break that skin. A finch or warbler only gets a meal once a crow, a raccoon or you have opened the melon. If your own patch is being holed, netting over the few fruits that are close to ripe is simpler than scaring crows, which eat more than 600 kinds of food and will be back for something [4].",
      ],
    },
    {
      heading: "Setting out a rind on a hot day",
      paragraphs: ["A picnic wedge with a thin layer of red left on it is the best size. This is the order that works:"],
      ordered: true,
      list: [
        "Scrub the outside under the tap, because the knife carries whatever is on the skin into the flesh.",
        "Cut a slab six to eight inches long that lies flat, and score the red part in a grid so small bills can lift out cubes.",
        "Put it on a tray or a low wall in shade, close to a shrub but with a clear view around for cats.",
        "Set the birdbath a few feet away. Sticky bills get wiped and rinsed.",
        "Bring the rind in after two or three hours, sooner above 90 degrees, and hose off the tray.",
      ],
      after: [
        "Expect insects. Arkansas's specialists note that fruit draws ants and wasps in the warm months, and that native berries make fruit feeding unnecessary then [3]. Watermelon season falls squarely in that period, so a slice is for your enjoyment more than the birds' survival. If wasps take over, end the session and try again on a cooler morning.",
      ],
    },
    {
      heading: "Does watermelon help birds stay hydrated?",
      paragraphs: [
        "A little, perhaps, though it is a poor substitute for water. The National Wildlife Federation's advice for heat waves is about shade and a clean bath, with shallow and deep areas and a block of ice dropped in each morning to keep it cool and full [6]. A dish of fruit cannot be bathed in, and it sours by the hour.",
        "Nor is it filling. In a comparison of 37 fruits on sale in Thailand, watermelon had the lowest fiber content of all, 0.6 grams in 100 [7]. Put seed or [suet](/feeders/for/suet) nearby if birds are feeding young.",
      ],
    },
    {
      heading: "When to throw it out",
      paragraphs: [
        "Cut melon spoils faster than an apple or orange half. Slime, froth or a smell of wine all mean it is finished. So does any mold, since Project FeederWatch warns that some fruit molds make toxins that hurt birds [8]. Never leave a rind out overnight, when raccoons, rats and possums do the rounds. For a fruit that lasts longer on the tray, choose [apples](/bird-food/apples).",
      ],
    },
  ],
  faqHeading: "Watermelon questions",
  faq: [
    { question: "Can birds choke on watermelon seeds?", answer: "We found no record of it. Large seed eaters crack them, and small birds leave them alone. Chopping the dried seeds makes them useful to more species." },
    { question: "Will orioles come to watermelon?", answer: "They might, but the sources we trust name [oranges](/bird-food/oranges), jelly and bananas for orioles and do not mention melon." },
    { question: "Are cantaloupe and honeydew all right as well?", answer: "Yes. Arkansas's extension service suggests chunks of melon in general [3], and its seed advice covers them all. Scoop out the stringy center and serve it the same way." },
    { question: "Can ducks have watermelon?", answer: "We have no waterfowl source on it. Peas, sweetcorn and chopped salad are the options Brent Lodge Wildlife Hospital puts forward [9], so take those to the pond instead." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Ripe watermelon flesh is safe for wild birds as a short-lived summer extra, and dried seeds suit jays and cardinals.",
    preparation: "Leave a thin layer of red on a rinsed rind, score it and set it in shade. Dry and chop the seeds.",
    amount: "One small wedge for two or three hours, then clear it away.",
    evidence: "Species-level",
    sourceIds: [1, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["strawberries", "oranges", "pumpkin-seeds", "apples"],
  sources: [
    { id: 1, label: "M. P. Skinner, The Condor: House Finches Eating Watermelon (1930)", url: "https://digitalcommons.usf.edu/condor/vol32/iss6/10", accessed: READ },
    { id: 2, label: "J. Eugene Law, The Condor: Watermelon as Warbler Food (1930), title only", url: "https://digitalcommons.usf.edu/condor/vol32/iss2/9", accessed: READ },
    { id: 3, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 4, label: "Utah State University Extension: How to Prevent Crow Damage", url: "https://extension.usu.edu/archive/how-to-prevent-crow-damage", accessed: READ },
    { id: 5, label: "USDA APHIS, Wildlife Damage Management Technical Series: Grackles (April 2020)", url: "https://www.aphis.usda.gov/wildlife_damage/reports/Wildlife%20Damage%20Management%20Technical%20Series/Grackles_WDM%20Technical%20Series_April%202020.pdf", accessed: READ },
    { id: 6, label: "National Wildlife Federation: Helping Birds Cope With Heat (2014)", url: "https://www.nwf.org/Magazines/National-Wildlife/2014/AugSept/Gardening/Helping-Birds-Cope-With-Heat", accessed: READ },
    { id: 7, label: "International Journal of Food Sciences and Nutrition: Sugar profiles and dietary fiber contents of fruits in Thailand markets (2009), abstract", url: "https://europepmc.org/article/MED/19255919", accessed: READ },
    { id: 8, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 9, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
  ],
};
