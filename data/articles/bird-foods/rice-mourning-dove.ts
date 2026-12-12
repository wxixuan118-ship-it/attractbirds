import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "mourning-dove",
  food: "rice",
  foodSlug: "rice",
  bird: { slug: "mourning-dove", plural: "Mourning Doves" },
  keyword: "can mourning doves eat rice",
  title: "Can Mourning Doves Eat Rice? Crop Studies Say Yes",
  description: "Can mourning doves eat rice? Yes, raw or plain cooked. Doves have been found with rice in their crops, and a test on doves and pigeons settled the myth.",
  h1: "Can Mourning Doves Eat Rice?",
  image: photo("ask-rice-mourning-dove", "Mourning Dove perched on a branch, the bird behind the question can mourning doves eat rice", "A Mourning Dove in Prospect Park, Brooklyn."),
  intro: [
    "Can mourning doves eat rice? Yes, raw or cooked, as long as it is plain. Wild Mourning Doves pick up rice on their own where it is grown or spilled, and their digestion is made for hard, dry grain. It is a filler next to millet, but a safe one. The wedding story and advice for songbirds are covered in [rice for birds](/bird-food/rice).",
    "Doves are the right birds to ask about, because the fear that rice bursts a bird's stomach was tested on the dove family itself.",
  ],
  sections: [
    {
      heading: "Where wild doves have been found with rice",
      paragraphs: [
        "Rice rarely features in descriptions of this bird, since most of its range has no rice fields. In California it has some. When Bruce Browning listed the main items in the crops of 192 Mourning Doves from the southern San Joaquin Valley, rice was on the list, named after safflower, milo and some weed seeds and before sunflower, wheat and corn [1]. In three other parts of the state it was absent from the main items.",
        "The second record comes from a grim setting. In 2000 federal researchers checked whether rice treated with a blackbird poison was being eaten by other birds in North Dakota sunflower fields. Three of the five doves they collected had rice in the gut, and kidney damage was seen in three [2]. The poison did that, not the grain, but it shows that doves in a strange field pick up rice when they come across it.",
      ],
      table: {
        caption: "Evidence that Mourning Doves take rice",
        headers: ["Setting", "Form", "Finding"],
        rows: [
          ["Kern County, California [1]", "Field rice", "A main item in 192 crops"],
          ["North Dakota, 2000 [2]", "Treated rice bait", "In 3 of 5 doves"],
          ["Maryland feeders [3]", "Dry rice", "Far less attractive than millet or sunflower to every species"],
          ["Krupa's captive birds, Kentucky [4]", "Instant rice and water only", "60 doves and pigeons, no ill effects"],
        ],
      },
    },
    {
      heading: "Our verdict for Mourning Doves and rice",
      slot: "verdict",
      paragraphs: [
        "The two wild records make this species-level. The sources do not conflict on safety. They do on appetite: captive birds were described as loving rice [5], while wild birds at feeders with a choice mostly passed it by [3].",
      ],
    },
    {
      heading: "Does rice swell inside a dove?",
      paragraphs: [
        "A dove stores its meal in a crop, a stretchy pouch in the throat, and that is what people picture splitting. James Krupa, a biologist at the University of Kentucky, put the idea to work in his classes in 2002. Ordinary white rice soaked in water grew by 33 percent. Birdseed grew by 40 percent [4].",
        "Instant rice swelled far more, to about two and a half times its size, so he fed that and nothing else to 60 of his own doves and pigeons. Reports differ on whether it lasted 12 hours or a day [4][5]. Not one bird showed pain or fell ill. It was a short trial, and these were not wild Mourning Doves, but they share the same plumbing.",
        "From the crop, the grain passes to a gizzard that grinds it with the help of swallowed grit [4]. Missouri notes that doves swallow seeds whole and leave the breaking down to their insides [6], so a grain of rice is nothing new.",
      ],
    },
    {
      heading: "Can mourning doves eat rice left over from dinner?",
      paragraphs: [
        "If it was cooked in plain water, yes. Anything with salt, butter, soy sauce, broth or onion is out. Cooked rice is sticky and spoils fast, so it has to be eaten within an hour or two. Dry rice is cleaner and lasts until evening.",
      ],
      list: [
        "Dry white or brown rice: rinse it if dusty and let it dry. Mix a spoonful into a cup of millet.",
        "Plain cooked rice: cool it, break up the clumps and scatter two tablespoons for a pair of doves.",
        "Instant rice: safe in Krupa's test, though it has no advantage.",
        "Wild rice: this is another plant's seed. Dry and plain it can be used in the same way.",
        "Rice mixes, fried rice and rice cereal with sugar: keep them in the kitchen.",
      ],
    },
    {
      heading: "Feeding rice the way a dove forages",
      paragraphs: [
        "Mourning Doves walk as they feed. They favor flat places with little cover, which is why they collect under a feeder and not on it. Sprinkle rice thinly over a swept patio, a path or a wide tray at ground level, with the grains well apart so that several birds can work side by side.",
        "Early and late in the day are best. Doves come in pairs or small flocks and settle only if they can see around them. Sweep the place clean at dusk, as rice draws rats and mice as readily as any grain. A bird that has fed well sits nearby for a long time, and there is nothing wrong with it.",
        "Put water out too. A dove that lives on dry seed must drink, and unlike most birds it can drink with its head down [6]. A wide, shallow dish suits it.",
      ],
    },
    {
      heading: "Better grain for the money",
      paragraphs: [
        "Maryland's wildlife agency points out that rice and hulled oats in cheap mixes tend to be wasted, and that it costs less to buy just the seed doves like [7]. For them that is white proso millet and black-oil sunflower. So use rice to finish a bag you own and do not buy it specially.",
        "Dry [oats for Mourning Doves](/bird-food/oats/mourning-dove) rank a little higher, as the birds accepted them in the same feeder trials. A [ground feeder](/feeders/ground-feeder) with drainage holes keeps either one off wet soil.",
      ],
    },
  ],
  faqHeading: "Rice and Mourning Doves: common doubts",
  faq: [
    { question: "Can doves eat rice thrown at a wedding?", answer: "Yes. A few grains of dry rice on church steps are no danger to them. Slipping guests are the better reason to sweep up." },
    { question: "Is brown rice healthier for doves than white?", answer: "Brown rice keeps its bran, so it holds more nutrients, but it also goes rancid sooner. For an occasional handful it makes no practical difference." },
    { question: "Can baby Mourning Doves eat rice?", answer: "Never feed a chick yourself. Squabs live on crop milk at first, with seeds taking over after about a week [6]. If one is on the ground and hurt, call a licensed wildlife rehabilitator." },
    { question: "Should rice for doves be soaked first?", answer: "There is no need. The crop does the softening, and wet rice sours in the sun." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Plain rice is safe for Mourning Doves, which eat it in the wild, though they prefer millet.",
    preparation: "Dry, or cooked in plain water and cooled; no salt, fat or seasoning; scattered thinly.",
    amount: "A spoonful of dry rice per cup of millet, or two tablespoons cooked for a pair.",
    evidence: "Species-level",
    sourceIds: [1, 2, 4],
    reviewedAt: null,
  },
  relatedFoods: ["oats", "bread", "cereal"],
  sources: [
    { id: 1, label: "CalEcotox: data from Browning, Food habits of the mourning dove in California (1962)", url: "https://ecotox.oehha.ca.gov/citation/food-habits-mourning-dove-california", accessed: READ },
    { id: 2, label: "USGS: Nontarget bird exposure to DRC-1339 during fall in North Dakota and spring in South Dakota (2003), abstract", url: "https://umesc.usgs.gov/documents/publications/2003/custerT_a_2003.html", accessed: READ },
    { id: 3, label: "Geis: Relative Attractiveness of Different Foods at Wild Bird Feeders, U.S. Fish and Wildlife Service (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 4, label: "Snopes: Is Throwing Rice at Weddings Bad for Birds? (summarizes Krupa, The American Biology Teacher, 2005)", url: "https://www.snopes.com/fact-check/against-the-grain", accessed: READ },
    { id: 5, label: "Live Science: Does Wedding Rice Make Birds Explode?", url: "https://www.livescience.com/32624-does-wedding-rice-make-birds-explode.html", accessed: READ },
    { id: 6, label: "Missouri Department of Conservation Field Guide: Mourning Dove", url: "https://mdc.mo.gov/discover-nature/field-guide/mourning-dove", accessed: READ },
    { id: 7, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Mourning Dove", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wadove.aspx", accessed: READ },
  ],
};
