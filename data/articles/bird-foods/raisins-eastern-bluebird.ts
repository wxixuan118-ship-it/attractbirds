import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "eastern-bluebird",
  food: "raisins",
  foodSlug: "raisins",
  bird: { slug: "eastern-bluebird", plural: "bluebirds" },
  keyword: "can bluebirds eat raisins",
  title: "Can Bluebirds Eat Raisins? Soak and Chop Them First",
  description: "Can bluebirds eat raisins? Yes, if you soak and chop them, since whole ones are often refused. How to teach bluebirds a raisin dish for winter feeding.",
  h1: "Can Bluebirds Eat Raisins?",
  image: photo("ask-raisins-eastern-bluebird", "Eastern Bluebird in a shrub with red berries, a fruit eater behind the question can bluebirds eat raisins", "An Eastern Bluebird among holly-like leaves and red berries."),
  intro: [
    "Can bluebirds eat raisins? Yes, in small amounts and cut small. Softened, chopped raisins are a fair winter stand-in for the berries Eastern Bluebirds live on when the ground is frozen. Whole dry ones are a poor fit for the bird, and many are left in the dish. General points about buying and storing are on our page about [raisins for birds](/bird-food/raisins).",
    "Bluebirds are not natural feeder birds. Most need to be shown that a raisin is food at all, and some never agree.",
  ],
  sections: [
    {
      heading: "Why size decides it for bluebirds",
      paragraphs: [
        "A bluebird does not chew, crack or peel. Sialis, a long-running reference site for bluebird hosts, explains that the birds usually swallow fruit whole, so pieces should be under seven-sixteenths of an inch across, and that whole raisins are a bit too big [1].",
        "One bluebird host put that to the test. Linda Janilla Peterson set out trays of homemade and commercial mixes, swapped their positions and counted visits over ten-minute periods. The birds ate small Zante currants from the mix and left the large raisins [2]. When a manufacturer ground the raisins into its pellets instead, the birds picked at them but came no more often, so size was not the whole story. Crumbly texture seemed to matter as well. Zante currants are tiny dried grapes, sold for baking, and they need no knife.",
      ],
      table: {
        caption: "Dried and wild fruit by size, for a bird that swallows whole",
        headers: ["Fruit", "How bluebirds have responded", "Preparation"],
        rows: [
          ["Large raisin, whole", "Left in the tray in Peterson's test [2]", "Soak, then quarter"],
          ["Raisin, soaked and chopped", "Used in North Carolina Bluebird Society mixes [3]", "Ready to serve"],
          ["Zante currant", "Eaten in the same test [2]", "Rinse off the stickiness"],
          ["Dogwood berry, frozen in fall", "Called a favorite by a North Carolina rehabilitator [3]", "Thaw"],
        ],
      },
    },
    {
      heading: "Verdict: raisins as a winter extra for bluebirds",
      slot: "verdict",
      paragraphs: [
        "Our rating is species-level because several bluebird sources report Eastern Bluebirds eating raisins. All are the experience of people who feed them, with one home trial and no controlled study. The sources also differ on appeal. Sialis says some bluebirds won't touch raisins while others relish them [1].",
      ],
    },
    {
      heading: "What raisins are standing in for",
      paragraphs: [
        "In spring this is an insect hunter. Of 58 bluebirds collected in May for a federal study, not one had eaten fruit. Then the diet swings. By December wild fruit was nearly 58 percent of what they ate, and three-quarters of the year's fruit went down between October and February [4]. F. E. L. Beal, who ran the study, concluded that fruit carries the bluebird through until insects return.",
        "The fruit in those stomachs came from dogwood, woodbine, bayberry, sumac, pokeberry and other wild plants, at least 38 kinds in all [4]. A late ice storm can seal all of it at once. That is when a dish of soft raisins is of real use, along with open water. In July it is not, and bluebirds will tell you so by ignoring it.",
      ],
    },
    {
      heading: "Teaching bluebirds to eat raisins",
      paragraphs: ["The method that hosts describe is to slip the new food in among one the birds already love. Allow two weeks."],
      ordered: true,
      list: [
        "Begin with mealworms in a shallow dish, at the same hour every day, until a pair comes regularly.",
        "Simmer half a cup of plain raisins for five minutes, drain, cool and chop them [1]. The rest keeps in the refrigerator for a few days.",
        "Stir a teaspoon of the pieces into the mealworms. A worm wriggling over a raisin helps.",
        "Put the dish in the open. Ornithologist Stephen Kress suggests a flat rock or a table feeder, where the fruit can be seen [5].",
        "Use fewer worms each week, but do not stop them in very cold weather.",
        "Once the birds accept it, offer a tablespoon a day for a group of four to six and take up leftovers at dusk.",
      ],
    },
    {
      heading: "Can bluebirds eat raisins mixed into suet dough?",
      paragraphs: [
        "Yes. The North Carolina society's winter recipe folds chopped, soaked raisins into lard, cornmeal, flour and nut or sunflower pieces [3]. Keep such dough a treat. Julie Zickefoose, who feeds bluebirds in Ohio and writes about it for Audubon, found that her original rich recipe caused gout in her bluebirds when they ate too much. She rebuilt it around unmedicated chick starter and limits it to once a day in winter [6].",
        "Chop any nuts as finely as the fruit. The North Carolina rehabilitator reminds people that bluebirds have no seed-cracking beak, and asks them to skip salted nuts and to clean feeders often, above all after rain or snow [3].",
      ],
    },
    {
      heading: "Keeping raisins away from dogs",
      paragraphs: [
        "Bluebird dishes tend to stand low and in the open, which is where a dog will find them. The ASPCA warns that grapes and raisins can lead to kidney damage in dogs [7]. If you have a dog, mount the dish on a smooth pole at chest height, or choose blueberries. Call your veterinarian at once if a dog eats raisins, whatever the number.",
      ],
    },
    {
      heading: "Foods bluebirds would rather have",
      paragraphs: [
        "Mealworms lead by a distance. After them come fruits that are the right size without any work. [Blueberries suit bluebirds](/bird-food/blueberries/eastern-bluebird) well and can be frozen in summer for January. The lasting fix is a shrub or two that holds fruit into winter, such as dogwood, sumac or winterberry. Our [bluebird guide](/how-to-attract/bluebirds) goes through boxes, perches and planting.",
      ],
    },
  ],
  faqHeading: "Raisins for bluebirds: quick replies",
  faq: [
    { question: "Can baby bluebirds eat raisins?", answer: "Do not offer them for nestlings. The young grow on insects. If parents are feeding a brood, put out live mealworms and remove the fruit." },
    { question: "How long do soaked raisins last outdoors?", answer: "One day. They turn sour when warm and freeze into a lump when cold, so put out little and often." },
    { question: "Are golden raisins suitable for bluebirds?", answer: "We found no advice about them for bluebirds. Plain dark raisins with nothing else on the label are the simple choice." },
    { question: "Why do mockingbirds get all my raisins?", answer: "They are bolder and like fruit too. A covered feeder with entrance holes of about an inch and a half lets bluebirds in and keeps larger birds out [8]." },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Soaked, chopped raisins are a safe winter extra for bluebirds, though some will refuse them.",
    preparation: "Simmer five minutes or soak in hot water, drain, cool and chop to under 7/16 inch.",
    amount: "About a tablespoon a day for a small group, from late fall through winter.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3, 5],
    reviewedAt: null,
  },
  relatedFoods: ["blueberries", "grapes", "eggshells"],
  sources: [
    { id: 1, label: "Sialis.org: Feeding Mealworms to Bluebirds (section on raisins and currants)", url: "https://www.sialis.org/?p=2582", accessed: READ },
    { id: 2, label: "Linda Janilla Peterson: Feeding Bluebirds, Sialis.org", url: "https://www.sialis.org/feeding-bluebirds-by-linda-janilla-peterson/", accessed: READ },
    { id: 3, label: "North Carolina Bluebird Society: Food for Bluebirds", url: "https://ncbluebirds.squarespace.com/food", accessed: READ },
    { id: 4, label: "F. E. L. Beal: Food of the Robins and Bluebirds of the United States, USDA Bulletin 171 (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 5, label: "Northern Woodlands, The Outside Story: Bluebirds in Winter", url: "https://northernwoodlands.org/pdf/TOS_Winter_Bluebirds.pdf", accessed: READ },
    { id: 6, label: "Audubon magazine: This Addictive Homemade Suet Will Keep Your Birds Returning for More (2023)", url: "https://www.audubon.org/magazine/addictive-homemade-suet-will-keep-your-birds-returning-more", accessed: READ },
    { id: 7, label: "ASPCA: People Foods to Avoid Feeding Your Pets", url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets", accessed: READ },
    { id: 8, label: "North American Bluebird Society: mealworm fact sheet", url: "https://www.nabluebirdsociety.org/PDF/FAQ/NABS%20factsheet%20-%20Mealworms%20-%2024May12%20DRAFT.pdf", accessed: READ },
  ],
};
