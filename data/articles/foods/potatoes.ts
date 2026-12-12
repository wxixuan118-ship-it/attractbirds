import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "potatoes",
  food: "potatoes",
  foodSlug: "potatoes",
  keyword: "can birds eat potatoes",
  title: "Can Birds Eat Potatoes? Cooked Yes, Green Never",
  description: "Can birds eat potatoes? Plain cooked ones, in small amounts. Learn why raw, green and sprouting potatoes are out, and what to do with mash, skins and fries.",
  h1: "Can Birds Eat Potatoes Left Over From Dinner?",
  image: photo("food-potatoes", "Three potatoes baked in their skins, the plain form to use when asking can birds eat potatoes", "Plain potatoes baked in their skins."),
  intro: [
    "Can birds eat potatoes? They can have a little if the potato is fully cooked, plain and cold, but raw, green or sprouting potatoes should never go outside. The same tuber can be a harmless bit of starch or a source of natural poison, depending on its color and whether it has seen a pot. For foods with fewer conditions attached, start with [what to feed birds](/bird-food).",
    "Hardly anyone in the United States has written official advice on this leftover. What follows combines British bird charities, poultry nutrition and a Cornell University guide to poisonous plants, and we say which is which.",
  ],
  sections: [
    {
      heading: "Green and sprouting potatoes: the real danger",
      paragraphs: [
        "Potatoes belong to the nightshade family and make defensive chemicals, chiefly solanine and chaconine. Cornell's animal science department explains that light triggers their production along with the green color, and that levels run highest in sprouts and green skin. All classes of livestock are susceptible, with effects ranging from an inflamed gut to weakness and breathing trouble [1].",
        "Cooking is not a rescue. Cornell says the compounds are not destroyed by cooking or by drying at high temperatures [1]. The University of Florida's extension office in Holmes County gives the same warning to chicken keepers: no green peels, no sprouting tubers, no spoiled ones [2].",
        "We found no measured toxic dose for songbirds. Given their size, we would not go looking for one. If a potato is green anywhere, all of it goes in the trash.",
      ],
    },
    {
      heading: "Why raw potatoes are a poor choice too",
      paragraphs: [
        "A raw potato that shows no green is less alarming but still bad food. Feedipedia, the animal feed encyclopedia run with support from the United Nations food agency, notes that raw potato protein carries a strong protease inhibitor, so animals with a simple stomach digest it badly. It recommends boiling or steaming to get value from the starch [3].",
        "Once cooked, potatoes have a decent record in birds of a different sort. The same reference says poultry have been fed them at up to 40 percent of the ration, although growing birds did worse once the share rose above 20 percent [3]. A hen is not a chickadee. It does show that cooked potato is digestible to a bird and that too much of it holds back growth.",
      ],
    },
    {
      heading: "Verdict on cooked potatoes for wild birds",
      slot: "verdict",
      paragraphs: [
        "The RSPCA includes boiled potatoes among scraps suitable for garden birds [4]. An RSPB page, since replaced, went further and called cold baked potatoes, roast potatoes and mash with real fat suitable food, while noting that birds rarely eat French fries [5].",
        "Newer RSPB guidance cuts the other way: it says to avoid cooked food altogether because it can bring rats [6]. The Audubon Society of Rhode Island also opposes cooked food, on digestive grounds [7]. With advice that mixed, a spoonful now and then is as far as we would go.",
      ],
    },
    {
      heading: "Can birds eat potatoes in every form? A kitchen checklist",
      paragraphs: [
        "Salt settles most of these cases. The RSPB page that welcomed potatoes also stated that garden birds can barely process salt, that large amounts are toxic, and that salted food should never be put out [5].",
      ],
      table: {
        caption: "What to do with each kind of leftover potato",
        headers: ["Leftover", "Verdict", "Condition"],
        rows: [
          ["Baked, flesh only", "A little", "Cold, split open, no salt or sour cream"],
          ["Boiled", "A little", "Cooked in unsalted water and cut small"],
          ["Mashed", "A little", "Only if made without milk, salt or garlic"],
          ["Roasted", "Usually no", "Fine plain; most are salted or coated in pan fat"],
          ["French fries and chips", "No", "Salt and oil"],
          ["Raw peelings", "No", "Hard to digest, and green patches are easy to miss [1][3]"],
          ["Sprouted or green", "Never", "Contains solanine, which survives cooking [1]"],
        ],
      },
      after: [
        "Mash deserves a second look. Restaurant and boxed versions often contain milk and salt, and the RSPB says milk should never be given to any bird [8]. Set a spoonful of potato aside before you add anything.",
      ],
    },
    {
      heading: "How to serve potatoes to birds in winter",
      ordered: true,
      paragraphs: [
        "Frozen weather is the only time we would bother. A potato is mostly water and starch, which gives quick energy and not much else.",
      ],
      list: [
        "Let the cooked potato cool completely. Steam in cold air turns to ice on the surface.",
        "Peel it, then crumble the flesh into bits no larger than a pea.",
        "Put one heaped tablespoon on a tray or a flat stone, away from where dogs roam.",
        "Roll the bits in crushed unsalted peanuts or sunflower hearts if you want to add the fat that potato lacks.",
        "Clear everything by late afternoon, before rats and raccoons start their rounds.",
      ],
      after: [
        "Expect starlings, crows and jays to be quickest. The University of Arkansas extension service warns that leftovers in general attract starlings and house sparrows as well as rats, mice and raccoons [9]. If that is what you get, stop.",
      ],
    },
    {
      heading: "Alternatives that beat potatoes",
      paragraphs: [
        "Swap starch for seed and you feed the same birds better. White millet on a low [ground feeder](/feeders/ground-feeder) suits doves and sparrows, and sunflower hearts suit nearly everyone else. Among leftovers, plain [rice](/bird-food/rice) is easier to portion and has no green stage to worry about, and unseasoned [pumpkin seeds](/bird-food/pumpkin-seeds) bring the fat and protein that potato does not.",
      ],
    },
  ],
  faqHeading: "Remaining potato questions",
  faq: [
    { question: "Can birds eat sweet potatoes?", answer: "They are a different plant, and the green-skin warning on this page is about white potatoes. We found no reliable source on wild birds and sweet potato, so we make no recommendation beyond keeping it plain, cooked and rare." },
    { question: "Birds pecked at green potatoes in my garden. Now what?", answer: "Cover or remove the exposed tubers so it does not continue. If a bird looks drowsy, struggles to breathe or cannot stand, call a wildlife rehabilitator or your state wildlife agency, and tell them what it ate." },
    { question: "Are potato skins all right if they are baked?", answer: "Leave them out. Green skin holds some of the highest toxin levels in the plant, oven heat does not destroy them [1], and baked skins are often oiled and salted as well." },
    { question: "Why do gulls and crows steal fries if fries are bad for them?", answer: "Because they are easy calories. A bird taking a food tells you that it is available and tasty, not that it is good for the bird." },
  ],
  sources: [
    { id: 1, label: "Cornell University Department of Animal Science, Plants Poisonous to Livestock: Steroid Alkaloids", url: "https://poisonousplants.ansci.cornell.edu/toxicagents/steroid.html", accessed: READ },
    { id: 2, label: "UF/IFAS Extension Holmes County: 10 Foods You Should Never Feed Chickens", url: "https://blogs.ifas.ufl.edu/holmesco/?p=28475", accessed: READ },
    { id: 3, label: "Feedipedia (INRAE, CIRAD, AFZ and FAO): Potato tubers", url: "https://www.feedipedia.org/node/547", accessed: READ },
    { id: 4, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 5, label: "RSPB: Household scraps for birds (archived 2022 page)", url: "https://web.archive.org/web/2022/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/household-scraps-for-birds/", accessed: READ },
    { id: 6, label: "RSPB: How and what to feed your garden birds", url: "https://www.rspb.org.uk/helping-nature/what-you-can-do/activities/open-a-bird-cafe", accessed: READ },
    { id: 7, label: "Audubon Society of Rhode Island: Tips to Help Birds During Winter Weather (updated 2025)", url: "https://asri.org/news-events/articles-2020-01/brrr-feeding-audubon-offers-tips-to-help-birds-during-winter-weather.html", accessed: READ },
    { id: 8, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 9, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "Wild birds can have a little plain, cooked, unsalted potato in cold weather; raw, green and sprouting potatoes are unsafe and cooking does not fix a green one.",
    preparation: "Fully cooked, cold, peeled and crumbled, with no salt, milk or oil.",
    amount: "One heaped tablespoon for the yard on a freezing day, cleared the same afternoon.",
    evidence: "General advice",
    sourceIds: [1, 3, 4, 5, 6],
    reviewedAt: null,
  },
  relatedFoods: ["rice", "cheese", "bread"],
};
