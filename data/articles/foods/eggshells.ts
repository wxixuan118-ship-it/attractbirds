import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "eggshells",
  food: "eggshells",
  foodSlug: "eggshells",
  keyword: "can birds eat eggshells",
  title: "Can Birds Eat Eggshells? How to Bake and Crush Them",
  description: "Can birds eat eggshells? Yes. Baked, crushed chicken shells give nesting birds calcium. See when they need it, how hot to bake and how small to crush.",
  h1: "Can Birds Eat Eggshells, and Do They Need Them?",
  image: photo("food-eggshells", "A brown egg beside two empty halves of shell, for readers asking can birds eat eggshells", "Shells of a hen's egg, before baking and crushing."),
  intro: [
    "Can birds eat eggshells? Yes: chicken eggshells that have been rinsed, baked and crushed are a safe source of calcium, and nesting season is when birds have the most use for them. Unlike nearly everything else from a kitchen, shells are a mineral supplement and not a meal. They complement the seed and fruit described in our guide to [what to feed birds](/bird-food).",
    "The reason is written into how a songbird breeds. A female makes one egg a day for several days in a row, and each of them needs a shell she must build from what she finds that week.",
  ],
  sections: [
    {
      heading: "Why laying birds go looking for calcium",
      paragraphs: [
        "The best research comes from the Netherlands. Jaap Graveland and Teun van Gijzen worked out a calcium budget for Great Tits, close cousins of our chickadees. The birds stored none in the skeleton beforehand, so all of it had to be gathered while laying. Insects and seeds covered only 5 to 10 percent of the need, even where the soil was rich. The authors concluded that most songbirds depend on something extra, such as snail shells or chalky grit [1].",
        "A follow-up with captive birds shows what happens without it. Once snail shells were taken away after the first egg, shell defects and gaps in laying appeared within one to three days. The females searched twice as hard, dug in the soil, and ate sand, small stones and their own eggs [2].",
        "In the wild, the same shortage followed acid rain. On acidified Dutch soils snails became scarce, and forest birds there laid defective eggs and deserted more clutches [3]. In the eastern United States, a 2002 study linked heavier acid rain to fewer breeding Wood Thrushes, though it did not measure calcium in the birds themselves [4].",
      ],
    },
    {
      heading: "Verdict on eggshells at the feeder",
      slot: "verdict",
      paragraphs: [
        "Support here is wider than for any other kitchen item in this series. National Audubon's radio partner BirdNote, Tufts Wildlife Clinic and the extension services of Oregon State and Arkansas all recommend prepared shells [5][6][7][8].",
        "What nobody has shown is that a dish of shells raises more chicks in an ordinary American yard. The need for calcium is well documented; the benefit of your particular saucer is a fair guess.",
      ],
    },
    {
      heading: "How hot and how long to bake eggshells",
      paragraphs: [
        "Raw shells can carry Salmonella, which is the reason Oregon State gives for baking [7]. The published recipes do not match, so here they are together.",
      ],
      table: {
        caption: "Four published ways to prepare eggshells for birds",
        headers: ["Source", "Oven", "Time", "Finish"],
        rows: [
          ["BirdNote and Audubon [5]", "About 250°F", "10 minutes", "Dry but not browned, then crushed"],
          ["University of Arkansas [8]", "250°F", "20 minutes", "Pieces smaller than a dime"],
          ["Oregon State [7]", "200°F", "1 hour", "Small pieces on a tray near feeders"],
          ["Sialis, a bluebird resource [9]", "250°F", "10 minutes", "Around the size of a sunflower seed"],
        ],
      },
      after: [
        "We would choose the Arkansas timing. Twenty minutes is easy, and it doubles the shortest version at the same heat. Shells saved from hard-boiled eggs are already cooked, and Arkansas prefers those [8].",
      ],
    },
    {
      heading: "Can birds eat eggshells straight from the carton? Prepare them first",
      ordered: true,
      paragraphs: [
        "Half a dozen shells will supply a yard for weeks. Save them in the fridge until you have enough for one tray.",
      ],
      list: [
        "Rinse out the egg white under the tap.",
        "Spread the shells on a baking sheet and heat them as in the table above.",
        "Wash your hands and the sink, as you would after handling any raw egg.",
        "Let the shells cool, then crush them in a bag. Aim for flakes about the size of a sunflower seed.",
        "Store the flakes dry in a lidded jar.",
      ],
    },
    {
      heading: "Where and when to put eggshells out",
      paragraphs: [
        "Start in early spring, before the first nests, and carry on until the last broods of summer have gone. A tablespoon at a time is plenty. Top it up when it disappears and discard it if it gets fouled.",
        "Arkansas recommends a spot on the ground, in a dish or on a low platform, apart from the seed feeder [8]. The separation has a purpose: many birds that could use calcium do not visit seed at all. BirdNote's own example is the [American Robin](/birds/american-robin), which lays an egg a day for three or four days [5]. Flakes on a bare patio or a flat rock are easy for such birds to spot.",
        "Rain does not spoil shell as it spoils food, but droppings do. Move the dish every week.",
      ],
    },
    {
      heading: "Birds that may take the shells",
      paragraphs: [
        "Bluebird parents often eat the shells of their own hatchlings, according to Sialis, perhaps for calcium and perhaps to tidy the nest box [9]. The same site says some Purple Martin landlords scatter shell where the birds collect mud. If you host [bluebirds](/how-to-attract/bluebirds) and give them mealworms, shells make a sensible partner, because mealworms are poor in calcium and can drain it from growing chicks [9].",
        "Jays are another candidate, and we follow the evidence for [Blue Jays and eggshells](/bird-food/eggshells/blue-jay) on its own page. Some species will ignore your offering completely. That is fine, and it may simply mean that your soil has enough snails.",
      ],
    },
    {
      heading: "Alternatives to eggshells",
      paragraphs: [
        "Crushed oyster shell from a farm store does the same work, and it arrives clean. It contains about 38 percent calcium and doubles as grit, which eggshell does not do well [9]. Grit matters to seed-eaters in particular, since it helps them grind food; Oregon State suggests a small tray of sand where snow covers the ground [7].",
        "The lasting fix is habitat. Leaf litter left under shrubs shelters the snails, woodlice and millipedes that carry natural calcium. In the Dutch work, woodlice and millipedes held about a hundred times more of it than other arthropods [1].",
      ],
    },
  ],
  faqHeading: "Eggshell details worth knowing",
  faq: [
    { question: "Will eggshells teach birds to raid nests?", answer: "We found no evidence that they do among wild songbirds. Commercial egg farms do avoid giving hens whole shells, since a hen can learn to eat her own eggs [9]. That is a good reason to crush the pieces well." },
    { question: "Can I use a microwave instead of the oven?", answer: "Sialis gives 1.5 to 3 minutes on high for a small batch and warns that unrinsed shells pop loudly [9]. The university recipes we read all use an oven, so that is the method we trust for killing bacteria." },
    { question: "Are brown, colored or dyed Easter shells safe?", answer: "Brown and blue shells get their color from the hen, so treat them like white ones. Leave out anything that has been dyed, painted or glittered, because no one has checked those coatings for birds." },
    { question: "Could a bird eat too much shell?", answer: "Wild birds choose for themselves, and Sialis suggests that letting adults take bits as desired is the likeliest way to reach the right amount [9]. Do not force the issue by coating all their food with powder." },
  ],
  sources: [
    { id: 1, label: "Graveland and van Gijzen, Arthropods and Seeds are not Sufficient as Calcium Sources for Shell Formation and Skeletal Growth in Passerines, Ardea (1994), abstract", url: "https://agris.fao.org/search/en/records/65df7d3db766d82b1801fa62", accessed: READ },
    { id: 2, label: "Timing of the calcium intake and effect of calcium deficiency on behaviour and egg laying in captive great tits (1997), abstract", url: "https://europepmc.org/article/MED/9231379", accessed: READ },
    { id: 3, label: "Graveland et al., Poor reproduction in forest passerines from decline of snail abundance on acidified soils, Nature (1994), abstract", url: "https://www.nature.com/articles/368446a0", accessed: READ },
    { id: 4, label: "Adverse effects of acid rain on the distribution of the Wood Thrush in North America, PNAS (2002), abstract", url: "https://europepmc.org/article/MED/12177451", accessed: READ },
    { id: 5, label: "BirdNote for National Audubon Society: Give Nesting Birds a Calcium Boost By Saving Your Leftover Eggshells (2019)", url: "https://audubon.org/news/give-nesting-birds-calcium-boost-saving-your-leftover-eggshells", accessed: READ },
    { id: 6, label: "Cummings School of Veterinary Medicine at Tufts University: Birdfeeders and Wildlife", url: "https://vetmed.tufts.edu/resource-library/birdfeeders-and-wildlife", accessed: READ },
    { id: 7, label: "Oregon State University Extension, EC 1554: Feed Wild Birds (reprinted 2003), copy at UC ANR", url: "https://ucanr.edu/sites/csnce/files/124156.pdf", accessed: READ },
    { id: 8, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 9, label: "Sialis.org: Supplementing Calcium, Feeding Crushed Chicken Eggshells to Birds", url: "https://www.sialis.org/calcium", accessed: READ },
  ],
  verdict: {
    answer: "Yes",
    summary: "Rinsed, baked and crushed chicken eggshells are a safe calcium supplement for wild birds, most useful from early spring through the nesting season.",
    preparation: "Rinse, bake at 250°F for about 20 minutes, cool, and crush to the size of sunflower seeds.",
    amount: "About a tablespoon at a time in a separate dish, refilled as it is taken.",
    evidence: "General advice",
    sourceIds: [1, 5, 6, 7, 8],
    reviewedAt: null,
  },
  relatedFoods: ["pumpkin-seeds", "peanut-butter", "oats"],
};
