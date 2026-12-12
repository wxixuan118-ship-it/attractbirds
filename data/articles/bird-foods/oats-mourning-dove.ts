import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "mourning-dove",
  food: "oats",
  foodSlug: "oats",
  bird: { slug: "mourning-dove", plural: "Mourning Doves" },
  keyword: "can mourning doves eat oats",
  title: "Can Mourning Doves Eat Oats? Yes, Dry on the Ground",
  description: "Can mourning doves eat oats? Yes. Field and feeder studies both record it, though millet wins. Which oats to buy for doves, and how to scatter them safely.",
  h1: "Can Mourning Doves Eat Oats?",
  image: photo("ask-oats-mourning-dove", "Mourning Dove on stony ground, where it feeds, for readers asking can mourning doves eat oats", "A male Mourning Dove on the ground at Seedskadee National Wildlife Refuge, Wyoming."),
  intro: [
    "Can mourning doves eat oats? Yes. Mourning Doves gather waste oats in farm fields and take hulled oats at feeders. Serve them dry, plain and raw, scattered thinly on the ground. Oats are acceptable to a dove and far from its first choice. Types of oats and what other birds make of them are compared under [oats for birds](/bird-food/oats).",
    "Few backyard birds are so well suited to a grain. A dove eats almost nothing except seeds, swallows them whole and can fill up in minutes. It is also choosy, as anyone learns who finds the oats left behind.",
  ],
  sections: [
    {
      heading: "The field record: how often doves eat oats",
      paragraphs: [
        "Government biologists once opened 237 Mourning Dove stomachs. Grain of six kinds, oats among them, turned up in 150, and together the six made 32 percent of the food. Three-quarters of that was waste picked up after harvest [1]. The rest of the diet was mostly weed seed, in startling amounts: one bird held 7,500 seeds of yellow wood-sorrel.",
        "The share that belongs to oats is small wherever somebody has measured it. In a summer study of 223 doves in southeastern Idaho, oats were 0.6 percent of the crop contents by weight, against 13.2 percent for wheat [2]. Oats count as dove food, then, in the way that rye bread counts as your lunch.",
      ],
      table: {
        caption: "Grain in Mourning Dove diets, oats beside the others",
        headers: ["Where", "Oats", "Grain that led"],
        rows: [
          ["237 stomachs, early federal survey [1]", "Present, share not given", "Wheat, then corn"],
          ["Idaho, summer, 223 birds [2]", "0.6 percent by weight", "Wheat, 13.2 percent"],
          ["Maryland feeders, 1977 to 1979 [3]", "Hulled oats on the list of accepted foods", "White proso millet, after oil sunflower"],
        ],
      },
    },
    {
      heading: "The verdict on oats",
      slot: "verdict",
      paragraphs: [
        "Species-level, with three independent kinds of record behind it: stomachs, crops and feeder visits. Advice from Maryland pulls in two directions, though. The state's dove page says these birds are fond of oat along with millet, wheat and cracked corn, then adds that hulled oats in mixed seed are often wasted because doves pick out millet and sunflower [4].",
      ],
    },
    {
      heading: "Whole, hulled or rolled oats for Mourning Doves?",
      paragraphs: [
        "A dove's bill is fairly soft and poor at cracking tough seeds. The bird swallows them entire and leaves the grinding to a muscular stomach, helped by swallowed grit [5][6]. So the form of the oat matters less than it does to a sparrow. Choose by how long it stays sound on the ground.",
      ],
      list: [
        "Hulled oats, or groats: the best match. They are round, heavy and easy to pick up, and they are the form doves took in the federal trials [3].",
        "Rolled oats: acceptable, if plain. The flakes blow about and go soggy quickly, so offer them only on a dry day.",
        "Whole oats in the husk: natural, but in limited feeder tests only starlings were attracted to them [3].",
        "Steel-cut oats: fine in size. They cost more than millet and work no better.",
        "Cooked oatmeal or flavored packets: no. Wet porridge sticks to feathers and feet, and sugar is of no use to a dove.",
      ],
    },
    {
      heading: "Can mourning doves eat oats every day?",
      paragraphs: [
        "They could, but a narrow diet is a poor one for any bird. Keep oats to about a quarter of what you scatter. A Mourning Dove eats 12 to 20 percent of its own weight in seed each day [4]. For a four-ounce bird that is roughly half an ounce to three-quarters, so a flock of ten clears a cup of mixed grain without trouble.",
        "A dove also feeds fast and rests afterward. It packs its crop, flies to a branch and digests there [6]. A tray that is busy for five minutes and empty for two hours is normal.",
      ],
    },
    {
      heading: "Putting oats where doves will walk",
      paragraphs: ["Think of a threshing floor and not of a feeder. Doves want flat, open ground and a clear view."],
      ordered: true,
      list: [
        "Choose bare soil, short grass or a paved corner that drains well, at least ten feet from shrubs that could hide a cat.",
        "Mix one part groats with three parts white proso millet.",
        "Scatter a cupful so that the grains lie apart. Heaps hold damp.",
        "Offer it in early morning, or an hour or two before sunset.",
        "Rake up leftovers every evening and move the spot each week.",
        "If doves sicken or die, stop feeding for a few weeks and tell your state wildlife agency.",
      ],
      after: ["A low [ground feeder](/feeders/ground-feeder) with a mesh floor keeps grain drier than lawn does."],
    },
    {
      heading: "Starlings, young doves and other cautions",
      paragraphs: [
        "Oats have one bad habit. The federal study advised against adding hulled oats to mixes because starlings were the only birds that loved them [3]. If a noisy flock moves in, take oats out of the blend for a fortnight and leave the millet.",
        "Nesting doves are no reason to stop. Squabs begin on crop milk, a rich fluid made by the adults, and change over to seeds within about a week [5]. Whatever grain the adults collect reaches the young softened and already sorted.",
      ],
    },
    {
      heading: "Seeds a dove will pick before oats",
      paragraphs: [
        "Black-oil sunflower came first for doves in the Maryland trials, well ahead of the striped kind, with white proso millet second [3]. Plain [rice for Mourning Doves](/bird-food/rice/mourning-dove) is another pantry grain with evidence behind it. For the rest of the bird's habits, see our [Mourning Dove profile](/birds/mourning-dove).",
      ],
    },
  ],
  faqHeading: "Oats and doves: further questions",
  faq: [
    { question: "Will raw oats swell in a dove's crop?", answer: "No harm is recorded. Doves soften all their grain in the crop before grinding it, and they have eaten field oats for as long as oats have been grown here." },
    { question: "Can I feed doves instant oatmeal?", answer: "Plain instant flakes will not hurt them, but they turn to paste in the first shower. Any packet with sugar, salt or flavoring should stay indoors." },
    { question: "Do doves need grit with oats?", answer: "They swallow small gravel to help grind hard seed [6]. In snow a handful of coarse sand near the feeding place is a kindness." },
    { question: "Is it legal to scatter oats for doves?", answer: "Feeding garden birds is generally allowed, though some towns restrict it. Hunting over scattered grain is another matter and is covered by baiting rules, so ask your state agency." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Mourning Doves eat oats from fields and feeders, but they prefer millet and oil sunflower.",
    preparation: "Dry and plain; hulled groats or plain rolled oats, scattered thinly on the ground.",
    amount: "Up to a quarter of the mix; about a cup of mixed grain a day for ten doves.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["rice", "bread", "popcorn"],
  sources: [
    { id: 1, label: "A. C. Bent: Life Histories of North American Gallinaceous Birds, Mourning Dove account quoting Dutcher (1908), Internet Archive", url: "https://archive.org/details/lifehistoriesofn00bent_10", accessed: READ },
    { id: 2, label: "CalEcotox: data from Markham and Trost, Summer foods of mourning doves in southeastern Idaho (1986)", url: "https://ecotox.oehha.ca.gov/citation/summer-foods-mourning-doves-southeastern-idaho", accessed: READ },
    { id: 3, label: "Geis: Relative Attractiveness of Different Foods at Wild Bird Feeders, U.S. Fish and Wildlife Service (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 4, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Mourning Dove", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wadove.aspx", accessed: READ },
    { id: 5, label: "Missouri Department of Conservation Field Guide: Mourning Dove", url: "https://mdc.mo.gov/discover-nature/field-guide/mourning-dove", accessed: READ },
    { id: 6, label: "Audubon Field Guide: Mourning Dove", url: "https://www.audubon.org/field-guide/bird/mourning-dove", accessed: READ },
  ],
};
