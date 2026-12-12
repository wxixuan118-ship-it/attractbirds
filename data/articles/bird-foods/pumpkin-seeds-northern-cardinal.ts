import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "northern-cardinal",
  food: "pumpkin seeds",
  foodSlug: "pumpkin-seeds",
  bird: { slug: "northern-cardinal", plural: "cardinals" },
  keyword: "can cardinals eat pumpkin seeds",
  title: "Can Cardinals Eat Pumpkin Seeds? They Have the Bill for It",
  description: "Can cardinals eat pumpkin seeds? Yes. Arkansas Extension lists cardinals among the takers. How their bill copes with a big seed, and how to introduce it.",
  h1: "Can Cardinals Eat Pumpkin Seeds?",
  image: photo("ask-pumpkin-seeds-northern-cardinal", "Female Northern Cardinal at a seed cylinder, for readers asking can cardinals eat pumpkin seeds", "A female Northern Cardinal at a seed feeder."),
  intro: [
    "Can cardinals eat pumpkin seeds? Yes. The University of Arkansas extension service names the Northern Cardinal as one of just three birds it expects at pumpkin or melon seeds [1]. Wash, dry and leave them plain. Cleaning and drying are the same for every bird, so our page on [pumpkin seeds for birds](/bird-food/pumpkin-seeds) has the oven settings.",
    "What is particular to cardinals is the bill. A pumpkin seed is broad, flat and slippery, and most birds at a feeder cannot do much with one. A cardinal can.",
  ],
  sections: [
    {
      heading: "Built to crack pumpkin seeds",
      paragraphs: [
        "W. L. McAtee, who studied 498 cardinals for the federal government in 1908, thought this was the only grosbeak that really used its massive bill for cracking and grinding hard seeds. He found acorns in a few birds, a hickory nut in one, and greenbrier seeds he called almost as hard as wood in two more [2]. Beside those, the papery shell of a pumpkin seed is light work.",
        "Width is the other question. In the early 1970s Mary Willson timed caged cardinals on sunflower seeds sorted by length and thickness. Males husked every size at the same speed. Females were quickest with short, thin seeds [3]. She put the birds' ease down to the size of the bill, which gives a broad base for turning a seed and biting down on it. Smaller finches let thick seeds slip.",
        "No one has run that test with pumpkin. If females do find wide seeds slower, a light chop would even things out.",
      ],
    },
    {
      heading: "Verdict: can cardinals eat pumpkin seeds safely?",
      slot: "verdict",
      paragraphs: [
        "Our level is species-level because Arkansas lists cardinal, Blue Jay and possibly catbird as birds drawn to this food [1]. Georgia's wildlife agency is more roundabout: it says many birds like pumpkin seeds as well as sunflower, then names the cardinal among those that love sunflower [4]. Neither published a count of visits.",
      ],
    },
    {
      heading: "Where pumpkin sits on a cardinal's list",
      paragraphs: [
        "Expect interest, not a rush. Nobody has ranked pumpkin against other seeds for this bird, but we do know what it would be competing with.",
      ],
      table: {
        caption: "Cardinals' response to common feeder seeds, with pumpkin for comparison",
        headers: ["Seed", "What was found", "Kind of evidence"],
        rows: [
          ["Black-oil sunflower", "First choice of cardinals in Maryland, about twice as attractive as gray striped [5]", "Counted feeder visits"],
          ["Black striped sunflower", "Second [5]", "Counted feeder visits"],
          ["Browntop millet", "Eaten as readily as black-oil sunflower [6]", "22 captive cardinals"],
          ["Safflower", "Listed as a favorite by Maryland DNR [7]", "Agency advice"],
          ["Pumpkin", "Cardinal named as a taker [1]", "Agency advice"],
        ],
      },
      after: [
        "The millet result surprises people who think of it as sparrow food. It also shows that a cardinal is not simply looking for the biggest seed in the dish.",
      ],
    },
    {
      heading: "Introducing the seeds to a cautious pair",
      paragraphs: ["Cardinals stick to what they know. Georgia's columnist suggests hiding the new food in the old one [4], and that suits them well."],
      ordered: true,
      list: [
        "Start with a tray the birds already use. Cardinals like platforms and the ground better than perches [7].",
        "Spread black-oil sunflower as usual and drop eight or ten dry pumpkin seeds on top [4].",
        "Leave half of them whole and snap the others across the middle, then see which go first.",
        "Put them out in late afternoon. Cardinals feed through the day but are most regular near dawn and dusk [8], when there are fewer jays about.",
        "Look under the tray next morning. Split, empty shells mean the seed was opened; whole ones mean it was tossed aside.",
        "If they are eaten, work up to a tablespoon a day per pair and keep sunflower as the main food.",
      ],
    },
    {
      heading: "October timing suits cardinals",
      paragraphs: [
        "Pumpkins arrive just as a cardinal's diet turns. In McAtee's records insects and other animals fell from 78 percent of the food in May to about 5 percent in January [2]. By Halloween the birds are becoming seed eaters again, and they stay all winter, so a frozen bag of seed will still be useful in January. Georgia says dried seeds keep up to three months in the freezer [4].",
        "The flesh may interest them too. The same Georgia writer lists cardinals among birds that might come to a pan of pumpkin pieces mixed with apple and pear [4]. Keep that to a small dish that you empty each evening.",
        "Spring is the time to stop. Growing chicks need insects, and the examined nestlings had eaten very little plant food of any kind [2].",
      ],
    },
    {
      heading: "Mistakes that put cardinals off",
      paragraphs: [
        "The first is using the leftovers from your own roasting tray. The National Wildlife Federation asks people to skip salt and seasoning on seeds meant for wildlife [9]. The second is loading them in a tube. Pumpkin seeds jam small ports, and a cardinal is too big to sit comfortably at most of them anyway.",
        "The third is mixing damp seed into a hopper, where it can spoil the whole batch [9]. If you have more than a week's worth, freeze it and bring out a handful at a time.",
      ],
    },
    {
      heading: "If you have no pumpkin",
      paragraphs: [
        "You are missing a treat, nothing more. Black-oil sunflower does the same job better all year. For something natural to crack, cardinals get much of their winter food from [wild grape seeds](/bird-food/grapes/northern-cardinal), and they take tuliptree, dogwood and hackberry as well [2]. Our [cardinal guide](/how-to-attract/northern-cardinal) sets out feeder, water and cover together.",
      ],
    },
  ],
  faqHeading: "More on cardinals and pumpkin seeds",
  faq: [
    { question: "Do I need to shell pumpkin seeds for cardinals?", answer: "No. Opening the shell is what the bill is for. Shelled green kernels are fine if unsalted, but every other bird in the yard will want those as well." },
    { question: "Are squash or melon seeds an equal choice?", answer: "Arkansas treats melon and pumpkin seeds alike and names the cardinal for both [1]. Dry them the same way. We have no separate record for squash." },
    { question: "Why did my cardinal pick up a pumpkin seed and drop it?", answer: "Testing is normal. A bird may reject a seed that is damp, empty or simply strange. Offer fresh dry ones on top of sunflower for a week before you decide." },
    { question: "Will pumpkin seeds keep a cardinal's feathers red?", answer: "There is no evidence for that. The pigments come from carotenoids, and fruit and insects are better sources than most seeds [8]." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Cardinals can crack whole pumpkin seeds and are named by an extension service as birds that take them.",
    preparation: "Rinsed, fully dried, plain and unsalted; whole or snapped in half on a tray.",
    amount: "Start with eight to ten seeds, up to about a tablespoon a day per pair.",
    evidence: "Species-level",
    sourceIds: [1, 4],
    reviewedAt: null,
  },
  relatedFoods: ["popcorn", "peanut-butter", "grapes"],
  sources: [
    { id: 1, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 2, label: "W. L. McAtee: Food Habits of the Grosbeaks, USDA Biological Survey Bulletin 32 (1908), Internet Archive", url: "https://archive.org/details/foodhabitsofgros32mcat", accessed: READ },
    { id: 3, label: "Mary F. Willson: Seed Size Preference in Finches, The Wilson Bulletin (1972), Internet Archive", url: "https://archive.org/details/biostor-200098", accessed: READ },
    { id: 4, label: "Georgia DNR Wildlife Resources Division, Out My Backdoor: Turning the Jack-O'-Lantern into Wildlife Treats", url: "https://georgiawildlife.com/out-my-backdoor-turning-jack-o’-lantern-wildlife-treats", accessed: READ },
    { id: 5, label: "Geis: Relative Attractiveness of Different Foods at Wild Bird Feeders, U.S. Fish and Wildlife Service (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 6, label: "LeBlanc and Otis: Preferences by Mourning Doves and Two Granivorous Songbirds for Selected Seeds, SEAFWA proceedings 52", url: "https://seafwa.org/sites/default/files/journal-articles/LEBLANC-324-335.pdf", accessed: READ },
    { id: 7, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Northern Cardinal", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wacardinal.aspx", accessed: READ },
    { id: 8, label: "Birds of the World, Cornell Lab of Ornithology: Northern Cardinal, Diet and Foraging", url: "https://birdsoftheworld.org/bow/species/norcar/cur/foodhabits", accessed: READ },
    { id: 9, label: "National Wildlife Federation blog: How to Recycle Halloween Pumpkins for Wildlife", url: "https://blog.nwf.org/2014/10/how-to-recycle-halloween-pumpkins-for-wildlife/", accessed: READ },
  ],
};
