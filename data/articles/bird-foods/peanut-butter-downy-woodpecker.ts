import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "downy-woodpecker",
  food: "peanut butter",
  foodSlug: "peanut-butter",
  bird: { slug: "downy-woodpecker", plural: "Downy Woodpeckers" },
  keyword: "can downy woodpeckers eat peanut butter",
  title: "Can Downy Woodpeckers Eat Peanut Butter? Log Feeder Tips",
  description: "Can downy woodpeckers eat peanut butter? Yes, the chunky kind is a known favorite after suet. Make a log that fits their feet, tail and long tongue.",
  h1: "Can Downy Woodpeckers Eat Peanut Butter?",
  image: photo("ask-peanut-butter-downy-woodpecker", "Downy Woodpecker on a suet cage, for readers asking can downy woodpeckers eat peanut butter", "A Downy Woodpecker at a suet feeder."),
  intro: [
    "Can downy woodpeckers eat peanut butter? Yes. The Buffalo Bill Center of the West lists chunky peanut butter among the foods Downy Woodpeckers like at feeders, with suet as the favorite [1]. Press small amounts into holes in an upright log, in cold weather only. For labels and mixes that apply to every bird, read [peanut butter for birds](/bird-food/peanut-butter).",
    "The food suits the bird for a reason. A Downy spends its day picking soft, fatty things out of small holes in wood, and a log with peanut butter in it is nearly the same job.",
  ],
  sections: [
    {
      heading: "A tongue made for holes, and what peanut butter asks of it",
      paragraphs: [
        "In his 1911 bulletin on woodpeckers F. E. L. Beal described the family's tongue as the strangest part of its anatomy. It is long and nearly cylindrical, usually ends in a hard point with barbs, and is anchored by slender bones that curl up around the back of the skull. The bird can push it far out to pull grubs and ants from their tunnels [2].",
        "So a half-inch hole packed with nut butter holds no mystery for a Downy. It clings beside the opening, leans on its stiff tail and takes small bites with a stubby bill. Other birds must hover or stretch for the same meal.",
      ],
    },
    {
      heading: "Can downy woodpeckers eat peanut butter safely? Verdict",
      slot: "verdict",
      paragraphs: [
        "One museum account names this species and this food directly, and the American Bird Conservancy suggests unsalted peanut butter for woodpeckers in general [3]. We treat that as species-level, but on modest footing: no one has published counts. Canada's Ottawa Field-Naturalists' Club would rather you did not offer it to any bird because of the choking risk, or only at half strength with wheat germ or beef fat [4]. Laura Erickson, who runs a log feeder in Minnesota, has never seen a tongue stick [5]. Keep the mix stiff and the worry mostly goes away.",
      ],
    },
    {
      heading: "Natural foods that peanut butter resembles",
      paragraphs: [
        "Beal's team examined 723 Downy stomachs from 33 states, Washington and Canada. About three-quarters of the food was animal, led by beetles and their larvae and by ants. Plant food made up the rest [2]. Three items in the list help explain a taste for peanuts and fat.",
      ],
      table: {
        caption: "Rich items in the Downy Woodpecker's yearly food, after Beal 1911 [2]",
        headers: ["Food", "Share of the year's diet", "Likeness to peanut butter"],
        rows: [
          ["Acorns, beechnuts and other nuts", "8.2%, most in January", "Plant fat and protein in winter"],
          ["Poison ivy and related berries", "5.9%, found in 86 birds", "Waxy coating around a hard seed"],
          ["Wood-boring beetle larvae", "Nearly 14%", "Soft, fatty food dug from a hole"],
        ],
      },
      after: [
        "He also found that the Downy pecks wood far less than its larger double, the Hairy Woodpecker. It prefers prey near the surface. Fill the holes to the rim and do not make it dig.",
      ],
    },
    {
      heading: "Build a peanut butter log for a Downy",
      paragraphs: ["Any untreated branch with rough bark will do. Laura Erickson's husband made hers from a broken birch limb, and these sizes follow it [5]."],
      ordered: true,
      list: [
        "Cut a piece about 3 inches thick and 18 inches long.",
        "Drill holes 1 to 1½ inches wide and no more than ¾ inch deep, staggered up all sides.",
        "Leave off the pegs. A woodpecker needs bark, and perches only help starlings.",
        "Screw in an eye at the top and hang the log 5 feet up or higher, close to a tree trunk.",
        "Fill two or three holes with chunky, unsalted peanut butter mixed with cornmeal until it holds its shape.",
        "Scrape out the old filling every few days and scald the log once a month.",
      ],
    },
    {
      heading: "Males, females and the rest of the flock",
      paragraphs: [
        "You can tell the pair apart by the red patch on the back of the male's head. Audubon notes that males and females keep to separate feeding areas in fall and early winter and come together by late winter [6]. If your log seems to belong to one bird, hang a second on the other side of the yard.",
        "Downies also trail after chickadees and titmice in the cold months. When researchers in Ohio removed the small birds from several woodlots, the woodpeckers left behind spent more time on the lookout [7]. They seem to rely on their companions as sentries. Feeding the [chickadees peanut butter](/bird-food/peanut-butter/black-capped-chickadee) nearby may make a Downy more at ease at its own log.",
      ],
    },
    {
      heading: "Peanut butter mistakes that cost you woodpeckers",
      paragraphs: [
        "Bacon grease is the first. A children's nature guide from Boulder County, Colorado, uses it in a suet recipe for these very woodpeckers [8], while the University of Arkansas advises against drippings because of the meat preservatives [9]. Plain lard or beef suet avoids the argument.",
        "Warm weather is the second. Soft peanut butter can foul feathers, and the oil can pass to eggs and block the pores of the shell [9]. Stop before the pair starts to nest. Their chicks are raised on billfuls of insects [6].",
        "The third is the wrong jar. Avoid xylitol in any form, and natural brands that separate. Starlings are the fourth problem, as they like peanut butter as much as any woodpecker does. They are poor at clinging to a swinging log that has no perch.",
      ],
    },
    {
      heading: "If you would rather not use peanut butter",
      paragraphs: [
        "Nothing is lost. Suet is the Downy's first choice, and cages that make a bird hang or brace itself are described under [suet feeders](/feeders/for/suet). Shelled peanuts in a mesh [peanut feeder](/feeders/peanut-feeder) give the same nutrition with no mess. Best of all is a dead limb left on the tree where it is safe to do so. It offers insects, a drumming post and perhaps a place to nest.",
      ],
    },
  ],
  faqHeading: "Downy Woodpecker and peanut butter FAQ",
  faq: [
    { question: "Do Hairy Woodpeckers eat peanut butter as well?", answer: "The advice for woodpeckers in general covers them [3]. They are bigger and shyer, and a thicker log gives them more to hold." },
    { question: "Will peanut butter stop a Downy drumming on my house?", answer: "Probably not. Drumming is how both sexes mark a territory and find a mate in late winter [6]. It is not a search for food." },
    { question: "Should I choose smooth or chunky for woodpeckers?", answer: "Chunky is the kind named for this species [1], and the pieces make it stiffer. Smooth works if you add more cornmeal." },
    { question: "Can young Downies eat it when parents bring them?", answer: "By the time they follow adults around in June it is too warm for peanut butter. Offer shelled peanuts or a no-melt suet cake." },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Downy Woodpeckers like peanut butter, chunky above all, and take it well from holes in a log.",
    preparation: "Unsalted, no xylitol, thickened with cornmeal and pressed flush into drilled holes.",
    amount: "Two or three small holes filled, renewed every few days in cold weather.",
    evidence: "Species-level",
    sourceIds: [1, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["pumpkin-seeds", "oranges", "apples"],
  sources: [
    { id: 1, label: "Buffalo Bill Center of the West: Downy Woodpeckers: Small Drummers (2024)", url: "https://centerofthewest.org/2024/10/29/downy-woodpeckers/", accessed: READ },
    { id: 2, label: "F. E. L. Beal: Food of the Woodpeckers of the United States, USDA Biological Survey Bulletin 37 (1911), Internet Archive", url: "https://archive.org/details/foodofwoodpecker37beal", accessed: READ },
    { id: 3, label: "American Bird Conservancy: This Winter, Make Your Backyard a Safe Haven for Birds", url: "https://abcbirds.org/news/winter-backyard-birds/", accessed: READ },
    { id: 4, label: "Ottawa Field-Naturalists' Club: All about feeding birds", url: "https://ofnc.ca/?p=5624", accessed: READ },
    { id: 5, label: "Laura Erickson's For the Birds: Feeding Birds, Part III: Peanuts and Peanut Butter (2022)", url: "https://blog.lauraerickson.com/2022/01/feeding-birds-part-iii-peanuts-and.html", accessed: READ },
    { id: 6, label: "Audubon Field Guide: Downy Woodpecker", url: "https://www.audubon.org/field-guide/bird/downy-woodpecker", accessed: READ },
    { id: 7, label: "Benefits to satellite members in mixed-species foraging groups, Animal Behaviour (1998), abstract", url: "https://europepmc.org/article/MED/9787042", accessed: READ },
    { id: 8, label: "Boulder County Nature Detectives: woodpecker issue (PDF)", url: "https://assets.bouldercounty.gov/wp-content/uploads/2017/11/nature-detectives-woodpeckers.pdf", accessed: READ },
    { id: 9, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
  ],
};
