import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "cheese",
  food: "cheese",
  foodSlug: "cheese",
  keyword: "can birds eat cheese",
  title: "Can Birds Eat Cheese? Mild, Grated and Only a Little",
  description: "Can birds eat cheese? A pinch of mild, hard, grated cheese is accepted by British bird charities. See the lactose and salt figures, and what vets dispute.",
  h1: "Can Birds Eat Cheese if They Cannot Digest Milk?",
  image: photo("food-cheese", "A block of pale cheddar in its wrapper, a hard cheese for those asking can birds eat cheese", "A block of cheddar."),
  intro: [
    "Can birds eat cheese? In small amounts, yes: a pinch of mild, hard cheese, finely grated, is accepted winter food for wild birds, while milk and soft, blue or salty cheeses are not. That is the position of several British bird organizations. At least one American avian vet disagrees about pet birds, and you should know why before you open the fridge. Easier staples are listed under [what to feed birds](/bird-food).",
    "Two things decide whether a cheese is suitable. One is milk sugar, which birds handle poorly. The other is salt, and on that count many cheeses do worse than people expect.",
  ],
  sections: [
    {
      heading: "Milk sugar: what birds can and cannot digest",
      paragraphs: [
        "Mammals are born with an enzyme that splits lactose. Chickens lack the enzymes to do it efficiently, according to a study in the Journal of Nutrition [1]. We found no equivalent test on cardinals or chickadees, but no bird nurses its young, so a wild songbird has no evident use for the enzyme.",
        "That is why the RSPB's old feeding leaflet was blunt about milk: never give it to any bird, because it can cause serious stomach upset or even death. The same paragraph then says birds can digest fermented dairy foods such as cheese [2].",
        "The difference lies in how cheese is made. Some lactose drains away with the whey, and the cultures use up more as it ages. Penn State Extension puts a cup of whole milk at 12.32 grams of lactose, an ounce of cheddar at 0.07 grams and an ounce of Parmesan at zero [3].",
      ],
    },
    {
      heading: "Salt makes most cheese unsuitable for birds",
      paragraphs: [
        "Low lactose does not settle the matter. The RSPB says garden birds are unable to metabolize salt and that large amounts damage the nervous system [2]. Parmesan, the winner on lactose, is among the saltiest choices in the dairy case.",
      ],
      table: {
        caption: "Lactose and sodium in one ounce of common cheeses, from Penn State Extension [3]",
        headers: ["Cheese", "Sodium", "Lactose", "For wild birds"],
        rows: [
          ["Swiss", "53 mg", "0.02 g", "Best on both counts, a pinch"],
          ["Cheddar, mild", "185 mg", "0.07 g", "Acceptable, less of it"],
          ["Monterey Jack", "170 mg", "0.14 g", "Acceptable salt, but soft; a vet warns against it for pet birds [4]"],
          ["Feta", "260 mg", "Not given", "No, too salty"],
          ["Blue", "325 mg", "0.14 g", "No, salty and full of mold"],
          ["Parmesan", "390 mg", "0.00 g", "No, too salty"],
          ["American, processed", "468 mg", "0.11 g a slice", "No, saltiest of these"],
        ],
      },
      after: [
        "Swiss is the quiet winner, with less than a third of cheddar's sodium. A pinch is still the operative word. A gram of cheddar, about as much as a teaspoon of loose shreds would weigh, has roughly 7 milligrams of sodium by our arithmetic. Shared among several birds that is very little. A cube carried off by one bird is another matter.",
      ],
    },
    {
      heading: "Verdict: is cheese safe for wild birds?",
      slot: "verdict",
      paragraphs: [
        "Four British sources say yes within limits. The RSPCA lists mild hard cheese among suitable scraps [5], the Woodland Trust mentions shredded cheese [6], and the British Trust for Ornithology says small amounts of finely grated mild cheese can be very useful, particularly in winter [7]. The RSPB reported that it draws robins, wrens and dunnocks [2].",
        "We found no American wildlife agency that recommends it. Those robins and wrens are European species too, so do not read that as a promise about the [American Robin](/birds/american-robin).",
      ],
    },
    {
      heading: "Can birds eat cheese according to vets?",
      paragraphs: [
        "The BIRD Clinic, an American veterinary practice, tells owners of parrots and other pet birds never to give dairy. Its handout blames lactose for inflammation of the gut and singles out mozzarella, including string cheese, as the kind it most often has to remove surgically. It also concedes that the effect depends on how much is eaten, how often, and which cheese [4].",
        "A companion parrot being handed stringy pizza topping is a long way from a wren picking up a shred of cheddar in January. Still, the mechanism is the same, and it supports three limits: choose hard over soft, keep pieces tiny, and do not make it a habit.",
      ],
    },
    {
      heading: "How to offer cheese to wild birds",
      paragraphs: [
        "If you decide to try it, do it on a cold, dry day, when extra fat is worth most.",
      ],
      list: [
        "Pick plain Swiss, or the mild cheddar with the lowest sodium figure on the shelf. Skip smoked, flavored and processed cheese.",
        "Grate it on the fine side. Shreds should be no longer than a grain of rice, and never put out lumps or strings.",
        "Use a level teaspoon for the whole yard, once or twice a week at most.",
        "Sprinkle it below a hedge or shrub. The RSPB found that the best spot to help wrens [8].",
        "Collect leftovers the same day, since warm cheese turns greasy and cats, raccoons and rats will come for it.",
      ],
    },
    {
      heading: "Better than cheese for the same birds",
      paragraphs: [
        "Cheese offers fat and protein, and other foods supply both with fewer questions. Plain suet is the obvious one; our [suet guide](/feeders/for/suet) covers how to offer it. Dried mealworms suit the birds that hunt through leaf litter, and unsalted [peanut butter](/bird-food/peanut-butter) in cornmeal is widely recommended by state agencies here in the United States.",
        "For shy ground feeders, the longer answer is leaf litter under native shrubs. It feeds them all year, and nobody has to read a sodium label.",
      ],
    },
  ],
  faqHeading: "Cheese and birds, further questions",
  faq: [
    { question: "Can birds have cottage cheese or cream cheese?", answer: "We would leave both out. Cottage cheese holds about 459 milligrams of sodium in the serving Penn State lists, and cream cheese is soft and higher in lactose than aged types [3]." },
    { question: "Is moldy cheese all right once the mold is cut off?", answer: "No. The RSPB advises against any moldy food because some molds cause respiratory infections in birds [2]. Throw it away." },
    { question: "Can baby birds eat cheese?", answer: "The older RSPB leaflet did list mild grated cheese as safe in the nesting season [2], but insects are a far better choice. A nestling on the ground needs its parents or a licensed wildlife rehabilitator, not a meal from the kitchen." },
    { question: "A crow stole a whole slice. Is that an emergency?", answer: "Not usually. Watch from a distance. If the bird later seems weak, drops its wings or cannot fly, ask a wildlife rehabilitator what to do next." },
  ],
  sources: [
    { id: 1, label: "Transgenic chickens expressing beta-galactosidase hydrolyze lactose in the intestine, Journal of Nutrition (2003), abstract", url: "https://europepmc.org/article/MED/14519787", accessed: READ },
    { id: 2, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 3, label: "Penn State Extension: Selecting Cheese for Health", url: "https://extension.psu.edu/selecting-cheese-for-health", accessed: READ },
    { id: 4, label: "The BIRD Clinic Veterinary Corporation: Cheese (Dairy) Ingestion in Psittacine Birds (client handout, revised 2024)", url: "https://my.officite.com/0072676/storage/app/media/cheese-ingestion-in-birds-2024.pdf", accessed: READ },
    { id: 5, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 6, label: "Woodland Trust: Feeding winter birds", url: "https://www.woodlandtrust.org.uk/blog/2018/02/feeding-winter-birds/", accessed: READ },
    { id: 7, label: "British Trust for Ornithology: Feeding garden birds", url: "https://www.bto.org/our-science/projects/gbw/gardens-wildlife/garden-birds/feeding", accessed: READ },
    { id: 8, label: "RSPB: Household scraps for birds (archived 2022 page)", url: "https://web.archive.org/web/2022/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/household-scraps-for-birds/", accessed: READ },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Wild birds can have a pinch of mild, hard, finely grated cheese in cold weather, but never milk, and not soft, blue, salty or stringy cheese.",
    preparation: "Finely grated plain Swiss or mild cheddar, lowest sodium you can find, scattered under shrubs.",
    amount: "One level teaspoon for the whole yard, once or twice a week at most.",
    evidence: "General advice",
    sourceIds: [2, 3, 4, 5, 7],
    reviewedAt: null,
  },
  relatedFoods: ["potatoes", "peanut-butter", "bread"],
};
