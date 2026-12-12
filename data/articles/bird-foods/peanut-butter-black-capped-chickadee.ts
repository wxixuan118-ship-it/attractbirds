import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "black-capped-chickadee",
  food: "peanut butter",
  foodSlug: "peanut-butter",
  bird: { slug: "black-capped-chickadee", plural: "chickadees" },
  keyword: "can chickadees eat peanut butter",
  title: "Can Chickadees Eat Peanut Butter? A Cold-Weather Guide",
  description: "Can chickadees eat peanut butter? Yes, and they love it. When the cold makes it count, how to serve it on a cone or log, and what to keep out of the jar.",
  h1: "Can Chickadees Eat Peanut Butter?",
  image: photo("ask-peanut-butter-black-capped-chickadee", "Black-capped Chickadee clinging to a suet cage, for readers asking can chickadees eat peanut butter", "A Black-capped Chickadee at a suet feeder."),
  intro: [
    "Can chickadees eat peanut butter? Yes. The National Wildlife Federation says Black-capped Chickadees love both suet and peanut butter at feeders [1]. A dab of plain, firm peanut butter on a winter morning is a good use of the jar. Ingredients, brands and other species are dealt with under [peanut butter for birds](/bird-food/peanut-butter).",
    "Fat matters more to this bird than to most. A chickadee weighs less than half an ounce, stays through the northern winter and starts each day with its reserves nearly gone.",
  ],
  sections: [
    {
      heading: "What a winter night costs a chickadee",
      paragraphs: [
        "Margaret Brittingham trapped and weighed chickadees in Wisconsin in the 1980s. At dawn they had almost no body fat. By afternoon the same birds were bulging with it [2]. The night burns it off again, even though the bird lowers its temperature by 12 to 15 degrees Fahrenheit to save fuel [3].",
        "Her figures give a sense of the hunt. In mild winter weather a chickadee needs the equivalent of about 150 sunflower seeds a day. At zero degrees it needs more than 250 [2]. Peanut butter packs fat and protein into something the bird can take in pecks, with no shell to open.",
      ],
    },
    {
      heading: "Verdict on peanut butter for chickadees",
      slot: "verdict",
      paragraphs: [
        "We call this species-level, since the National Wildlife Federation, the American Bird Conservancy and Penn State Extension all connect chickadees with peanut butter [1][4][5]. There is dissent about the stickiness. The Ottawa Field-Naturalists' Club, in the middle of Black-capped Chickadee country, advises against peanut butter because birds can choke on it [6]. The bird-feeding author John Dennis also recorded cases of choking, and Laura Erickson, who passes that on, recommends cornmeal to make it grittier [7].",
      ],
    },
    {
      heading: "When peanut butter helps chickadees, and when it does not",
      paragraphs: [
        "Feeders are less vital than most of us like to think. The Wisconsin birds took only about a fifth to a quarter of their energy from them, and in ordinary winters those with feeders did no better than those without. Below 10°F it was another story: survival nearly doubled among birds that had sunflower seed to fall back on [2][3]. Nobody has repeated the work with peanut butter, but the lesson about timing should carry over.",
      ],
      table: {
        caption: "A chickadee's need for peanut butter by temperature",
        headers: ["Weather", "What the bird is doing", "Offer"],
        rows: [
          ["Below 10°F", "Eating without a break; feeders can decide survival [2]", "First light and again by 2 p.m."],
          ["10 to 40°F", "Foraging in the woods with visits to you", "One dab a day"],
          ["Above 50°F", "Finding insects and spiders", "None; the spread turns soft"],
          ["Nesting season", "Hunting caterpillars for chicks", "None"],
        ],
      },
      after: [
        "Summer diets bear this out. Plant food makes up no more than a tenth of what the bird eats then, and rises to as much as half in winter. The same guide notes that chickadees will eat the fat of dead animals when they find it [8], so a fatty spread is not as strange to them as it looks.",
      ],
    },
    {
      heading: "Pine cones, logs and bark: serving it right",
      paragraphs: [
        "Pine cones filled with peanut butter are a favorite of chickadees, says Erickson, and an easy job for children [7]. The bird hangs on underneath, which larger visitors cannot manage.",
      ],
      ordered: true,
      list: [
        "Stir one part plain peanut butter into four parts yellow cornmeal, with a part of shortening or suet to bind it. Penn State's Marvel Meal is close to this, and chickadees are the first birds it names as fans [5].",
        "Press the mix well down between the scales of an open cone, and wipe the outside clean so that feathers stay dry.",
        "Hang the cone from a thin twig by 12 inches of wire, near an evergreen.",
        "Or drill holes an inch to an inch and a half wide and half an inch deep in a birch log, and fill those [9].",
        "Put out a teaspoon or two at a time. Chickadees peck and leave, so a little serves many.",
        "Take it in when a thaw is forecast. Scrub cones and logs before you refill them, or use fresh cones.",
      ],
    },
    {
      heading: "Will chickadees store peanut butter?",
      paragraphs: [
        "They are great hoarders. Audubon describes them taking one sunflower seed at a time and stuffing it into a crevice in the bark [8]. That is why a chickadee seldom sits at a feeder for long. A soft spread is harder to hide, although crumbs of a firm dough can be carried.",
        "If you want to see hoarding, put out chopped unsalted peanuts beside the cone. Chickadees are ambitious about size. Erickson once watched one fly off with a three-kernel peanut in its shell, sink under the load into a lilac and spend an hour and a half pecking at it [9]. That nut may have weighed a third as much as the bird.",
      ],
    },
    {
      heading: "Can chickadees eat peanut butter straight from the jar?",
      paragraphs: [
        "When it is frozen hard, yes. Erickson uses it plain in northern Minnesota winters and has seen no trouble [7]. In milder places the cornmeal version is safer. Whatever the weather, read the ingredients. Xylitol, also sold as birch sugar, is out. It is very poisonous to dogs, and Erickson warns it may harm birds as well [7]. Choose unsalted if you can [4], and skip the oily natural kinds, which separate.",
      ],
    },
    {
      heading: "Other ways to fuel a chickadee",
      paragraphs: [
        "Black-oil sunflower is the proven food, in the shell or out. Raw suet does the same work as peanut butter with none of the stickiness; our [suet feeder guide](/feeders/for/suet) shows designs a small bird can use. Expect company. Chickadees travel with other small birds in winter, and the [Downy Woodpecker eats peanut butter](/bird-food/peanut-butter/downy-woodpecker) from the same log.",
      ],
    },
  ],
  faqHeading: "Chickadee peanut butter FAQ",
  faq: [
    { question: "Can Carolina Chickadees have it too?", answer: "Yes, by the same rules. Their winters are milder, so there are fewer days on which it is firm enough." },
    { question: "How fast will chickadees find a new cone?", answer: "Often within a day if they already visit your seed feeder. Hang the cone an arm's length from the seed and move it later." },
    { question: "Is peanut butter suet from the store as good?", answer: "Yes, if it contains fat, nuts and little else. A small cage lets chickadees cling to the side." },
    { question: "Can I smear it on a tree trunk?", answer: "You can, in small dabs on rough bark in freezing weather. Squirrels will have most of it, and grease stains the bark." },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Chickadees love peanut butter, and it is a useful winter fat when firm, plain and cut with cornmeal.",
    preparation: "Plain, unsalted, no xylitol; mixed with cornmeal and pressed into a cone or log.",
    amount: "A teaspoon or two a day in freezing weather; none once it softens.",
    evidence: "Species-level",
    sourceIds: [1, 4, 5, 6, 7],
    reviewedAt: null,
  },
  relatedFoods: ["pumpkin-seeds", "oats", "eggshells"],
  sources: [
    { id: 1, label: "National Wildlife Federation, Wildlife Guide: Black-capped Chickadee", url: "https://www.nwf.org/Educational-Resources/Wildlife-Guide/Birds/Black-capped-Chickadee", accessed: READ },
    { id: 2, label: "National Wildlife magazine: Little Dynamo (1991)", url: "https://www.nwf.org/en/Magazines/National-Wildlife/1991/Little-Dynamo", accessed: READ },
    { id: 3, label: "National Wildlife magazine: How Chickadees Weather Winter (2008)", url: "https://www.nwf.org/Magazines/National-Wildlife/2008/Backyard-Birding", accessed: READ },
    { id: 4, label: "American Bird Conservancy: This Winter, Make Your Backyard a Safe Haven for Birds", url: "https://abcbirds.org/news/winter-backyard-birds/", accessed: READ },
    { id: 5, label: "Penn State Extension: Winter Bird Feeding: The Basics", url: "https://extension.psu.edu/winter-bird-feeding-the-basics", accessed: READ },
    { id: 6, label: "Ottawa Field-Naturalists' Club: All about feeding birds", url: "https://ofnc.ca/?p=5624", accessed: READ },
    { id: 7, label: "Laura Erickson's For the Birds, Way to Help 47: Offer peanut butter and nuts", url: "https://www.lauraerickson.com/way-to-help/47/", accessed: READ },
    { id: 8, label: "Audubon Field Guide: Black-capped Chickadee", url: "https://www.audubon.org/field-guide/bird/black-capped-chickadee", accessed: READ },
    { id: 9, label: "Laura Erickson's For the Birds: Feeding Birds, Part III: Peanuts and Peanut Butter (2022)", url: "https://blog.lauraerickson.com/2022/01/feeding-birds-part-iii-peanuts-and.html", accessed: READ },
  ],
};
