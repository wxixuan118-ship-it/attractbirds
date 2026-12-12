import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "northern-cardinal",
  food: "apples",
  foodSlug: "apples",
  bird: { slug: "northern-cardinal", plural: "cardinals" },
  keyword: "can cardinals eat apples",
  title: "Can Cardinals Eat Apples? Yes, but Seed Comes First",
  description: "Can cardinals eat apples? Yes, halved and fixed in place. Minnesota's DNR says they come readily; old stomach records disagree. How to serve them and when.",
  h1: "Can Cardinals Eat Apples?",
  image: photo("ask-apples-northern-cardinal", "Female Northern Cardinal on a rock with her heavy bill in view, for readers asking can cardinals eat apples", "A female Northern Cardinal showing her thick, cone-shaped bill."),
  intro: [
    "Can cardinals eat apples? Yes. The Minnesota Department of Natural Resources says Northern Cardinals are readily attracted to apple halves, and nothing in a plain slice of apple harms them [1]. It will never be their favorite, though. Treat it as a side dish to sunflower seed, and see [apples for birds](/bird-food/apples) for the questions that apply to every species.",
    "The history of this pairing is stranger than the answer. A pioneer of American ornithology wrote that cardinals eat apple seeds, a government scientist searched for proof and found none, and modern bird feeders have settled the matter with a hammer and nail.",
  ],
  sections: [
    {
      heading: "Can cardinals eat apples, or do they only want the seeds?",
      paragraphs: [
        "Alexander Wilson, writing in the early 1800s, reported that cardinals feed on the seeds of apples. In 1908 W. L. McAtee went through 498 cardinal stomachs for the Biological Survey and noted Wilson's remark with some doubt. He had found no cultivated fruit of any sort, so if the habit existed it had to be rare [2].",
        "Minnesota's bird-feeding advice, written for people with a stump and a bag of apples, says the opposite without hesitation [1]. Both can be right. McAtee's birds were wild ones, shot in woods, thickets and fields. A backyard cardinal meets apple already cut open, at eye level, beside a feeder it trusts.",
      ],
      table: {
        caption: "Who said what about cardinals and apple",
        headers: ["Source", "Finding", "Weight we give it"],
        rows: [
          ["Alexander Wilson, early 1800s, as quoted by McAtee [2]", "Eats apple seeds", "Field note, no numbers"],
          ["McAtee, 1908 [2]", "No cultivated fruit in 498 stomachs", "Strong for wild birds"],
          ["Maryland DNR [3]", "Fruit among foods preferred at feeding stations", "Agency advice, apple not named"],
          ["Minnesota DNR [1]", "Readily attracted to apple halves", "Agency advice, names apple and cardinal"],
        ],
      },
    },
    {
      heading: "The verdict",
      slot: "verdict",
      paragraphs: [
        "We rate this as species-level because a state agency names the bird and the food together. It is a feeding tip and not a study, and no one has recorded how much apple a cardinal eats or prefers.",
      ],
    },
    {
      heading: "How a seed cracker handles an apple",
      paragraphs: [
        "Look at the bill. Maryland describes the cardinal as one of the grosbeaks, with a thick bill made for cracking seeds [3]. It can shear off a bite of soft flesh, but it has nothing like the starling's habit of prying a hole open and hollowing out the fruit. A whole, firm apple gives it no edge to grip.",
        "A cut half does. The bird can nip along the rim, and in the middle sits the core with its pips, the very part Wilson mentioned. That part deserves some care. Brent Lodge, a British wildlife hospital, puts apple seeds on its list of foods to avoid because they contain cyanide compounds [6]. A bird that swallowed pips whole might pass them unopened. A cardinal grinds its seeds, so for this species above all we suggest cutting out the core. We found no report of a cardinal harmed by one.",
      ],
    },
    {
      heading: "How to serve apples to cardinals",
      paragraphs: ["One apple will serve a yard for two days. Minnesota's method is the nail; the rest is our suggestion."],
      ordered: true,
      list: [
        "Choose a ripe, slightly soft apple. Windfalls are fine if they are free of mold.",
        "Wash it, halve it and take out the core and pips with a spoon.",
        "Press each half onto a nail in a stump, log or old fence post near the ground [1].",
        "Place it within about ten feet of a dense shrub. Cardinals are birds of thickets and hedges [3] and feed more calmly with a retreat behind them.",
        "Set a few sunflower seeds in the hollow where the core was. That gives a seed eater a reason to land and a first taste of fruit.",
        "Change the half when it browns and sags, or daily in summer.",
      ],
    },
    {
      heading: "The right season for apples",
      paragraphs: [
        "Plant food is most of a cardinal's diet in the cold half of the year. McAtee's January birds had eaten about 95 percent vegetable matter, while in May animals, mainly insects, reached 78 percent [2]. Apple fits the first bird, not the second.",
        "From late April the adults need insects for themselves and above all for the nest. Audubon's field guide says the young are fed mostly insects [4]. A pair may raise two or three broods in a year [4], so that demand runs into August. Put the apple away in spring and bring it back when the leaves drop.",
        "Fruit has one late-season advantage over a tube of seed. It holds water, at a time when the birdbath may be a block of ice. It is no replacement for a heated bath, but it helps. Check it on freezing mornings, since a half that has turned to ice is of no use to any bird; carry it in, let it thaw and set it out again around noon.",
      ],
    },
    {
      heading: "Foods that cardinals choose over apples",
      paragraphs: [
        "If your aim is to see more cardinals, spend the money on seed. In Audubon's account black-oil sunflower leads, with striped sunflower next and safflower well liked [5]. Peanuts, cracked corn and suet are taken gladly as well [5]. [Pumpkin seeds](/bird-food/pumpkin-seeds/northern-cardinal) are the free version every October.",
        "For fruit, let a plant do the work. Grape, dogwood, mulberry and blackberry all outrank apple in the records of what cardinals eat [2]. [Berry plants for a bird garden](/plants/berry-producing-plants) lists kinds that hold their fruit into winter.",
      ],
    },
  ],
  faqHeading: "Other questions about cardinals and apple",
  faq: [
    { question: "Can cardinals eat apples with the peel on?", answer: "Yes. Leave it on, because it holds the half together on the nail. Wash it first to get rid of wax and residue." },
    { question: "Will cardinals eat apple seeds?", answer: "One early naturalist said so [2]. Because the pips hold cyanide compounds [6], taking the core out is the careful choice." },
    { question: "Why do jays and robins get to the apple first?", answer: "Minnesota lists catbirds, robins and jays as apple visitors too [1]. Cardinals tend to wait at the edge of cover. A second half on the quiet side of the yard usually solves it." },
    { question: "Is applesauce or dried apple all right?", answer: "Skip the sauce, which is messy and often sweetened. Unsweetened dried apple can be soaked and chopped, though we know of no record of cardinals taking it." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Cardinals will eat apple when it is cut open and fixed in place, as an extra beside seed.",
    preparation: "Raw, washed, halved and cored; set on a nail or platform near cover.",
    amount: "Half an apple at a time for a pair, mainly from fall to early spring.",
    evidence: "Species-level",
    sourceIds: [1, 3],
    reviewedAt: null,
  },
  relatedFoods: ["grapes", "blueberries", "pumpkin-seeds"],
  sources: [
    { id: 1, label: "Minnesota DNR: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 2, label: "W. L. McAtee: Food Habits of the Grosbeaks, USDA Biological Survey Bulletin 32 (1908), Internet Archive", url: "https://archive.org/details/foodhabitsofgros32mcat", accessed: READ },
    { id: 3, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Northern Cardinal", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wacardinal.aspx", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Northern Cardinal", url: "https://www.audubon.org/field-guide/bird/northern-cardinal", accessed: READ },
    { id: 5, label: "Audubon: How to Attract Northern Cardinals to Your Home (2026)", url: "https://www.audubon.org/magazine/how-attract-northern-cardinals-your-home", accessed: READ },
    { id: 6, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
  ],
};
