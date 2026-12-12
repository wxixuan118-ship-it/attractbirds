import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "avocado",
  food: "avocado",
  foodSlug: "avocado",
  keyword: "can birds eat avocado",
  title: "Can Birds Eat Avocado? Persin, Pits and Guacamole",
  description: "Can birds eat avocado? No. Persin in the flesh, skin, pit and leaves has caused fatal heart damage in several birds. What is known, and what to offer.",
  h1: "Can Birds Eat Avocado?",
  image: photo("food-avocado", "One whole and one halved Hass avocado with its pit, the fruit behind the question can birds eat avocado", "A Hass avocado, whole and halved."),
  intro: [
    "Can birds eat avocado? No. The fruit, pit, skin and leaves can all carry persin, a natural compound linked to heart damage and sudden death in birds, so avocado should never go on a feeder. Half a brown avocado belongs in the covered compost, and our page on [what to feed birds](/bird-food) lists fatty foods that do the same job safely.",
    "This is one kitchen food where the warning comes from experiments and orchard deaths, not just from caution. It is also one where a wild American songbird breaks the pattern, and we cover that below.",
  ],
  sections: [
    {
      heading: "Two avocado experiments and an orchard accident",
      paragraphs: [
        "In 1989 researchers mashed two varieties of avocado and gave them by tube to eight budgerigars and eight canaries. Within 24 to 47 hours of the first dose, six budgerigars and one canary were dead. Both varieties killed, and larger doses killed more birds [1].",
        "Five years later a paper in a South African veterinary journal described what happened when 120 ostriches got into an avocado orchard and ate leaves and unripe fruit from Hass and Fuerte trees. Nine died of heart failure within 96 hours. When the researchers then fed the same material to four ostriches and eight hens, all four ostriches developed severe heart muscle disease; the hens, on a lower dose, had milder injuries [2].",
      ],
      table: {
        caption: "Birds known to have eaten avocado",
        headers: ["Bird", "What it ate", "Outcome"],
        rows: [
          ["Budgerigar", "8.7 g of mashed fruit", "Dead within 48 hours [3]"],
          ["Budgerigar", "1 g of fruit", "Agitation and feather pulling [3]"],
          ["Canary", "Mashed fruit, by tube", "One of eight died [1]"],
          ["Ostrich", "Leaves and immature fruit", "Nine of 120 died [2]"],
          ["Domestic hen", "Leaves and immature fruit, lower dose", "Milder heart lesions [2]"],
          ["Cedar Waxwing (wild)", "Leaves, flowers and tiny fruit in Florida groves", "No illness mentioned; not studied [4]"],
        ],
      },
    },
    {
      heading: "Verdict for backyard birds",
      slot: "verdict",
      paragraphs: [
        "Read the evidence line in that summary with care. No cardinal, jay or finch has been tested, so this is general advice drawn from captive and farmed species. The Merck Veterinary Manual judges caged birds more susceptible, with chickens and turkeys more resistant [3]. Nobody has placed feeder birds on that scale. With a heart poison and no benefit to weigh against it, the sensible reading is to treat them all as sensitive.",
      ],
    },
    {
      heading: "Which part of an avocado is dangerous?",
      paragraphs: [
        "All of it, in differing degrees. The manual ties poisonings to fruit, leaves, stems and seeds, and ranks the leaves as the most toxic part. Guatemalan varieties are the ones most often involved [3]. A 2025 review of bird poisons adds skin and bark to the list of parts where persin occurs, while noting that the exact toxic component is still not well understood [5].",
        "Some bird feeding websites reason from this that ripe flesh is harmless. The budgerigar results argue against that, since what those birds were fed was the mashed fruit itself [1].",
      ],
      list: [
        "Flesh: caused deaths in caged birds, so do not offer it, ripe or otherwise.",
        "Skin and pit: both can hold persin [5], and scraped-out shells still have flesh on them.",
        "Leaves and prunings: the strongest source [3]. If you grow a tree in a pot or a yard, keep clippings away from a chicken run or aviary.",
        "Guacamole: the same fruit, usually with salt and onion added.",
      ],
    },
    {
      heading: "The puzzle of waxwings in avocado trees",
      paragraphs: [
        "Growers near Homestead, Florida, spent years wondering what was shredding the tips of their avocado trees. In 1972 a University of Florida researcher reported the answer: winter flocks of Cedar Waxwings. Two birds were examined and their crops were packed with green plant tissue, including one nearly whole avocado flower [4].",
        "California's pest guidelines for avocado groves likewise list birds among the animals that chew the fruit, after roof rats, opossums and squirrels [6]. So some wild birds do sample avocado, and neither source describes them dropping dead beneath the trees.",
        "That is worth knowing, but it does not clear the fruit. Neither document looked for illness. A flock that moves on takes any sick birds with it, and what one species tolerates says little about another. A choice made by a wild bird in a grove is also different from a pile of mashed flesh placed where every bird in the neighborhood will find it.",
      ],
    },
    {
      heading: "Can birds eat avocado by accident and survive?",
      paragraphs: [
        "Possibly. Dose matters: in the 1989 trial two of the eight budgerigars lived, and seven of the eight canaries did [1]. No laboratory test confirms the poisoning, which is diagnosed from history and symptoms [3]. The signs recorded in birds are listlessness, labored breathing, refusal to eat, and swelling under the skin of the neck and breast [3].",
        "If you find a wild bird like that near discarded avocado, call a licensed wildlife rehabilitator and mention the fruit. Put the bird in a closed, ventilated box in a quiet room, and leave food, water and medicine to the professionals. If the bird ate some and flew away, all you can usefully do is pick up what remains and watch the yard for a couple of days, the span in which the caged birds died.",
      ],
    },
    {
      heading: "What to offer instead of avocado",
      paragraphs: [
        "The appeal of avocado is its fat. Birds can get that from foods with a long feeder record, and each of these goes out in a different way:",
      ],
      list: [
        "Suet, in a cage on a trunk or pole, for woodpeckers, nuthatches and chickadees. See [feeders for suet](/feeders/for/suet).",
        "Shelled, unsalted peanuts in a [mesh peanut feeder](/feeders/peanut-feeder), where small birds must peck off pieces.",
        "Plain [pumpkin seeds](/bird-food/pumpkin-seeds), dried and unsalted, on a tray for cardinals and jays.",
      ],
      after: [
        "If it was the softness of the fruit you had in mind, [overripe bananas](/bird-food/bananas) are the better leftover. Minnesota's wildlife agency recommends them on a tray in spring [7].",
      ],
    },
    {
      heading: "Keeping avocado waste away from birds",
      paragraphs: [
        "An open compost heap is an invitation to crows, jays and starlings. Use a bin with a lid, or bury shells and pits under at least several inches of other material. Wash out the bowl after a cookout instead of scraping it over the fence. People who keep hens should leave avocado out of the kitchen scraps as well: the species is more resistant, but the ostrich study still found injured hearts in the hens [2].",
      ],
    },
  ],
  faqHeading: "Avocado questions from bird owners and gardeners",
  faq: [
    { question: "Is avocado oil in a suet recipe harmful to birds?", answer: "We found no study of the oil in birds. Plain suet needs no added oil, so there is no reason to experiment." },
    { question: "Can ducks and geese have avocado?", answer: "No. We found no trial in ducks, and Brent Lodge Wildlife Hospital lists avocado among foods to keep from wildlife because persin is dangerous to many bird species [8]. It suggests peas, sweetcorn or chopped salad for waterfowl." },
    { question: "My parakeet licked some guacamole. What now?", answer: "Phone an avian veterinarian without waiting for symptoms. Budgerigars, the common pet parakeet, are among the most sensitive birds in the published trials [1], and a single gram of fruit was enough to upset them [3]." },
  ],
  verdict: {
    answer: "No, harmful",
    summary: "Avocado can contain persin, which has caused fatal heart damage in birds, so no part of it is safe to offer.",
    preparation: "None. Ripeness, peeling and mashing do not remove the risk.",
    amount: "Zero, counting skins, pits, leaves and guacamole.",
    evidence: "General advice",
    sourceIds: [1, 2, 3],
    reviewedAt: null,
  },
  relatedFoods: ["chocolate", "bananas", "peanut-butter", "pumpkin-seeds"],
  sources: [
    { id: 1, label: "Journal of the American Veterinary Medical Association: Avocado (Persea americana) intoxication in caged birds (1989), abstract", url: "https://europepmc.org/article/MED/2914792", accessed: READ },
    { id: 2, label: "Journal of the South African Veterinary Association: Cardiomyopathy in ostriches due to avocado intoxication (1994), abstract", url: "https://europepmc.org/article/MED/7595917", accessed: READ },
    { id: 3, label: "Merck Veterinary Manual: Avocado (Persea spp) Toxicosis in Animals (September 2024)", url: "https://www.merckvetmanual.com/toxicology/food-hazards/avocado-persea-spp-toxicosis-in-animals", accessed: READ },
    { id: 4, label: "Proceedings of the Florida State Horticultural Society: Cedar Waxwing Feeds on Avocado Flowers (1972)", url: "https://www.avocadosource.com/Journals/FSHSP/FSHSP_VOL_85_PG_341-343_1972.pdf", accessed: READ },
    { id: 5, label: "Frontiers in Veterinary Science: Avian toxicoses, a review (2025)", url: "https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2025.1572736/full", accessed: READ },
    { id: 6, label: "University of California Integrated Pest Management: Avocado, vertebrate damage (archived page)", url: "https://ipm.ucanr.edu/PMG/C008/m008bpvertdmg.html", accessed: READ },
    { id: 7, label: "Minnesota Department of Natural Resources: Spring bird feeding tips", url: "https://www.dnr.state.mn.us/birdfeeding/spring.html", accessed: READ },
    { id: 8, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
  ],
};
