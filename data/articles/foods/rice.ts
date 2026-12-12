import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "rice",
  food: "rice",
  foodSlug: "rice",
  keyword: "can birds eat rice",
  title: "Can Birds Eat Rice? The Wedding Myth, Tested",
  description: "Can birds eat rice? Yes, cooked or raw, as long as it is plain. See how a Kentucky biologist tested the exploding bird story and how to serve leftovers.",
  h1: "Can Birds Eat Rice, Cooked or Uncooked?",
  image: photo("food-rice", "Dry white rice in a red bowl, the grain behind the question can birds eat rice", "Uncooked white basmati rice."),
  intro: [
    "Can birds eat rice? Yes. Plain rice does not make birds swell up or burst, and wild birds from Bobolinks to ducks feed on raw grain in rice fields every year. Cooked leftovers are fine too in small helpings, provided no salt, sauce or fried seasoning came with them. For the wider menu, see [what to feed birds](/bird-food) in an American yard.",
    "The question usually comes from a wedding invitation asking guests to throw petals. That request has a history, and a biology class in Kentucky went to the trouble of testing it.",
  ],
  sections: [
    {
      heading: "Where the exploding bird story came from",
      paragraphs: [
        "In 1985 a Connecticut legislator, Mae Schmidle, proposed a bill called An Act Prohibiting the Use of Uncooked Rice at Nuptial Affairs, with a $50 fine. She said ministers had told her of dead birds on the morning after weddings. Local ornithologists replied that they had never seen or heard of such a thing [1].",
        "Three years later the advice columnist Ann Landers printed the same warning. She had to follow it with a letter from Steven Sibley, a Cornell ornithologist, who explained that rice needs boiling before it expands and that a bird's gizzard grinds up what it swallows [2].",
      ],
    },
    {
      heading: "Can birds eat rice without harm? The experiment",
      paragraphs: [
        "James Krupa, a biologist at the University of Kentucky, asked 600 students in 2002 whether throwing rice at a wedding was safe. Forty-five percent said no, and gave exploding birds as the reason [2]. So the class measured it, and the results went into The American Biology Teacher in 2005 [1].",
        "Ordinary white rice soaked in water grew by about a third. Bird seed grew by more. Only instant rice, which has already been cooked and dried, swelled dramatically, and even that failed to break any of the model crops the students built to imitate a bird's throat pouch [1].",
        "Krupa then gave 60 of his own doves and pigeons nothing but instant rice and water, for a day by one account and 12 hours by another [1][2]. None showed pain, injury or illness [1]. So short a trial with one family of birds is not proof for every species, but it is far more than the myth ever had behind it.",
      ],
      table: {
        caption: "How much dry grain grew after soaking, from Krupa's classroom tests [1]",
        headers: ["Grain", "Change in volume", "What to make of it"],
        rows: [
          ["Plain white rice", "Up 33%", "Less than ordinary seed"],
          ["Bird seed", "Up 40%", "Eaten at feeders every day"],
          ["Instant rice, white or brown", "2.4 to 2.7 times the starting volume", "No harm seen in 60 birds, but best skipped"],
        ],
      },
    },
    {
      heading: "The verdict for leftover rice",
      slot: "verdict",
      paragraphs: [
        "The RSPCA includes cooked rice in its list of scraps for garden birds [3]. The Woodland Trust approves both cooked and raw grains if they are unsalted, suggests rinsing off the starch first, and says not to use instant rice [4].",
        "Dissent exists. The Audubon Society of Rhode Island argues that birds' digestive systems cannot process cooked food [5], and the RSPB now tells people to leave out cooked food of any kind because it can attract rats [6]. An older RSPB page took the opposite view of rice and recommended it in severe winter weather [7]. We read that as a case for tiny portions and prompt tidying, not for alarm.",
      ],
    },
    {
      heading: "Wild birds that live on rice",
      paragraphs: [
        "The [Mourning Dove](/birds/mourning-dove) in your yard is unlikely to have seen a paddy, but other American birds depend on them. Bobolinks were once nicknamed ricebirds in the South, where flocks damaged the crop on migration [8]. Feathers grown in South America show that rice makes up about a third of their winter diet, according to biologist Rosalind Renfrew [9].",
        "Ducks use the crop after harvest. In flooded fields of the Mississippi Alluvial Valley, researchers estimated that waterfowl ate 48 percent of the waste rice on the ground in one winter and 25 percent in the next [10]. All of that grain was raw, dry or soaked in cold water, which is exactly the form the wedding story calls deadly.",
      ],
    },
    {
      heading: "Will backyard birds actually eat rice?",
      paragraphs: [
        "Do not expect a crowd. In the federal feeder study led by Aelred Geis, no species found raw rice nearly as attractive as sunflower or white millet [11]. The RSPB observed that uncooked grains are taken by pigeons, doves and pheasants but seldom by anything smaller [7].",
        "Soft cooked grains are easier for small bills, which is probably why the RSPB said all sorts of birds would take them in hard weather. Those are British observations. We found no American record of which feeder species prefer them.",
      ],
    },
    {
      heading: "How to serve rice to wild birds",
      paragraphs: [
        "These serving sizes are ours, set low so that nothing is left to spoil:",
      ],
      list: [
        "Cooked: one or two tablespoons, cooled, with the clumps broken up so that single grains can be picked out.",
        "Raw: a small pinch mixed through millet on the ground for doves. Rinse it and let it dry first.",
        "Never: fried rice, pilaf, rice from a takeout box, or anything cooked in stock, butter or salted water.",
        "Timing: put it out in the morning and take up what is left by midday in warm weather, or by dusk in winter.",
      ],
      after: [
        "Researchers at Utrecht University, who ranked common handouts for ducks, placed plain rice in the middle. It gives energy, but a lot of it crowds out other nutrients, and a large raw helping could cause a sore stomach [12].",
      ],
    },
    {
      heading: "Better choices than rice",
      paragraphs: [
        "White millet costs little, stays fresh for longer and suits the same ground-feeding birds. If you are clearing cupboards, dry [oats](/bird-food/oats) are simpler than cooked grains, and plain [potatoes](/bird-food/potatoes) are another leftover with rules of their own.",
        "As for the wedding, bird safety is no reason to ban rice. Slippery steps are. Snopes points out that loose grains on a hard floor can send a guest flying [1].",
      ],
    },
  ],
  faqHeading: "Rice questions people ask",
  faq: [
    { question: "Is brown rice better than white for birds?", answer: "The RSPB treated the two alike when cooked without salt [7]. Pick whichever you have left over." },
    { question: "Can I put out wild rice or a seasoned rice mix?", answer: "Check the packet. Boxed mixes often come with a salty seasoning sachet, which should never go to birds. Plain grains of any color are the only kind to share." },
    { question: "Can a hummingbird feeder be filled with rice water?", answer: "No. Hummingbirds need plain sugar water, one part white sugar to four parts water [13], and starch has no place in the feeder." },
    { question: "My neighbor says rice killed a pigeon. Could it?", answer: "Something else is the likelier cause. The Cornell Lab of Ornithology knows of no documented bird death from eating rice, as Popular Science reports [14]. If you find a bird that looks ill, ring a wildlife rehabilitator and describe its signs." },
  ],
  sources: [
    { id: 1, label: "Snopes: Is Throwing Rice at Weddings Bad for Birds? (summarizes Krupa, The American Biology Teacher, 2005)", url: "https://www.snopes.com/fact-check/against-the-grain", accessed: READ },
    { id: 2, label: "Live Science: Does Wedding Rice Make Birds Explode?", url: "https://www.livescience.com/32624-does-wedding-rice-make-birds-explode.html", accessed: READ },
    { id: 3, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 4, label: "Woodland Trust: Feeding winter birds", url: "https://www.woodlandtrust.org.uk/blog/2018/02/feeding-winter-birds/", accessed: READ },
    { id: 5, label: "Audubon Society of Rhode Island: Tips to Help Birds During Winter Weather (updated 2025)", url: "https://asri.org/news-events/articles-2020-01/brrr-feeding-audubon-offers-tips-to-help-birds-during-winter-weather.html", accessed: READ },
    { id: 6, label: "RSPB: How and what to feed your garden birds", url: "https://www.rspb.org.uk/helping-nature/what-you-can-do/activities/open-a-bird-cafe", accessed: READ },
    { id: 7, label: "RSPB: What do birds eat (archived 2020 page)", url: "https://web.archive.org/web/2020/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/", accessed: READ },
    { id: 8, label: "Audubon Field Guide: Bobolink", url: "https://www.audubon.org/field-guide/bird/bobolink", accessed: READ },
    { id: 9, label: "The Wildlife Society: Bobolinks' reliance on rice raises new concerns", url: "https://wildlife.org/bobolinks-reliance-on-rice-raises-new-concerns/", accessed: READ },
    { id: 10, label: "USGS Publications Warehouse: Depletion of rice as food of waterfowl wintering in the Mississippi Alluvial Valley (2009), abstract", url: "https://pubs.usgs.gov/publication/70003393", accessed: READ },
    { id: 11, label: "Geis, Relative Attractiveness of Different Foods at Wild Bird Feeders, USFWS Special Scientific Report, Wildlife No. 233 (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 12, label: "Utrecht University: What to feed ducks, according to science (2021)", url: "https://www.uu.nl/en/background/what-to-feed-ducks-according-to-science", accessed: READ },
    { id: 13, label: "Virginia Department of Wildlife Resources: Safe Bird Feeding", url: "https://dwr.virginia.gov/wildlife/safe-bird-feeding/", accessed: READ },
    { id: 14, label: "Popular Science: 4 myths about backyard birds, debunked", url: "https://www.popsci.com/environment/backyard-birds-myths/", accessed: READ },
  ],
  verdict: {
    answer: "Yes",
    summary: "Plain rice, cooked or raw, is safe for wild birds in small amounts; it does not expand and kill them, as tests and wild rice-eating birds both show.",
    preparation: "Plain and unsalted. Cool and loosen cooked rice; rinse raw rice; skip instant.",
    amount: "One or two tablespoons of cooked rice, or a pinch of raw, cleared up the same day.",
    evidence: "General advice",
    sourceIds: [1, 3, 4, 7, 12],
    reviewedAt: null,
  },
  relatedFoods: ["oats", "potatoes", "bread"],
};
