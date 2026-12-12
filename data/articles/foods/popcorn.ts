import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "popcorn",
  food: "popcorn",
  foodSlug: "popcorn",
  keyword: "can birds eat popcorn",
  title: "Can Birds Eat Popcorn? Plain Yes, Movie Style No",
  description: "Can birds eat popcorn? A little plain, air-popped popcorn is fine as a winter treat. Salt and butter are the problem. See the numbers and a safe garland.",
  h1: "Can Birds Eat Popcorn?",
  image: photo("food-popcorn", "Plain white popcorn in a glass bowl, the only style to consider when asking can birds eat popcorn", "Plain popcorn in a glass bowl."),
  intro: [
    "Can birds eat popcorn? Yes, a few pieces, if it is air-popped with no salt, butter, oil or flavoring. It will not hurt a songbird in that form, and it will not do much for one either. Think of it as a decoration that happens to be edible, and rely on the foods in our [what to feed birds](/bird-food) guide for the real calories.",
    "Salted, buttered, caramel and microwave popcorn should stay indoors. For a bird that weighs an ounce, the amount of salt that counts as dangerous is surprisingly small, and the sums are worth seeing.",
  ],
  sections: [
    {
      heading: "Why salted popcorn is risky for a small bird",
      paragraphs: [
        "Canadian and American reports of songbirds dying beside salted roads led researchers to test salt on wild-caught House Sparrows. Signs of poisoning appeared at doses of 1,500 milligrams per kilogram of body weight and above: the birds grew dull, staggered and could not perch. Half would be expected to die at roughly 3,000 to 3,500 milligrams per kilogram when they had no water [1].",
        "A House Sparrow averages 28.5 grams [2]. Our arithmetic turns the lower figure into about 43 milligrams of salt, less than a hundredth of a level teaspoon. The birds in that study went six hours without water afterward, so a yard with a birdbath is kinder than the test. Even so, a salty snack eaten by the beakful is a bad bet.",
      ],
    },
    {
      heading: "Popcorn for birds in one box",
      slot: "verdict",
      paragraphs: [
        "Audubon magazine includes popcorn in its instructions for holiday decorations that feed birds, and asks for it unsalted, unbuttered and preferably stale [3]. Maine Audubon naturalist Doug Hitchcox also allows a little, but stresses moderation because popcorn has little of the nutrition or fat that wildlife needs in a northern winter [4].",
        "Those are general statements. We found no study of popcorn and wild songbirds, and no list of species that prefer it.",
      ],
    },
    {
      heading: "Butter, oil and microwave bags",
      paragraphs: [
        "Grease is a second hazard, separate from salt. The RSPB warns that soft fats and vegetable oils smear easily onto feathers and spoil the waterproofing and insulation that keep a bird alive in cold weather [5]. Melted butter on popcorn behaves the same way on a bill or a breast.",
        "Microwave bags normally contain fat and salt before you add anything. If the ingredients list more than corn, keep it for yourself.",
      ],
      table: {
        caption: "Sorting the popcorn bowl",
        headers: ["Type", "For birds?", "Reason"],
        rows: [
          ["Air-popped, nothing added", "Yes, a few pieces", "Harmless filler"],
          ["Popped in oil, unsalted", "Better not", "Oil can foul feathers [5]"],
          ["Salted or buttered", "No", "Salt is toxic to small birds in modest doses [1]"],
          ["Caramel, kettle or cheese flavored", "No", "Sugar, salt and sticky coatings"],
          ["Unpopped plain kernels", "Crack them first", "Every species in the Geis trials took more fine cracked corn than coarse [11]"],
          ["Moldy or damp leftovers", "No", "Bin it"],
        ],
      },
    },
    {
      heading: "Do not throw popcorn to ducks",
      paragraphs: [
        "Pond birds get popcorn far more often than feeder birds do, and here the advice turns firm. New York's wildlife agency names it, along with bread, as a low-protein and very poor substitute for what waterfowl find on their own [6]. Tufts Wildlife Clinic says a wing deformity known as angel wing is common in waterfowl fed white bread, popcorn and crackers [7].",
        "The director of a Massachusetts wildlife hospital, who sees those patients, concedes there has been little scientific study of the condition. She adds that it chiefly affects waterfowl, not young songbirds, whose parents bring them a varied diet [8]. So the risk is greatest in exactly the place where people toss the most. The story is much the same with [bread](/bird-food/bread).",
      ],
    },
    {
      heading: "How to make a popcorn garland birds can use",
      ordered: true,
      paragraphs: [
        "A string on an outdoor tree hands out popcorn slowly, a piece at a time, and it is easy to take away afterward.",
      ],
      list: [
        "Pop plain kernels in an air popper and leave them out for a day or two. Slightly stale pieces break less when you thread them [9].",
        "Cut strong cotton thread into lengths of about five feet, which are easier to handle than one long strand [9].",
        "Alternate each piece of popcorn with two or three cranberries or chunks of fruit, so that fruit makes up most of the string.",
        "Drape it along firm branches with no loose loops a bird could catch a foot in.",
        "Take the garland down after a week, or sooner if rain turns it soggy or raccoons find it.",
      ],
      after: [
        "Fruit as the main ingredient is Maine advice too: the Bangor Daily News suggests loading garlands with fruit and berries because popcorn is only all right in moderation [4]. Dried [raisins](/bird-food/raisins) can go on the thread where no dog can reach them.",
      ],
    },
    {
      heading: "Can birds eat popcorn every day?",
      paragraphs: [
        "They should not. Two cups of air-popped corn hold about 60 calories with very little fat [10], and most of that bulk is air. A small bird on a January afternoon needs dense fuel, and daylight is too short to spend on packing material.",
        "If you like the idea of corn, buy it cracked. In the government's Geis feeder study, fine cracked corn was eaten by white-throated sparrows, juncos, cardinals and Mourning Doves, though only about a third as often as white millet [11]. It must be fresh and dry, since the University of Arkansas extension service calls corn the bird food most likely to carry aflatoxins, poisons made by mold [12].",
        "Fat works better still. A suet cake or a smear of [peanut butter](/bird-food/peanut-butter) beats any amount of popcorn for woodpeckers and chickadees, and our [suet feeder notes](/feeders/for/suet) show how to hang one.",
      ],
    },
  ],
  faqHeading: "Popcorn questions, answered briefly",
  faq: [
    { question: "What if birds already ate my buttered popcorn?", answer: "Pick up the rest and make sure clean water is available. Most birds will have taken only a little. A bird that staggers, cannot perch or sits hunched on the ground needs a licensed wildlife rehabilitator, and soon." },
    { question: "Can birds choke on popcorn hulls?", answer: "We could not find a documented case. Breaking large pieces in half is a simple precaution, and leaving hard, half-popped kernels out of the mix is another." },
    { question: "Is popcorn all right in spring?", answer: "We would stop before nesting starts. The RSPB asks people to avoid dry, hard foods in spring and summer because adults may carry them to chicks that can choke [13]." },
    { question: "Will popcorn attract cardinals?", answer: "Do not count on it. Cardinals came to every kind of sunflower seed in the federal study [11], and there is no comparable evidence for popcorn." },
  ],
  sources: [
    { id: 1, label: "Toxicity of sodium chloride to house sparrows, Journal of Wildlife Diseases (2005), abstract", url: "https://europepmc.org/article/MED/16107671", accessed: READ },
    { id: 2, label: "Animal Diversity Web, University of Michigan: Passer domesticus (House Sparrow)", url: "https://animaldiversity.org/accounts/Passer_domesticus/", accessed: READ },
    { id: 3, label: "Audubon magazine: Outdoor Holiday Decorations That Double as Delectable Treats for Birds (Winter 2020)", url: "https://audubon.org/magazine/winter-2020/diy-outdoor-holiday-decorations-double-delectable", accessed: READ },
    { id: 4, label: "Bangor Daily News: How to make outdoor holiday decorations that feed wildlife (2020)", url: "https://www.bangordailynews.com/2020/12/01/outdoors/act-out/how-to-make-outdoor-holiday-decorations-that-feed-wildlife/", accessed: READ },
    { id: 5, label: "RSPB: What do birds eat (archived 2020 page)", url: "https://web.archive.org/web/2020/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/", accessed: READ },
    { id: 6, label: "New York State Department of Environmental Conservation: Stop Feeding Waterfowl", url: "https://www.dec.ny.gov/animals/7001.html", accessed: READ },
    { id: 7, label: "Tufts Wildlife Clinic: Feeding Wildlife", url: "https://vet.tufts.edu/tufts-wildlife-clinic/resource-library/feeding-wildlife", accessed: READ },
    { id: 8, label: "Deborah Robbins Millman, Cape Wildlife Center, in Live Science: Feed the Birds? Not Popcorn and Crumbled Bread", url: "https://www.livescience.com/47031-dont-feed-the-birds.html", accessed: READ },
    { id: 9, label: "Clemson Extension's Making It Grow, South Carolina Public Radio: Popcorn garlands (2023)", url: "https://www.southcarolinapublicradio.org/show/making-it-grow/2023-07-29/popcorn-garlands", accessed: READ },
    { id: 10, label: "University of Nebraska-Lincoln, UNL Food: What's Popping?", url: "https://food.unl.edu/free-resources/newsletters/family-fun-run/whats-popping/", accessed: READ },
    { id: 11, label: "Geis, Relative Attractiveness of Different Foods at Wild Bird Feeders, USFWS Special Scientific Report, Wildlife No. 233 (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 12, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 13, label: "RSPB: How and what to feed your garden birds", url: "https://www.rspb.org.uk/helping-nature/what-you-can-do/activities/open-a-bird-cafe", accessed: READ },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Wild birds can have a little plain, air-popped popcorn as an occasional winter treat, but never popcorn with salt, butter or flavoring, and it should not be fed to ducks.",
    preparation: "Air-popped with nothing added; large pieces broken up or threaded on a garland.",
    amount: "A small handful for the whole yard, now and then in winter.",
    evidence: "General advice",
    sourceIds: [1, 3, 4, 6],
    reviewedAt: null,
  },
  relatedFoods: ["cereal", "bread", "peanut-butter"],
};
