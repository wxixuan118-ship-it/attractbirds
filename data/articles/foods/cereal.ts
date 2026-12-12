import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "cereal",
  food: "cereal",
  foodSlug: "cereal",
  keyword: "can birds eat cereal",
  title: "Can Birds Eat Cereal? Reading the Box for Birds",
  description: "Can birds eat cereal? Plain, low-sugar kinds can go out dry and crushed in small amounts. See which boxes pass, and what to know about Cheerios feeders.",
  h1: "Can Birds Eat Cereal From the Breakfast Table?",
  image: photo("food-cereal", "Bran flakes with dried fruit on a plate, for readers wondering can birds eat cereal", "Bran flakes with dried fruit, the kind of cereal that has added sugar."),
  intro: [
    "Can birds eat cereal? Yes, in small amounts, if it is a plain grain cereal that you crush and serve dry; frosted, chocolate and marshmallow kinds should stay in the kitchen. What decides the matter is the label, since two boxes on the same shelf can differ from no sugar to several spoonfuls. Treat the idea as a way to use up crumbs, and look to our [what to feed birds](/bird-food) page for daily food.",
    "The practical details matter more here than with most leftovers. Flakes blow away, go soggy within minutes of rain, and come in shapes that small bills cannot manage whole.",
  ],
  sections: [
    {
      heading: "Breakfast cereal for birds: our verdict",
      slot: "verdict",
      paragraphs: [
        "The approval comes from Britain. An RSPB leaflet described breakfast cereals as good for birds when offered crushed, dry and in small quantities, with water available [1]. A later RSPB page repeated that any dry breakfast cereal makes useful bird food, again in small amounts at a time [2].",
        "Neither document is current. The RSPB's present list does not mention cereal, and it does tell people to avoid anything salted [3]. American voices are cooler too: National Geographic's panel of bird experts said to keep processed foods out of feeders in general, with peanut butter as the exception [4]. That is why our answer is a small yes and not a plain one.",
      ],
    },
    {
      heading: "How to read a cereal box for birds",
      paragraphs: [
        "Cereal is built from grains that birds already eat, such as wheat, corn, oats and rice. The trouble is what the factory adds. University of Florida nutritionists point out that boxes aimed at children may carry more sugar and sodium per serving than others, with less fiber and protein [5].",
        "Their table of low-sugar brands makes a handy starting list. We added the last column.",
      ],
      table: {
        caption: "Sugar and fiber per serving, from University of Florida Extension [5]",
        headers: ["Cereal", "Sugar", "Fiber", "As bird food"],
        rows: [
          ["Post Shredded Wheat", "0 g", "6 g", "First choice; crumbles into fine strands"],
          ["Unfrosted Mini-Wheats", "0 g", "8 g", "Good once broken up"],
          ["Cheerios, original", "1 g", "3 g", "Acceptable if the sodium is low"],
          ["Corn Flakes", "3 g", "1 g", "Acceptable, but check the salt"],
          ["Rice Krispies", "4 g", "0 g", "Mostly air; little point"],
          ["Grape-Nuts", "5 g", "7 g", "Too hard for nestlings, so not in spring"],
        ],
      },
      after: [
        "Sugar is only half the check. The Food and Drug Administration lets a food call itself low sodium at 140 milligrams or less per serving, and very low at 35 milligrams or less [6]. Use those as your cut-offs. Manufacturers change recipes, so go by the panel on your own box and not by a brand's reputation.",
      ],
    },
    {
      heading: "Never with milk, and never soggy",
      paragraphs: [
        "Milk is the firm no. The same RSPB leaflet warns that it can cause serious stomach upset in birds or even kill them [1]. Tip the last of the bowl down the sink, not onto the lawn.",
        "Water ruins cereal in a different way. Once wet it turns to pulp, and birds tend to ignore it [1][2]. Wet grain left standing is also where mold begins, and some molds cause airway infections in birds [1]. Choose a dry, still day.",
      ],
    },
    {
      heading: "Can birds eat cereal strung on a pipe cleaner?",
      paragraphs: [
        "The Cheerios ring is a preschool classic, and the University of Arkansas extension service shares a version for child care providers: thread the cereal on pipe cleaners, twist them into a circle, add one across the middle as a perch, and hang it from a branch [7].",
        "The same university's wildlife page gives colder advice. It says leftovers draw starlings and house sparrows, along with rats, mice and raccoons [8]. Both can be true. One ring made by a four-year-old is a pleasant craft; a tray refilled with stale cereal every morning is a rodent problem.",
        "If you make one, we suggest these changes:",
      ],
      list: [
        "Use plain original cereal, never the honey, frosted or fruit-flavored kind.",
        "Fold the cut ends of the wire back on themselves so nothing sharp sticks out.",
        "Hang it tight to a twig instead of on a long loop of yarn.",
        "Skip recipes that brush the ring with honey. National Geographic lists honey among foods to keep away from feeders [4].",
        "Bring it in before the next rain, or after two days, whichever is sooner.",
      ],
    },
    {
      heading: "Serving dry cereal without waste",
      paragraphs: [
        "Put a small handful in a bag and press it with a rolling pin until the largest bits are about the size of a sunflower kernel. One or two tablespoons will do for a yard. Stir them through seed so that the meal has some fat and protein in it, and use a tray with a rim so the wind does not take the lot.",
        "Stop when nesting begins. The RSPB asks people not to offer dry, hard foods in spring or summer, because parents may carry pieces to chicks that can choke [3].",
      ],
    },
    {
      heading: "What does a better job than cereal",
      paragraphs: [
        "Plain dry [oats](/bird-food/oats) are the nearest swap: one ingredient, no label to study. White millet is a better staple for the sparrows and doves that would pick at flakes. For a family craft with more food value, spread a pinecone with [peanut butter](/bird-food/peanut-butter) and roll it in seed.",
        "If your aim is to clear out a stale box, remember that stale and moldy are different things. Stale and dry is usable. Anything that smells musty belongs in the trash.",
      ],
    },
  ],
  faqHeading: "Cereal questions from the kitchen table",
  faq: [
    { question: "Is granola safe for wild birds?", answer: "Usually not the store-bought kind. One honey almond granola in the Florida guide has 16 grams of whole grain a serving [5], but clusters are held together with sweeteners and may include chocolate or raisins. Plain oats and unsalted nuts give you the good part without the glue." },
    { question: "Do the added vitamins and iron help birds?", answer: "We found no evidence either way for wild birds. Cereal is fortified for people, at amounts set for people, which is one more reason to keep portions small." },
    { question: "My child fed sugary cereal to the ducks. Are they in danger?", answer: "A single handful is unlikely to matter, but do not repeat it. Tufts Wildlife Clinic warns that human snack foods do not nourish waterfowl and may cause serious health problems [9]. Report a bird that cannot walk or fly to a licensed wildlife rehabilitator." },
    { question: "Which birds will come for it?", answer: "Nobody has published a list that we could find. Based on the Arkansas warning about leftovers, house sparrows and starlings are the likeliest customers [8]." },
  ],
  sources: [
    { id: 1, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 2, label: "RSPB: What do birds eat (archived 2020 page)", url: "https://web.archive.org/web/2020/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/", accessed: READ },
    { id: 3, label: "RSPB: How and what to feed your garden birds", url: "https://www.rspb.org.uk/helping-nature/what-you-can-do/activities/open-a-bird-cafe", accessed: READ },
    { id: 4, label: "National Geographic: The do's and don'ts of feeding birds (2022)", url: "https://www.nationalgeographic.com/family/article/the-dos-and-donts-of-feeding-birds", accessed: READ },
    { id: 5, label: "UF/IFAS Extension, FSHN15-11: Shopping for Health: Breakfast Cereals (revised 2024)", url: "https://edis.ifas.ufl.edu/publication/FS274/pdf", accessed: READ },
    { id: 6, label: "U.S. Food and Drug Administration: Sodium in Your Diet", url: "https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet", accessed: READ },
    { id: 7, label: "University of Arkansas Cooperative Extension, child care resources: Cheerio Bird Feeders", url: "https://www.uaex.uada.edu/life-skills-wellness/child-care-providers/Cheerio%20Bird%20Feeders.pdf", accessed: READ },
    { id: 8, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 9, label: "Tufts Wildlife Clinic: Feeding Wildlife", url: "https://vet.tufts.edu/tufts-wildlife-clinic/resource-library/feeding-wildlife", accessed: READ },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Wild birds can have a little plain, low-sugar, low-salt cereal if it is crushed and kept dry, but never sugary cereal and never cereal with milk.",
    preparation: "Crushed to the size of sunflower kernels, dry, mixed into seed, with water nearby.",
    amount: "One or two tablespoons for a yard, occasionally, outside nesting season.",
    evidence: "General advice",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["oats", "bread", "popcorn", "cheese"],
};
