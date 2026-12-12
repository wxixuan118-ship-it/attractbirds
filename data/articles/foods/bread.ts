import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "bread",
  food: "bread",
  foodSlug: "bread",
  keyword: "can birds eat bread",
  title: "Can Birds Eat Bread? What the Duck Pond Gets Wrong",
  description: "Can birds eat bread? A crumb is not poison, but bread fills birds up without feeding them. See what studies of ducks, ibis and city parks found.",
  h1: "Can Birds Eat Bread, or Is It Just Filler?",
  image: photo("food-bread", "Brown bread cut into slices, the leftover behind the question can birds eat bread", "Sliced whole wheat bread."),
  intro: [
    "Can birds eat bread? They can swallow and digest it, but it is filler that takes the place of real food, so we do not recommend putting it out. No source we read calls fresh, plain bread poisonous to wild birds. The trouble is what it lacks, what grows on it, and how much of it people throw. If you want a better plan for the crusts, start with our guide on [what to feed birds](/bird-food).",
    "Experts are not unanimous, and this page shows where they part ways. It also looks at angel wing, the deformity that park signs blame on bread, because the research behind that claim is thinner than the signs suggest.",
  ],
  sections: [
    {
      heading: "The short answer on bread",
      slot: "verdict",
      paragraphs: [
        "Oregon State University Extension puts bread on its list of foods to avoid, next to donuts, cookies and crackers, because baked goods do not supply the nutrition birds need and go moldy easily [1]. Tufts Wildlife Clinic, a veterinary teaching hospital, says bread has no real nutritional value for birds whether it is fresh or stale [2].",
        "That is advice for wild birds in general. We found no feeding trial on cardinals, chickadees or other common American feeder birds.",
      ],
    },
    {
      heading: "Where the experts disagree about feeding birds bread",
      paragraphs: [
        "Britain's RSPB has taken a softer line. Its older leaflet accepted every type of bread as one part of a varied diet, while warning that a bird living mostly on bread can run short of vitamins or starve [3]. Its current list is stricter for part of the year: no bread or other dry, hard food in spring and summer, since parent birds may carry it to the nest and chicks can choke [4].",
        "Both camps agree on the main point. Bread is poor food, and the argument is only over whether a little of it matters. Since seed costs little and does the job properly, we side with the cautious answer.",
      ],
      table: {
        caption: "What each organization says about bread",
        headers: ["Source", "Position", "Main reason"],
        rows: [
          ["Oregon State Extension", "Avoid", "Poor nutrition, mold, draws starlings, rats and mice [1]"],
          ["Tufts Wildlife Clinic", "Avoid", "No real food value; moldy bread can do harm [2]"],
          ["RSPB leaflet, 2008", "Small amounts, moistened and crumbled", "Acts as an empty filler [3]"],
          ["Utrecht University", "Worst of the common handouts", "Short on amino acids, fatty acids and vitamins; high in salt [5]"],
          ["New York DEC", "Do not feed waterfowl", "Low protein, crowding and disease [6]"],
        ],
      },
    },
    {
      heading: "What happens when a whole city feeds bread to its birds",
      paragraphs: [
        "The best numbers come from Amsterdam. Veterinary researchers from Utrecht watched seven public areas, recorded who was feeding what, and found that bread made up about 67 percent of all the food offered. Most people said they did it so leftovers would not go to waste [7].",
        "In six of the seven areas the handouts held more energy than the birds present could use [7]. The university worked out that the surplus could keep an average of 153 rats going in each area, and brown rats eat waterfowl eggs and ducklings [5]. One person's two slices look harmless. The twentieth person's two slices end up as rat food or pond scum.",
        "A smaller experiment looked inside the birds. Scientists in Florida raised 20 White Ibis nestlings and gave half of them a city-style diet with added white bread and less seafood. The bread group's blood was worse at killing a strain of Salmonella, although most of the other health measures hardly changed [8]. The diet differed in two ways at once, so bread cannot take all the blame.",
      ],
    },
    {
      heading: "Does bread cause angel wing?",
      paragraphs: [
        "Angel wing is a twist in the last joint of the wing that leaves the flight feathers sticking out sideways. Many wildlife agencies and clinics tie it to handouts, and Audubon magazine says bread may cause it [9].",
        "The published studies we found are nearly all about farmed ducks and geese, and they point in several directions. One breeding study of 1,696 White Roman geese estimated a fair share of inherited risk in a line selected for heavy bodies [10]. Another team produced the deformity in Muscovy ducks by infecting them with a goose virus, while noting that diet and surroundings had been reported as causes too [11].",
        "So an honest summary is this: diet is a suspected cause, bread has not been proven to be the cause, and we found no study that clears it for growing ducklings either. Angel wing is a waterfowl problem. It is not a reason to panic over a sparrow with a crumb.",
      ],
    },
    {
      heading: "Moldy bread is a different matter",
      paragraphs: [
        "Never give birds bread that has begun to turn. Aspergillus, a common mold, can cause an infection of the airways called aspergillosis, which the U.S. Geological Survey describes as sometimes rapidly fatal in wild birds [12]. New York's wildlife agency warns that it turns up where scattered food piles up and spoils [6].",
      ],
    },
    {
      heading: "Can birds eat bread safely if there is nothing else?",
      paragraphs: [
        "If a child has a slice in hand and the birds are already waiting, these steps keep the harm low. Moistening, crumbling and clearing up come from the RSPB leaflet, the most permissive source here [3]. The size and amount limits are ours.",
      ],
      list: [
        "Use plain, fresh bread. Brown is better than white. Leave out anything with garlic, chocolate, raisins or a salty crust.",
        "Crumble it to pieces no bigger than a pea, and dampen it if it is dry.",
        "Offer one slice at most for a whole yard, mixed into seed, and not every day.",
        "Skip it from spring through late summer, while there are young in the nest.",
        "Pick up what is left before dark so it does not feed rats overnight.",
      ],
      after: [
        "Crusts thrown on a lawn tend to be found first by starlings, one of the unwanted species Oregon State names [1].",
      ],
    },
    {
      heading: "Better than bread, for the same effort",
      paragraphs: [
        "Dry [oats from the pantry](/bird-food/oats) take no more work than a torn crust, and a spoonful of plain cooked [rice](/bird-food/rice) uses up leftovers with less to worry about. For regular feeding, black oil sunflower seed or white millet on a clean [ground feeder](/feeders/ground-feeder) will please far more species.",
        "At a pond where feeding is allowed, Audubon suggests cracked corn or oats in modest amounts [9]. Check for signs first, because many parks ban it. The kindest thing for stale bread is usually the compost bin.",
      ],
    },
  ],
  faqHeading: "Bread and birds: quick questions",
  faq: [
    { question: "A bird ate a lot of bread in my yard. What should I do?", answer: "Stop putting it out and let the bird go back to natural food. A healthy wild bird that flies off needs no help. If one is weak, fluffed up or unable to fly, call a licensed wildlife rehabilitator and do not try to feed or treat it yourself." },
    { question: "Is toast or whole wheat bread any better?", answer: "Only slightly. The RSPB ranks brown above white and moist above stale [3], but toasting makes bread harder and adds nothing a bird needs." },
    { question: "Will ducks starve if people stop bringing bread?", answer: "Opinions differ on sudden stops. A British swan rescue told CBC that many swans in flocks used to bread were underweight after visitors quit [13]. New York's DEC says ducks and geese adapt quickly to natural foods when handouts end in good time [6]." },
    { question: "Does bread swell up in a bird's stomach?", answer: "None of the agencies or clinics cited here lists swelling as a danger of bread. Their concerns are poor nutrition, mold, pests and dry lumps that choke nestlings." },
  ],
  sources: [
    { id: 1, label: "Oregon State University Extension, EC 1554: Feed Wild Birds (reprinted 2003), copy at UC ANR", url: "https://ucanr.edu/sites/csnce/files/124156.pdf", accessed: READ },
    { id: 2, label: "Cummings School of Veterinary Medicine at Tufts University: Birdfeeders and Wildlife", url: "https://vetmed.tufts.edu/resource-library/birdfeeders-and-wildlife", accessed: READ },
    { id: 3, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 4, label: "RSPB: How and what to feed your garden birds", url: "https://www.rspb.org.uk/helping-nature/what-you-can-do/activities/open-a-bird-cafe", accessed: READ },
    { id: 5, label: "Utrecht University: What to feed ducks, according to science (2021)", url: "https://www.uu.nl/en/background/what-to-feed-ducks-according-to-science", accessed: READ },
    { id: 6, label: "New York State Department of Environmental Conservation: Stop Feeding Waterfowl", url: "https://www.dec.ny.gov/animals/7001.html", accessed: READ },
    { id: 7, label: "Burt et al., Nutritional implications of feeding free-living birds in public urban areas, Journal of Animal Physiology and Animal Nutrition (2021), abstract", url: "https://europepmc.org/article/MED/32949068", accessed: READ },
    { id: 8, label: "Effects of an anthropogenic diet on white ibis nestlings raised in captivity, Ecology and Evolution (2020), abstract", url: "https://europepmc.org/article/MED/32788990", accessed: READ },
    { id: 9, label: "Audubon magazine: When It's Okay (or Not) to Feed Birds (2018)", url: "https://www.audubon.org/magazine/when-its-okay-or-not-feed-birds", accessed: READ },
    { id: 10, label: "Heredity of angel wing and growth performance in White Roman geese, Animal Bioscience (2025), abstract", url: "https://europepmc.org/article/MED/40369751", accessed: READ },
    { id: 11, label: "Involvement of Goose Parvovirus in Induction of Angel Wing Syndrome in Muscovy Ducks, Avian Diseases (2022), abstract", url: "https://europepmc.org/article/MED/36715467", accessed: READ },
    { id: 12, label: "U.S. Geological Survey, National Wildlife Health Center: Aspergillosis (1999)", url: "https://www.usgs.gov/publications/aspergillosis", accessed: READ },
    { id: 13, label: "CBC Radio, As It Happens: Should you feed bread to ducks? (2019)", url: "https://www.cbc.ca/radio/asithappens/as-it-happens-wednesday-edition-1.5332037/should-you-feed-bread-to-ducks-it-s-better-than-nothing-says-animal-rescuer-1.5329117", accessed: READ },
  ],
  verdict: {
    answer: "Not recommended",
    summary: "Plain bread is not toxic to wild birds, but it fills them up without giving them the nutrition they need, and moldy bread can make them sick.",
    preparation: "Best left out. If used at all: plain, fresh, crumbled to pea size and dampened.",
    amount: "None as a habit; at most one crumbled slice for the whole yard, outside nesting season.",
    evidence: "General advice",
    sourceIds: [1, 2, 3, 5],
    reviewedAt: null,
  },
  relatedFoods: ["cereal", "cheese", "oats", "rice"],
};
