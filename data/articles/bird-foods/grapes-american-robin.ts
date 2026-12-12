import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "american-robin",
  food: "grapes",
  foodSlug: "grapes",
  bird: { slug: "american-robin", plural: "robins" },
  keyword: "can robins eat grapes",
  title: "Can Robins Eat Grapes? Yes, If You Cut the Big Ones",
  description: "Can robins eat grapes? Yes. They strip wild vines and wine grapes whole, but a table grape is bigger than either. How to cut and serve them.",
  h1: "Can Robins Eat Grapes?",
  image: photo("ask-grapes-american-robin", "American Robin among red winter berries, a fruit eater that raises the question can robins eat grapes", "An American Robin among winter berries."),
  intro: [
    "Can robins eat grapes? Yes: wild grapes are a regular part of the American Robin's food, vineyards lose fruit to it every fall, and Maryland's wildlife agency counts grapes among the bird's favorite feeder foods [1]. The one thing to change is the size. Supermarket grapes are far larger than wild ones, so cut them. For raisins, seeds and other species, start with [grapes for birds](/bird-food/grapes).",
    "Keep them away from the dog while you do it. Grapes and raisins can damage a dog's kidneys [2], which makes a dish on the lawn a poor idea in some yards.",
  ],
  sections: [
    {
      heading: "Wild grapes, wine grapes, table grapes: which can robins eat?",
      paragraphs: [
        "All three, though not in the same way. Federal biologists who examined 1,236 robin stomachs found three kinds of wild grape and ranked them with dogwood and wild cherry among the bird's most important fruits [3]. Wild grapes are small and seedy. The robin gulps the fruit, digests the pulp and gets rid of the seeds later; stones too large to pass are coughed back up [4].",
        "Wine grapes are the next size up, and robins handle those as well. California's pest guidelines describe robins and starlings pulling off the entire grape, while house finches peck theirs open [5]. A big seedless table grape is another matter. It is often an inch long, its skin is tough and slippery, and there is no wild fruit like it in the robin's record.",
      ],
      table: {
        caption: "Three grapes from a robin's point of view",
        headers: ["Grape", "How robins take it", "What to do"],
        rows: [
          ["Wild fox, summer or frost grape", "Whole, with the seeds dropped later [4][10]", "Leave the vine; it feeds them without you"],
          ["Wine or small Concord-type grape", "Whole, pulled from the bunch [5]", "Serve as it is if it is under half an inch"],
          ["Seedless table grape", "Pecked at, or carried off and dropped", "Quarter it lengthwise"],
        ],
      },
    },
    {
      heading: "The verdict",
      slot: "verdict",
      paragraphs: [
        "Nobody has to infer anything here: robins eating grapes is documented in stomachs, in vineyards and at feeders. What is missing is a study of how large a grape is safe. The cutting advice below is a precaution borrowed from Tufts University's wildlife clinic, which tells people who feed waterfowl to halve grapes and keep every item bite-sized to avoid choking [6]. A robin is much smaller than a duck, hence quarters.",
      ],
    },
    {
      heading: "Seven hours beside a Pinot noir vineyard",
      paragraphs: [
        "How keen are robins on grapes? A team from Michigan State University spent seven hours of observation at Pinot noir blocks in Michigan. They recorded 73 visits by fruit-eating birds, and 64 of those were robins [7]. Growers in five states put their 2011 loss of wine grapes to all birds at 2.9 to 9.2 percent [7].",
        "It was not always so one-sided. A hundred years ago one Long Island correspondent told the Department of Agriculture that robins took his grapes, but nothing like as thoroughly as his cherries [4]. The same office judged grape damage occasional and local. Both can be true: grapes ripen in September and October, when many places still have dogwood and wild cherry, and robins turn to the vineyard where those have gone.",
      ],
    },
    {
      heading: "How can robins eat grapes from a shop?",
      paragraphs: ["A cut grape is wet and spoils fast, so think in single servings."],
      ordered: true,
      list: [
        "Rinse the bunch well and pick out any grape that is split, brown or furry.",
        "Cut table grapes in quarters from top to tail. Strips are narrower than round slices, which is what matters to a bird that swallows its fruit.",
        "Lay six to eight pieces on a low platform or on flat stones beside open lawn, where a robin will see them as it runs past.",
        "Do it in the morning and clear what is left by early afternoon, or sooner if wasps arrive.",
        "Put a water dish nearby. Georgia's wildlife agency says robins accept a new food sooner when the feeder is close to a birdbath [8].",
      ],
      after: [
        "Expect nothing for some days. Robins are not frequent feeder visitors [1], and many will walk past a tray for days before they try it. A few pieces on the grass beside it can make the link for them, because that is where a robin is looking anyway.",
      ],
    },
    {
      heading: "Seasons: when robins want grapes",
      paragraphs: [
        "The appetite follows the weather. In April and May a robin's stomach holds less than ten percent fruit; by fall and winter the share is 80 percent or more [9]. A grape offered beside a worm-rich lawn in May is likely to be ignored, and that is as it should be, since the young are fed mostly insects and worms.",
        "The best months are October to February. Robins then travel in flocks in search of fruit, so a vine that still carries shriveled bunches is an advertisement. If you grow Concords on a fence, leave the last bunches uncut. They dry on the vine, they cost nothing, and there is nothing to clean up.",
      ],
    },
    {
      heading: "If grapes bring starlings instead",
      paragraphs: [
        "European starlings eat small grapes whole just as robins do [10], and they come in larger numbers. Should a gang of them empty the dish, stop for a week, then offer smaller amounts at first light. Chopped [apple on a nail](/bird-food/apples/american-robin) draws starlings as well, so switching fruit will not fix it. Reducing the amount usually does.",
      ],
    },
  ],
  faqHeading: "Grape questions robin watchers ask",
  faq: [
    { question: "Can robins eat grapes with seeds?", answer: "Yes. Wild grapes are full of seeds and robins cope with them daily. Seeds are passed or brought back up after the pulp is digested [4]." },
    { question: "Is grape jelly all right for robins?", answer: "Minnesota's DNR notes that robins eat it [11]. It is sticky and mostly added sugar, so fresh fruit is the sounder choice. If you put jelly out for orioles, use a spoonful in a shallow cup." },
    { question: "Red, green or black?", answer: "We found no test with robins. Ripeness matters more than color: a soft, sweet grape is easier to tear than a hard, sour one." },
    { question: "Do baby robins eat grapes?", answer: "They should not be given them. Parents bring nestlings soft animal food, and a grape is too large for a chick. An injured or orphaned robin belongs with a licensed wildlife rehabilitator." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Robins eat wild and wine grapes whole; large table grapes are fine once cut in quarters.",
    preparation: "Washed, raw and ripe, quartered lengthwise unless the grape is under half an inch wide.",
    amount: "Six to eight pieces at a time, cleared the same day.",
    evidence: "Species-level",
    sourceIds: [1, 3, 5, 7],
    reviewedAt: null,
  },
  relatedFoods: ["raisins", "blueberries", "apples"],
  sources: [
    { id: 1, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, American Robin", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/warobin.aspx", accessed: READ },
    { id: 2, label: "ASPCA Animal Poison Control: People Foods to Avoid Feeding Your Pets", url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets", accessed: READ },
    { id: 3, label: "F. E. L. Beal, USDA Farmers' Bulletin 630: Some Common Birds Useful to the Farmer (1926 edition), Project Gutenberg", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 4, label: "F. E. L. Beal, USDA Bulletin 171: Food of the Robins and Bluebirds of the United States (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 5, label: "University of California IPM: Grape Pest Management Guidelines, Birds", url: "https://ipm.ucanr.edu/agriculture/grape/birds", accessed: READ },
    { id: 6, label: "Cummings School of Veterinary Medicine at Tufts University: Feeding Wildlife", url: "https://vet.tufts.edu/resource-library/feeding-wildlife", accessed: READ },
    { id: 7, label: "Lindell, Hannay and Hawes: Bird Management in Blueberries and Grapes, Agronomy 8 (2018)", url: "https://doi.org/10.3390/agronomy8120295", accessed: READ },
    { id: 8, label: "Georgia DNR: Out My Backdoor, Winter Robins", url: "https://georgiawildlife.com/out-my-backdoor-winter-robins", accessed: READ },
    { id: 9, label: "N. T. Wheelwright: Seasonal Changes in Food Preferences of American Robins in Captivity, The Auk 105 (1988)", url: "https://www.bowdoin.edu/profiles/faculty/nwheelwr/pdf/seasonal-changes-in-food.pdf", accessed: READ },
    { id: 10, label: "Penn State Extension: Controlling Birds on Fruit Crops (2005)", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 11, label: "Minnesota DNR: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
  ],
};
