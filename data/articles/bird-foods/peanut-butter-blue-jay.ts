import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "blue-jay",
  food: "peanut butter",
  foodSlug: "peanut-butter",
  bird: { slug: "blue-jay", plural: "Blue Jays" },
  keyword: "can blue jays eat peanut butter",
  title: "Can Blue Jays Eat Peanut Butter? What Label to Buy",
  description: "Can blue jays eat peanut butter? Yes, in cold weather and with no xylitol. Why whole peanuts suit jays better, and how to give them a firm, safe mix.",
  h1: "Can Blue Jays Eat Peanut Butter?",
  image: photo("ask-peanut-butter-blue-jay", "Blue Jay lifting a peanut in its shell, for readers asking can blue jays eat peanut butter", "A Blue Jay picks out a peanut in the shell."),
  intro: [
    "Can blue jays eat peanut butter? Yes. It is a favorite of theirs, according to Minnesota ornithology writer Laura Erickson, who has fed and studied Blue Jays for decades [1]. Offer a plain kind in small, firm portions while the weather is cold. Our page on [peanut butter for birds](/bird-food/peanut-butter) compares brands and recipes for the whole yard.",
    "With a jay, two things need extra thought. One is an ingredient that can kill a bird within minutes. The other is the jay's habit of carrying food away, which a spread does not really allow.",
  ],
  sections: [
    {
      heading: "Peanut butter verdict for Blue Jays",
      slot: "verdict",
      paragraphs: [
        "Erickson names the species and the food together, and Utah State University Extension lists jays among the birds drawn to trees smeared with peanut butter or suet [2]. That is enough for us to call it species-level. No trial has measured how much they eat or how it affects them.",
        "Not everyone approves. The Ottawa Field-Naturalists' Club does not recommend peanut butter for any bird, because it is sticky enough to choke on, and says to cut it half and half with wheat germ or melted beef fat if you must use it [3]. Erickson, who watches birds at her own feeder each winter, has never seen a problem [4]. Mixing costs nothing, so we side with caution.",
      ],
    },
    {
      heading: "Read the label for xylitol first",
      paragraphs: [
        "Some reduced-sugar peanut butters are sweetened with xylitol, at times printed as birch sugar. Erickson singles it out in her advice on Blue Jays [1]. There is hard evidence behind her. Veterinarians described 29 wild Cape Sugarbirds, a South African species, that died after drinking homemade nectar made with xylitol from a feeder. Most were ill within 15 minutes, and the boldest feeders went first [5].",
        "Nobody has tested jays. But a jay is a bold feeder too, and there is no reason to take the chance. If the list of ingredients shows xylitol or birch sugar, keep that jar away from birds and dogs alike. If birds have already been at it, remove it and call a licensed wildlife rehabilitator about any that look weak or wobbly.",
      ],
    },
    {
      heading: "What a jay wants is something to carry",
      paragraphs: [
        "Watch a jay with nuts and you see the problem with a spread. Audubon reports that the bird's throat stretches to hold up to three large acorns, with one more in the tip of the bill, and that a single jay may bury as many as 5,000 in a season [6]. When Ohio researchers fitted acorns and chestnuts with radio tags, jays cached about 35 percent of them, mostly in shrubby young growth [7].",
        "Whole peanuts fit that routine. In the federal feeder trials of the late 1970s, peanut kernels drew Blue Jays more than any other food on the table [8]. Peanut butter has the same flavor without the handle. A jay can take a billful, but it cannot tuck a smear under the leaves for January.",
      ],
      table: {
        caption: "Peanuts in four forms, from a jay's point of view",
        headers: ["Form", "Can it be carried and stored?", "Best use"],
        rows: [
          ["Peanuts in the shell", "Yes, and it keeps jays busy", "Everyday treat on a platform"],
          ["Shelled kernels", "Yes, several at a time", "Top choice in the federal trials [8]"],
          ["Firm peanut butter dough", "In crumbs", "Cold mornings"],
          ["Smeared peanut butter", "Hardly", "Small amounts on bark or a log"],
        ],
      },
    },
    {
      heading: "A firm mix that jays can break apart",
      paragraphs: [
        "Penn State Extension publishes an old recipe called Marvel Meal. It is one part peanut butter, one part vegetable shortening, four parts cornmeal and one part flour, with sunflower seeds if you like [9]. We suggest it for jays because it sets hard enough to crumble.",
      ],
      ordered: true,
      list: [
        "Use ordinary peanut butter. Natural kinds separate, and the loose oil makes a greasy surface [4].",
        "Stir the ingredients until the dough no longer sticks to your fingers.",
        "Press it into a shallow tray, chill it, then cut it into half-inch cubes.",
        "Put six to eight cubes on a platform with a rim. Jays are the size of a robin or larger and want a flat place to stand.",
        "Add a few unsalted peanut halves on top, so the birds connect the two.",
        "Bring in leftovers at dusk, before raccoons find them.",
      ],
    },
    {
      heading: "Can blue jays eat peanut butter in summer?",
      paragraphs: [
        "We would stop by the time daytime temperatures pass 60°F or so. Erickson limits hers to winter and migration, since it spoils in heat and cornmeal does not prevent that [4]. The University of Arkansas raises a second point: oil from soft peanut butter can get on feathers, and from there onto eggs, where it may plug the pores of the shell and kill the embryo [10].",
        "Jays do not need it then in any case. In August grasshoppers alone made up nearly a fifth of the food of the jays that government biologists examined, and caterpillars were eaten in quantity too [11]. September is another matter. That is when the big flights of jays pass Lake Superior, and Erickson has counted two dozen on her platform feeder at once [1].",
      ],
    },
    {
      heading: "Sharing the feeder with smaller birds",
      paragraphs: [
        "Jays arrive, crests up, and everyone else leaves. The others usually come back once they see it is not a hawk [1]. If your dough vanishes before the chickadees get any, hang a second portion in a small log that swings. [Chickadees take peanut butter](/bird-food/peanut-butter/black-capped-chickadee) while clinging upside down, which a jay does badly.",
        "Another peace offering is a platform of whole peanuts across the yard. See [peanut feeders](/feeders/peanut-feeder) for designs that hold them in the shell. Buy nuts sold for people, because those are tested for aflatoxin and the ones sold for wildlife may not be [1].",
      ],
    },
  ],
  faqHeading: "Blue Jay and peanut butter questions",
  faq: [
    { question: "Will peanut butter stick a Blue Jay's bill shut?", answer: "We found no documented case in jays. Cold, stiff dough mixed with cornmeal is the simplest way to avoid the worry." },
    { question: "Does crunchy peanut butter suit jays better?", answer: "It seems logical, since the pieces can be picked out, but Erickson buys chunky herself and doubts that birds care much [4]." },
    { question: "Is salted peanut butter all right for jays?", answer: "Choose unsalted when you can. Georgia's wildlife agency says Blue Jays are among the birds attracted to salt and that proof of harm is lacking, yet its writer still avoids feeding it [12]." },
    { question: "Can young Blue Jays eat peanut butter?", answer: "Parents decide what the nestlings get, and insects are the right food. Never feed it by hand to a fledgling on the ground." },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Blue Jays like peanut butter, and a firm, xylitol-free mix is a good cold-weather extra.",
    preparation: "Plain, unsalted if possible, no xylitol; mixed with cornmeal and fat and cut into small cubes.",
    amount: "Six to eight half-inch cubes a day, from fall until early spring.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["eggshells", "pumpkin-seeds", "oats"],
  sources: [
    { id: 1, label: "Laura Erickson: Making Our Yards Safe for Blue Jays (2023)", url: "https://lauraerickson.substack.com/p/making-our-yards-safe-for-blue-jays", accessed: READ },
    { id: 2, label: "Utah State University Extension: Keeping Your Feathered Friends Fed This Winter", url: "https://extension.usu.edu/archive/keeping-your-feathered-friends-fed-this-winter", accessed: READ },
    { id: 3, label: "Ottawa Field-Naturalists' Club: All about feeding birds", url: "https://ofnc.ca/?p=5624", accessed: READ },
    { id: 4, label: "Laura Erickson's For the Birds: Feeding Birds, Part III: Peanuts and Peanut Butter (2022)", url: "https://blog.lauraerickson.com/2022/01/feeding-birds-part-iii-peanuts-and.html", accessed: READ },
    { id: 5, label: "Acute, Fatal, Presumptive Xylitol Toxicosis in Cape Sugarbirds, Journal of Avian Medicine and Surgery, abstract", url: "https://europepmc.org/article/MED/29327962", accessed: READ },
    { id: 6, label: "Audubon magazine: 10 Fun Facts About the Blue Jay", url: "https://www.audubon.org/magazine/10-fun-facts-about-blue-jay", accessed: READ },
    { id: 7, label: "Wright et al.: Tracking the Fate of Chestnuts and Acorns Cached by Blue Jays, Ecology and Evolution (2026), abstract", url: "https://doi.org/10.1002/ece3.74769", accessed: READ },
    { id: 8, label: "Geis: Relative Attractiveness of Different Foods at Wild Bird Feeders, U.S. Fish and Wildlife Service (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 9, label: "Penn State Extension: Winter Bird Feeding: The Basics", url: "https://extension.psu.edu/winter-bird-feeding-the-basics", accessed: READ },
    { id: 10, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 11, label: "F. E. L. Beal: Some Common Birds Useful to the Farmer, USDA Farmers' Bulletin 630 (Project Gutenberg)", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 12, label: "Georgia DNR Wildlife Resources Division, Out My Backdoor: Can Salt Harm Backyard Birds?", url: "https://georgiawildlife.com/out-my-backdoor-can-salt-harm-backyard-birds", accessed: READ },
  ],
};
