import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "chocolate",
  food: "chocolate",
  foodSlug: "chocolate",
  keyword: "can birds eat chocolate",
  title: "Can Birds Eat Chocolate? Why Theobromine Is Dangerous",
  description: "Can birds eat chocolate? No. Theobromine and caffeine have killed wild birds, and dark chocolate and cocoa are the worst. See the doses and what to do.",
  h1: "Can Birds Eat Chocolate?",
  image: photo("food-chocolate", "Two squares of dark chocolate, the reason to ask can birds eat chocolate before sharing a treat", "Two squares of dark chocolate."),
  intro: [
    "Can birds eat chocolate? No: it contains theobromine and caffeine, two stimulants that have killed birds, and no safe amount is known for any backyard species. Keep it off the tray and out of the trash pile, and use our guide to [what to feed birds](/bird-food) for something sweet or fatty that will not hurt them.",
    "The proof is thin in number but grim in content. A handful of cases have been written up, most of them ended in a dead bird, and the best known victim was a wild parrot in good condition.",
  ],
  sections: [
    {
      heading: "The short verdict on chocolate",
      slot: "verdict",
      paragraphs: [
        "We label the evidence as general because nobody has tested a robin, a cardinal or a chickadee. The warning rests on poisonings in a few other birds, on what the two chemicals do to animal hearts and nerves, and on a wildlife hospital that lists chocolate among the foods to avoid as highly toxic [1].",
      ],
    },
    {
      heading: "What theobromine does inside a bird",
      paragraphs: [
        "Theobromine and caffeine belong to a family called methylxanthines. A 2025 veterinary review of bird poisonings explains that they block the receptors that normally calm the nervous system. The heart races or loses its rhythm, blood pressure climbs and the body sheds water [2].",
        "From the outside that looks like restlessness, constant movement, tremors or seizures, sometimes with vomiting or diarrhea [2]. In animals generally, signs tend to show 6 to 12 hours after the meal [3], so a bird that flew off looking normal has not necessarily escaped harm.",
      ],
    },
    {
      heading: "Birds that did eat chocolate, and what happened",
      paragraphs: [
        "The best described case is a kea, a mountain parrot found dead in a village in New Zealand's Southern Alps. Its crop held 20 grams of what looked like dark chocolate. The authors put the dose, conservatively, at 250 mg of theobromine per kilogram of body weight plus 20 mg of caffeine, and they found fresh damage in the liver, kidneys and brain [4].",
        "Closer to home, six European Starlings from a die-off beside a landfill in Tontitown, Arkansas, went to a wildlife disease laboratory in early 2022. A pooled liver sample from four of them contained both caffeine and theobromine [5]. The pathologist was careful about it: the screen could not measure how much was there, and the role of these compounds as a poison of songbirds has not been established [5]. That makes it a warning sign and not a verdict.",
        "Gulls have been reported too, in a 1995 Canadian note titled \"The case of the killer cookies\" that the 2025 review lists [2]. The same review says the few published cases ended in death apart from one common myna, which recovered in four days [2]. A pet budgerigar in Turkey can be added to the survivors. It had eaten chocolate cake and cocoa-coated candy, arrived trembling and unsteady, and was back to normal a day after treatment [6].",
      ],
    },
    {
      heading: "Dark, milk or white: how much stimulant is in a crumb",
      paragraphs: [
        "The Merck Veterinary Manual publishes typical methylxanthine levels for each product [3]. To give them a scale, we worked out what one gram, a piece about the size of a pea, would mean for an 80-gram bird. That is roughly what the Arkansas starlings weighed [5].",
      ],
      table: {
        caption: "Stimulant load of one gram, by product",
        headers: ["Product", "Methylxanthines in 1 g [3]", "Dose for an 80 g bird (our arithmetic)"],
        rows: [
          ["Cocoa powder", "28.5 mg", "About 356 mg/kg"],
          ["Baker's chocolate, unsweetened", "15.5 mg", "About 194 mg/kg"],
          ["Cocoa bean hulls (garden mulch)", "9 mg", "About 113 mg/kg"],
          ["Dark or semisweet", "5.3 to 5.6 mg", "About 66 to 70 mg/kg"],
          ["Milk chocolate", "2.3 mg", "About 29 mg/kg"],
          ["White chocolate", "0.04 mg", "About 0.5 mg/kg"],
        ],
      },
      after: [
        "Set those numbers against the kea, whose fatal meal came to about 270 mg/kg in all. In dogs, the species studied most, mild illness can begin near 20 mg/kg and seizures from 60 mg/kg [3]. Nobody knows where the line falls for a small songbird, and the disease laboratory warns that small or young animals may be at special risk because it takes so little to reach a harmful dose [5].",
        "White chocolate carries next to no theobromine. That makes it a smaller worry if a crumb is dropped. It does not turn candy into bird food.",
      ],
    },
    {
      heading: "So can birds eat chocolate cake, cookies or cocoa mulch?",
      paragraphs: [
        "Treat anything brown and cocoa-flavored as chocolate. The budgerigar fell ill after cake and sprinkles, not a candy bar [6]. Wildlife can also meet theobromine in livestock feed, cocoa by-products and waste sweets used as bait [5]. Around a yard, these are the places to check:",
      ],
      list: [
        "Picnic tables and patios after a party, where brownie crumbs and wrappers collect.",
        "Open trash cans and compost heaps. Gulls, crows and starlings work through both.",
        "Baking scraps swept outdoors along with stale bread. Pick out chips and frosting, or bin the lot.",
        "Cocoa hull mulch. Animals have died after eating it, although some brands have the stimulants removed [3]. Shredded bark avoids the question.",
      ],
      after: [
        "Do not count on birds to know better. In feeding trials caffeine did put blackbirds off: a mixed flock took 4% of caffeine-treated rice seed but 43% of plain seed [7]. Sweetened and mixed with fat it may be another matter: the kea had swallowed 20 grams.",
      ],
    },
    {
      heading: "If you saw a bird eat chocolate",
      paragraphs: [
        "Clear away whatever is left, then watch from a distance. A bird that still flies and perches as usual cannot be caught, and chasing it will do harm of its own. If it is trembling, falling over or sitting fluffed up on the ground, phone a licensed wildlife rehabilitator or your state wildlife agency and say what it ate, how much and when. A photo of the wrapper helps, because the cocoa percentage matters.",
        "While you wait, put the bird in a ventilated box somewhere warm, dark and quiet. Offer neither food nor water: Brent Lodge Wildlife Hospital notes that sick animals can inhale liquid, and that the wrong food can make things worse [1]. Please do not try home remedies meant for dogs.",
      ],
    },
    {
      heading: "Better treats than chocolate for a feeder",
      paragraphs: [
        "People usually reach for chocolate because they want to share a treat or add calories in the cold. Both wishes have safer answers. For energy, a block of [suet in a proper cage](/feeders/for/suet) feeds woodpeckers and chickadees, and [plain peanut butter](/bird-food/peanut-butter) does similar work in winter. For sweetness, try [soaked raisins](/bird-food/raisins) if no dog uses the yard, or a halved apple on a nail.",
      ],
    },
  ],
  faqHeading: "More questions about birds and cocoa",
  faq: [
    { question: "Will one chocolate chip kill a bird?", answer: "Nobody can say. A small bird could swallow a meaningful dose in one dark chip, yet no study has set a lethal amount for songbirds. Assume it could cause illness, remove the rest and keep an eye on the bird." },
    { question: "Is chocolate as bad for pet parrots as for wild birds?", answer: "Parrots supply much of the published evidence, including the kea [4] and the budgerigar [6]. If a pet has eaten some, call an avian veterinarian straight away. Rehabilitators handle wild birds only." },
    { question: "Are coffee grounds a problem too?", answer: "They contain caffeine, which acts in the same way, and the 2025 review names coffee next to chocolate as a source of poisoning [2]. Bury grounds in the compost where birds cannot pick through them." },
  ],
  verdict: {
    answer: "No, harmful",
    summary: "Chocolate contains theobromine and caffeine, which have killed birds, and no safe amount is known.",
    preparation: "None. Cooking, melting or mixing it into cake does not make it safe to offer.",
    amount: "Zero, including crumbs, cocoa powder and cocoa mulch.",
    evidence: "General advice",
    sourceIds: [1, 2, 4],
    reviewedAt: null,
  },
  relatedFoods: ["avocado", "raisins", "peanut-butter", "bread"],
  sources: [
    { id: 1, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
    { id: 2, label: "Frontiers in Veterinary Science: Avian toxicoses, a review (2025)", url: "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2025.1572736/full", accessed: READ },
    { id: 3, label: "Merck Veterinary Manual: Chocolate Toxicosis in Animals (updated February 2026)", url: "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals", accessed: READ },
    { id: 4, label: "Gartrell and Reid, New Zealand Veterinary Journal: Death by chocolate, a fatal problem for an inquisitive wild parrot (2007), abstract", url: "https://europepmc.org/article/MED/17534419", accessed: READ },
    { id: 5, label: "Southeastern Cooperative Wildlife Disease Study: diagnostic report W22-00006 on European Starlings for the Arkansas Game and Fish Commission (2022)", url: "https://www.tontitown.com/wp-content/uploads/2022/03/11D.-SCWDS-Report-W22-00006-1645655843193.pdf", accessed: READ },
    { id: 6, label: "Varol and others, Journal of the Faculty of Veterinary Medicine, Erciyes University: Chocolate Intoxication in a Budgerigar (2019)", url: "https://dergipark.org.tr/en/download/article-file/667438", accessed: READ },
    { id: 7, label: "Crop Protection: Caffeine for reducing bird damage to newly seeded rice (2005), abstract", url: "https://doi.org/10.1016/j.cropro.2004.11.009", accessed: READ },
  ],
};
