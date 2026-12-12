import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "blue-jay",
  food: "eggshells",
  foodSlug: "eggshells",
  bird: { slug: "blue-jay", plural: "Blue Jays" },
  keyword: "can blue jays eat eggshells",
  title: "Can Blue Jays Eat Eggshells? Yes, and Paint Is Why",
  description: "Can blue jays eat eggshells? Yes, baked and crushed. Jays take calcium more than other feeder birds, and shells can stop them chipping paint off a house.",
  h1: "Can Blue Jays Eat Eggshells?",
  image: photo("ask-eggshells-blue-jay", "Blue Jay standing on a ledge with scattered seed, for readers asking can blue jays eat eggshells", "A Blue Jay beside a scatter of seed."),
  intro: [
    "Can blue jays eat eggshells? Yes. Baked, crushed chicken eggshells are safe for Blue Jays, who seek out calcium more eagerly than any other bird that Project FeederWatch has asked its observers about [1]. Most songbirds use shells in the nesting season only. Jays gather them in the dead of winter. For other species, start at [eggshells for birds](/bird-food/eggshells).",
    "Many people arrive at this question by way of a strange noise: something is hammering on the house, and the paint is coming off in flakes. That story holds the best evidence there is.",
  ],
  sections: [
    {
      heading: "The New Hampshire house that jays were taking apart",
      paragraphs: [
        "In the winter of 2000 to 2001 Deborah Jasak of Hopkinton, New Hampshire, woke each morning to jays pounding on her walls. They knocked off chips of paint and flew down to collect them. After other attempts failed she tried eggshells, two to three cups a day, supplied by local bakers. The chipping stopped. Whenever new snow buried the shells, it began again [1].",
        "FeederWatch asked around and heard the same from the northeastern states and eastern Canada. A pattern appeared: snow on the ground, pale paint, and jays. Limestone, a source of calcium, is a common ingredient in paint [1].",
        "The trouble has not gone away. In 2025 New Hampshire Public Radio talked to a homeowner whose trail camera recorded 12 to 15 jays a day at her wall [2].",
      ],
    },
    {
      heading: "Verdict on eggshells for Blue Jays",
      slot: "verdict",
      paragraphs: [
        "This is species-level evidence, though it comes from observers and not a controlled trial. In a 1997 count run with Cornell Lab researchers, 39 percent of those taking part saw Blue Jays at supplemental calcium, more than double the figure for any other species [1].",
      ],
    },
    {
      heading: "Eating or hoarding? What jays do with the shell",
      paragraphs: [
        "Both, probably, but hoarding comes first. The researchers do not think jays swallow the paint. They believe the birds carry it off in the crop, a pouch in the neck, and stash it [1]. That is how this species treats most things. The Audubon guide describes jays burying acorns in the ground [3], and one New Hampshire naturalist put it simply: a scatter hoarder stashes stuff, with no plan for spring in mind [2].",
        "The calcium would be useful later. A female lays a clutch of two to seven eggs [4], each wrapped in shell of her own making. She is building in spring from whatever the territory holds. Researchers link the northeastern habit to acid rain, which strips calcium out of the soil [1].",
        "There is also a humbler, older link. When the Department of Agriculture examined 530 jay stomachs, 39 birds had fed on hen's eggs, and much of it had come from rubbish heaps [5]. Jays were taking our eggshells before anyone offered them.",
      ],
    },
    {
      heading: "How to prepare eggshells for jays",
      paragraphs: ["Raw shells can carry Salmonella [7], so heat is the one step you cannot leave out. The sources differ slightly on time."],
      table: {
        caption: "Three ways to sterilize shells",
        headers: ["Who", "Method", "Comment"],
        rows: [
          ["Project FeederWatch [1]", "Boil, or bake at 250°F for 20 minutes", "The version we would follow"],
          ["New Hampshire homeowner [2]", "Rinse, bake at 275°F for about 20 minutes, crush with a potato masher", "Same time, slightly hotter"],
          ["BirdNote for Audubon [6]", "Rinse, bake at about 250°F for 10 minutes, then crush", "Meant to dry the shell without browning it"],
        ],
      },
      after: [
        "Break them into flakes about as wide as a pencil eraser. A jay is a big songbird with a strong bill, and pieces that size are easy to see against dirt and quick to gather. Wash your hands and the tray afterward.",
      ],
    },
    {
      heading: "Can blue jays eat eggshells instead of my paint?",
      paragraphs: [
        "Often, not always. Jasak's jays changed their habits. The 2025 homeowner put out shells as well, and reported that the birds had moved to another part of her house [2]. Treat shells as a cheap first try.",
      ],
      list: [
        "Begin when you see the first chips, because a flock that has settled on a wall is harder to shift.",
        "Put the shells in plain view on a board or platform near the damaged side, then move it a few feet farther away every couple of days.",
        "Offer far more than you would for other birds. Two or three cups a day solved the Hopkinton case [1]. Ask a bakery or a diner to save shells.",
        "Sweep off snow each morning. Buried shells were exactly when the damage resumed [1].",
        "Keep going until the ground is clear, then drop to a small handful for the nesting months.",
      ],
      after: [
        "Houses built before 1978 are more likely to have lead paint [8]. If yours is one, chips on the ground are a hazard to children and pets as well as birds, so clean them up with proper care or hire a certified contractor.",
      ],
    },
    {
      heading: "Do eggshells teach jays to raid nests?",
      paragraphs: [
        "People worry about this because jays do rob nests. The record is milder than their reputation. Of those 530 stomachs, six held remains of wild birds or their eggs [5]. We found no study showing that crushed, baked shell leads a jay to eggs, and a flat white flake looks little like a blue egg in a cup of twigs. Crushing it well is still sensible.",
      ],
    },
    {
      heading: "Other ways to give a jay calcium",
      paragraphs: [
        "Crushed oyster shell, sold for laying hens, needs no baking. Leaf litter left under shrubs shelters snails, which are a natural source and one that Blue Jays eat [3]. For everyday food, whole peanuts are the great favorite, and a [peanut feeder](/feeders/peanut-feeder) keeps them busy away from your siding. They also accept [peanut butter](/bird-food/peanut-butter/blue-jay) in cold weather.",
      ],
    },
  ],
  faqHeading: "Blue Jays, eggshells and calcium",
  faq: [
    { question: "When do Blue Jays want eggshells most?", answer: "Reports peak in winter with snow on the ground [1]. The 2025 homeowner also planned to put shells out in April or May, just before laying [2]." },
    { question: "Can I mix the shells into birdseed?", answer: "You can, but jays find them faster on a separate tray, and you will be able to see how much goes." },
    { question: "Is the thin skin inside the shell a problem?", answer: "No. It dries in the oven. Rinse away any raw egg first, since that is what smells and draws raccoons." },
    { question: "Do only female jays collect shells?", answer: "Nobody could tell you from the window, because the sexes look alike. Both build the nest and feed the young [3], but only she lays the eggs." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Blue Jays readily collect sterilized, crushed eggshells, in winter as well as before laying.",
    preparation: "Rinse, boil or bake at 250°F for 20 minutes, cool and crush into small flakes.",
    amount: "A small handful in nesting season; two to three cups a day if jays are chipping paint.",
    evidence: "Species-level",
    sourceIds: [1, 2, 5],
    reviewedAt: null,
  },
  relatedFoods: ["peanut-butter", "pumpkin-seeds", "popcorn"],
  sources: [
    { id: 1, label: "Project FeederWatch: Blue Jays Eating House Paint", url: "https://feederwatch.org/blog/blue-jays-eating-house-paint/", accessed: READ },
    { id: 2, label: "New Hampshire Public Radio, Something Wild: Why are blue jays eating paint off my house? (2025)", url: "https://www.nhpr.org/show/something-wild/2025-02-21/something-wild-why-are-blue-jays-eating-paint-off-my-house", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Blue Jay", url: "https://www.audubon.org/field-guide/bird/blue-jay", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation Field Guide: Blue Jay", url: "https://mdc.mo.gov/discover-nature/field-guide/blue-jay", accessed: READ },
    { id: 5, label: "F. E. L. Beal: Some Common Birds Useful to the Farmer, USDA Farmers' Bulletin 630 (Project Gutenberg)", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 6, label: "BirdNote for Audubon: Give Nesting Birds a Calcium Boost By Saving Your Leftover Eggshells (2019)", url: "https://audubon.org/news/give-nesting-birds-calcium-boost-saving-your-leftover-eggshells", accessed: READ },
    { id: 7, label: "U.S. Food and Drug Administration: What You Need to Know About Egg Safety", url: "https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety", accessed: READ },
    { id: 8, label: "U.S. Environmental Protection Agency: Protect Your Family from Sources of Lead", url: "https://www.epa.gov/lead/protect-your-family-sources-lead", accessed: READ },
  ],
};
