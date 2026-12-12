import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "northern-cardinal",
  food: "grapes",
  foodSlug: "grapes",
  bird: { slug: "northern-cardinal", plural: "cardinals" },
  keyword: "can cardinals eat grapes",
  title: "Can Cardinals Eat Grapes? Yes, and the Seed Is the Prize",
  description: "Can cardinals eat grapes? Yes. Wild grape was the top fruit in 498 cardinal stomachs, but they crack it for the seed. What that means for seedless grapes.",
  h1: "Can Cardinals Eat Grapes?",
  image: photo("ask-grapes-northern-cardinal", "Female Northern Cardinal on an evergreen branch, the bird behind the question can cardinals eat grapes", "A female Northern Cardinal in New York's Central Park."),
  intro: [
    "Can cardinals eat grapes? Yes: wild grapes are the fruit Northern Cardinals eat most, and a cut grape on a tray is safe for them. What surprises people is which part they want. A cardinal is built to crack seeds, and to this bird a grape is largely a wrapper. For other birds and for shopping advice, see [grapes for birds](/bird-food/grapes).",
    "That makes the seedless green grape in your refrigerator a less exciting gift than it looks. It will do no harm. It simply lacks the part a cardinal would open the fruit for.",
  ],
  sections: [
    {
      heading: "498 cardinals and a lot of grape seed",
      paragraphs: [
        "In 1908 W. L. McAtee of the federal Biological Survey published the contents of 498 cardinal stomachs from twenty states, the District of Columbia and Ontario. Wild fruit came to about a quarter of the yearly food, and of all the fruits grape mattered most. It was in 178 of the birds, in every month of the year [1].",
        "McAtee looked closely at how it had been eaten. Pulp was present in very few stomachs. Only one or two whole grapes had gone down. Nearly everything else was seed, ground by the beak into bits so small that he had trouble naming them [1].",
      ],
      table: {
        caption: "Fruit in the cardinal's yearly food, McAtee 1908 [1]",
        headers: ["Fruit", "Share of all food", "Birds that had eaten it"],
        rows: [
          ["Wild grape", "11.9%, rising to 17% from November to April", "178"],
          ["Dogwood", "3.97%", "52"],
          ["Blackberry and raspberry", "Part of the 8.3% for all other fruit", "34"],
          ["Mulberry", "Part of the same 8.3%", "31"],
          ["Cultivated fruit of any kind", "None found", "0"],
        ],
      },
    },
    {
      heading: "Verdict on grapes for cardinals",
      slot: "verdict",
      paragraphs: [
        "The evidence for wild grapes could hardly be better. For shop grapes it is thinner, since it rests on the same bird accepting a close cousin of its usual fruit, plus Maryland's wildlife agency listing both grape as a plant for cardinals and fruit as something they take at feeding stations [2].",
      ],
    },
    {
      heading: "Peel, press, spit: how a cardinal works a grape",
      paragraphs: [
        "Robins gulp. Cardinals process. Researcher S. U. Linville watched them peel wild grapes in the bill, drop the skin and keep both pulp and seeds [3]. With mulberries another observer saw the reverse: the seeds were eaten and the pulp was dropped [3].",
        "The two accounts of grape do not fully match. McAtee's birds held seeds and almost no pulp; Linville's ate the pulp as well. Soft pulp breaks down quickly in a stomach, which may explain part of the gap, and the season may explain more. McAtee himself noted that cardinals pick through fallen leaves for old seeds and shriveled fruit, and take dried grapes from the vine in winter [1]. By then there is little pulp left to eat.",
        "Either way the bird needs to get its bill around the fruit. A wild grape fits. A jumbo table grape does not.",
      ],
    },
    {
      heading: "Red feathers are partly made of grapes",
      paragraphs: [
        "Cardinals replace their feathers in fall, and to grow red ones they must eat carotenoid pigments during those weeks. Fruit and insects are rich in carotenoids, while most seeds are poor in them [3]. In an Ohio population whose males were followed during the molt, wild grapes made up 31 percent of what they ate and other fruit another 27 percent. Seeds were only 8 percent [3].",
        "Captive cardinals fed on seed mixes still grew red feathers, but duller ones than wild birds had [3]. We would not claim that a plate of supermarket grapes brightens a cardinal, because nobody has tested it. The finding does suggest that late summer is when a wild vine is worth most to them.",
      ],
    },
    {
      heading: "Can cardinals eat grapes from the store? How to serve them",
      paragraphs: ["Buy seeded grapes if your store has them. Concord and other slip-skin types are closest to what cardinals know."],
      list: [
        "Wash the grapes and halve them lengthwise, so the cut face shows and the seeds are exposed.",
        "Cut large seedless ones into quarters. There is no need to peel them; the bird will do it.",
        "Use a steady platform or the ground near a shrub. Cardinals prefer a tray or the ground to a swinging perch [2].",
        "Mix four or five halves into the sunflower seed the first time. A cardinal that comes for seed will try what lies next to it.",
        "Offer them at first or last light, when cardinals visit most [3], and take up what is left the same evening.",
        "Skip raisins coated in anything, grape jelly with added syrup, and fruit that has begun to ferment.",
      ],
    },
    {
      heading: "A wild vine beats the fruit bowl",
      paragraphs: [
        "Two parks near Charlottesville, Virginia, show that the old pattern holds. During late winter 2022 observers wrote down each item cardinals ate in ten-minute watches. Out of everything on the list, only wild grape and tuliptree seeds were eaten in both the city park and the rural one [4].",
        "If a wild grape already climbs your back fence, keep it and cut it back only where it smothers a tree you want. The bark has a second use: Maryland's guide lists grape vine among the materials in a cardinal's nest [2]. Our page on [how to attract cardinals](/how-to-attract/northern-cardinal) covers the shrubs to put beside it.",
      ],
    },
    {
      heading: "What to offer if the grapes are ignored",
      paragraphs: [
        "Many cardinals will walk straight past fruit to the black-oil sunflower, the food they like best at feeders across their range [3]. That is no failure. If you want to try another fruit, halved [apples for cardinals](/bird-food/apples/northern-cardinal) have a state agency behind them, and they carry seeds of their own.",
      ],
    },
  ],
  faqHeading: "Cardinals and grapes, answered briefly",
  faq: [
    { question: "Are grape seeds safe for cardinals?", answer: "Yes. Crushed grape seed was one of the largest items in their natural food, at 17 percent from November to April [1]. This is a bird that also cracked acorns and, once, a hickory nut." },
    { question: "Do baby cardinals get grapes?", answer: "Hardly any. Four nestlings examined had eaten 95 percent animal food, chiefly beetles, caterpillars, grasshoppers and cicadas [3]. Leave the feeding of chicks to their parents." },
    { question: "Will cardinals damage my grapevines?", answer: "It would be unusual. No cultivated fruit turned up in the 498 birds [1], and cardinals do not descend in large flocks at harvest. Look to robins and starlings first." },
    { question: "How many grapes should I put out for a pair?", answer: "Two or three, cut up. They spoil within a day, and a pair of cardinals eats small meals between visits to cover." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Cardinals eat grapes, wild ones most of all, cracking them mainly for the seeds.",
    preparation: "Washed and halved lengthwise, seeded if possible; large seedless grapes quartered.",
    amount: "Two or three grapes a day for a pair, beside their usual seed.",
    evidence: "Species-level",
    sourceIds: [1, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["raisins", "blueberries", "pumpkin-seeds"],
  sources: [
    { id: 1, label: "W. L. McAtee: Food Habits of the Grosbeaks, USDA Biological Survey Bulletin 32 (1908), Internet Archive", url: "https://archive.org/details/foodhabitsofgros32mcat", accessed: READ },
    { id: 2, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Northern Cardinal", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wacardinal.aspx", accessed: READ },
    { id: 3, label: "Birds of the World, Cornell Lab of Ornithology: Northern Cardinal, Diet and Foraging", url: "https://birdsoftheworld.org/bow/species/norcar/cur/foodhabits", accessed: READ },
    { id: 4, label: "Staengl: Winter Diet of the Northern Cardinal in Central Virginia, The Raven 95 (2024)", url: "https://www.virginiabirds.org/s/Article-1-Staengl-2024-final-revision.pdf", accessed: READ },
  ],
};
