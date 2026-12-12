import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "pumpkin-seeds",
  food: "pumpkin seeds",
  foodSlug: "pumpkin-seeds",
  keyword: "can birds eat pumpkin seeds",
  title: "Can Birds Eat Pumpkin Seeds? From Carving to Feeder",
  description: "Can birds eat pumpkin seeds? Yes, once cleaned, dried and left unsalted. Learn the oven settings, which birds crack them and when to chop them small.",
  h1: "Can Birds Eat Pumpkin Seeds After Halloween?",
  image: photo("food-pumpkin-seeds", "Whole white pumpkin seeds, the autumn leftover behind the question can birds eat pumpkin seeds", "Whole pumpkin seeds in the shell."),
  intro: [
    "Can birds eat pumpkin seeds? Yes. Scooped from a jack-o'-lantern, rinsed, fully dried and left unsalted, they are good food for cardinals, jays and other birds with strong bills, and chopping opens them up to smaller species. They are one of the rare kitchen scraps that closely resemble ordinary birdseed, so they fit easily beside the choices in [what to feed birds](/bird-food).",
    "The carving table is where most people meet the question, usually with wet hands and a bowl of orange strings. The seeds are the part worth saving for birds. The rest of the pumpkin is a different matter, and wildlife agencies have firm views on it.",
  ],
  sections: [
    {
      heading: "Are pumpkin seeds good for birds? Verdict",
      slot: "verdict",
      paragraphs: [
        "Two American sources carry this answer. The University of Arkansas extension service lists pumpkin and melon seeds among homemade foods for songbirds, provided they are baked or dried right through [1]. Georgia's Department of Natural Resources says many birds find them just as desirable as sunflower seeds [2].",
        "The RSPB in Britain was cooler. Its old feeding leaflet called the seeds harmless and possibly nutritious, then added that birds seldom take them [3]. The disagreement is about appetite, not safety. Put out a small trial batch before you dry the harvest of six pumpkins.",
      ],
    },
    {
      heading: "From pumpkin pulp to dry seeds",
      ordered: true,
      paragraphs: [
        "Wet seeds clump and grow mold, so drying is the step that counts. This is the Georgia method, with our notes [2].",
      ],
      list: [
        "Drop the pulp into a colander and run a hose or tap over it until the strings let go.",
        "Pick out the seeds and spread them one layer deep on a towel or a window screen.",
        "Dry them in the sun, or in an oven set between 175 and 200°F. Look in every ten minutes, since they scorch quickly.",
        "Snap one in half. It should crack cleanly; if it bends, carry on drying.",
        "Cool, bag and freeze whatever you will not use this week. Frozen dry seeds keep for up to three months.",
      ],
      after: [
        "In a hurry? The Missouri Department of Conservation roasts cleaned seeds at 400°F until golden, which takes 5 to 15 minutes, and suggests them for birds or people [4]. Take the birds' share out before you add oil, salt or spice to your own.",
      ],
    },
    {
      heading: "Which birds can open pumpkin seeds",
      paragraphs: [
        "The seed is wide and flat, which is a lot for a small bill to handle. Arkansas names just three likely customers: Blue Jay, Northern Cardinal and possibly catbird [1]. Georgia does not give a tested list. It points instead to the birds that love sunflower, on the theory that they will like both [2].",
      ],
      table: {
        caption: "Matching the form of the seed to the bird",
        headers: ["Form", "Better for", "Why"],
        rows: [
          ["Whole, in the shell", "Cardinals and jays", "Named by Arkansas as takers [1]"],
          ["Roughly chopped", "Chickadees, titmice, nuthatches", "Pieces are small enough to carry off; Arkansas advises chopping for small birds [1]"],
          ["Finely chopped, on a low tray", "Juncos and doves", "Both feed on sunflower [2] and like flat surfaces"],
          ["Green shelled kernels, plain", "All of the above", "No hull to crack; check the bag for salt"],
        ],
      },
      after: [
        "A few pulses in a food processor are enough for chopping. For the species most likely to crack them whole, see our page on [cardinals and pumpkin seeds](/bird-food/pumpkin-seeds/northern-cardinal).",
      ],
    },
    {
      heading: "Offering the seeds at a feeder",
      paragraphs: [
        "Whole pumpkin seeds are a poor fit for the small ports of a tube feeder. Georgia's writer prefers a feeding table or open tray, and has a trick for birds that do not recognize the new food: scatter a few on a layer of black oil sunflower. By the time the sunflower is gone, some bird will usually have tried one [2].",
        "Begin with a quarter cup. Seeds in an open tray get rained on, so empty it after wet weather, and scrub it weekly. Arkansas advises soap and water followed by one part bleach to nine parts water, then a rinse and a full dry [1].",
        "Squirrels and chipmunks enjoy them as well [2]. A baffle on the pole helps more than any change in recipe.",
      ],
    },
    {
      heading: "What about the rest of the pumpkin?",
      paragraphs: [
        "Here the agencies part ways. Georgia is relaxed about setting out chunks and small pumpkins for wildlife [2]. Colorado Parks and Wildlife tells residents never to do it: pumpkins bring bears to porches, draw deer and the mountain lions that follow them, and gather animals that can pass disease along [5]. The Illinois Department of Natural Resources also advises against it, and the state makes most wildlife feeding illegal, with an exception for bird and squirrel feeders near a home [6].",
        "Look up your own state's rule before leaving a whole pumpkin outside. In bear country, compost it or hand it to a farm. Colorado notes that painted pumpkins and those with melted wax inside are not safe for any animal to eat [5], and we would not save seeds from those either.",
      ],
    },
    {
      heading: "Can birds eat pumpkin seeds sold as snacks?",
      paragraphs: [
        "Snack packs are generally salted, and some are flavored. Leave them indoors. The same RSPB leaflet says garden birds cannot process salt and that large amounts harm the nervous system [3]. Raw, unsalted kernels from the baking aisle are fine, as are packets with a single ingredient on the label.",
        "Do not use seed sold for planting. Arkansas warns that seed dyed red for sowing is often coated with fungicide that is highly toxic to birds [1]. Its warning is about corn and other dyed seeds, but the same care makes sense with any garden packet.",
      ],
    },
    {
      heading: "When sunflower is the simpler choice",
      paragraphs: [
        "A pumpkin yields a pleasant seasonal extra, not a winter's supply. Black oil sunflower needs no scooping or baking and has a far stronger record: it was one of the two clear winners when a federal study counted 179,000 feeder visits [7]. Shrubs that hold [berries into winter](/plants/berry-producing-plants) cover the birds that do not eat seed.",
      ],
    },
  ],
  faqHeading: "Pumpkin seed questions each fall",
  faq: [
    { question: "Do pumpkin seeds deworm birds?", answer: "Do not count on it. Illinois Extension says the compound credited with this varies from squash to squash, with no known dose or effectiveness [6]. In one trial, hens given 10 grams of pumpkin seed a day ended up with no fewer roundworms than untreated hens [8]. Offer the seeds as food only." },
    { question: "Can I put seeds out raw, straight from the pumpkin?", answer: "Raw is not the problem; wet is. A handful eaten the same day should do no harm, but damp seeds with pulp attached spoil fast, so dry any you intend to leave in a tray." },
    { question: "Are squash and melon seeds just as good?", answer: "Arkansas treats melon seeds exactly like pumpkin seeds [1]. Squash seeds come from the same plant family, and we would clean and dry them in the same way." },
    { question: "Can a hollowed pumpkin be used as a bird feeder?", answer: "Yes, for a few days. Missouri's conservation department carves one with a wide mouth and fills the bottom with sunflower or roasted pumpkin seeds [4]. Retire it at the first sign of mold, and skip it where bears are active." },
  ],
  sources: [
    { id: 1, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 2, label: "Georgia DNR Wildlife Resources Division, Out My Backdoor: Turning the Jack-O'-Lantern into Wildlife Treats", url: "https://georgiawildlife.com/out-my-backdoor-turning-jack-o’-lantern-wildlife-treats", accessed: READ },
    { id: 3, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation: How To: Carve a Snack-o'-Lantern", url: "https://mdc.mo.gov/node/284581", accessed: READ },
    { id: 5, label: "Colorado Parks and Wildlife: Keep wildlife in mind when placing pumpkins this season", url: "https://cpw.state.co.us/news/10022026/keep-wildlife-mind-when-placing-pumpkins-season", accessed: READ },
    { id: 6, label: "Illinois Extension: Don't dump Halloween pumpkins, donate or compost them", url: "https://extension.illinois.edu/news-releases/dont-dump-halloween-pumpkins-donate-or-compost-them", accessed: READ },
    { id: 7, label: "U.S. Fish and Wildlife Service news release on the Geis bird feeding study (November 28, 1980)", url: "https://www.fws.gov/sites/default/files/documents/historic-news-releases/1980/19801128.PDF", accessed: READ },
    { id: 8, label: "Pumpkin seeds, lemongrass essential oil and ripleaf leaves as feed additives for Ascaridia galli infected laying hens (2023), abstract", url: "https://europepmc.org/article/MED/36449119", accessed: READ },
  ],
  verdict: {
    answer: "Yes",
    summary: "Clean, dry, unsalted pumpkin seeds are good food for wild birds, whole for cardinals and jays and chopped for smaller species.",
    preparation: "Rinse off the pulp, dry in the sun or at 175 to 200°F, and chop for small birds; no oil, salt or spice.",
    amount: "About a quarter cup at a time in an open tray, mixed with sunflower.",
    evidence: "General advice",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["eggshells", "peanut-butter", "popcorn"],
};
