import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "american-robin",
  food: "raisins",
  foodSlug: "raisins",
  bird: { slug: "american-robin", plural: "robins" },
  keyword: "can robins eat raisins",
  title: "Can Robins Eat Raisins? Yes, Soaked, in Snow and Cold",
  description: "Can robins eat raisins? Yes, once soaked in water. Why they suit a robin stranded by snow, how many to put out, how to prepare them, and one danger for dogs.",
  h1: "Can Robins Eat Raisins?",
  image: photo("ask-raisins-american-robin", "American Robin standing on a green lawn, the bird behind the question can robins eat raisins", "An American Robin on a lawn, where it finds most of its food."),
  intro: [
    "Can robins eat raisins? Yes, as long as you soak them first. The American Bird Conservancy names raisins soaked in water as a food for robins and other thrushes, and Georgia's wildlife agency includes raisins in its list of foods that bring robins to a feeder [1][2]. They are a stopgap for hard weather, not a daily ration. The [raisins for birds](/bird-food/raisins) page compares brands, currants and other takers.",
    "Think of the morning after a late snowstorm, with a dozen puffed-up robins on the driveway and no grocery store open. The box of raisins in the cupboard is the one robin food nearly every household already owns.",
  ],
  sections: [
    {
      heading: "Why snow makes raisins useful to robins",
      paragraphs: [
        "Sparrows and finches can sit out a snowy week on seed. Robins cannot. The federal biologist F. E. L. Beal noted that robins are never content for long without fruit or berries, and that if none are at hand they move on to look for them. To winter in the north they need a swamp with cedar, greenbrier or holly to give them both shelter and meals [3].",
        "Most years that system works, and the birds are in the woods out of sight. Trouble comes in two forms: a hard winter that uses up the berries, or a March storm that buries the lawns just after the flocks have come back. A full seed feeder is no help then. A cup of wet raisins is, because it stands in for the shriveled fruit that robins are used to finding.",
      ],
    },
    {
      heading: "Verdict on raisins",
      slot: "verdict",
      paragraphs: [
        "Four organizations recommend raisins with robins in mind: the two above, the National Wildlife Federation [4] and the Ottawa Field-Naturalists' Club, whose advice is soaked dried fruit for birds \"like robins\" that skip ordinary feeders [5]. These are recommendations from people who feed birds, not feeding trials. Nobody seems to have measured how well a robin lives on raisins, so we keep the portions small.",
      ],
    },
    {
      heading: "Dry or soaked: can robins eat raisins straight from the box?",
      paragraphs: [
        "A robin will pick up a dry one. The case for water is that a raisin is a grape with most of its moisture gone, offered at a time when puddles and birdbaths are frozen. Georgia's column stresses how badly robins want water at every season, for drinking as well as bathing, and says they are lured more often by water than by food [2].",
        "Softening also brings the raisin nearer to what robins choose. Offered new and year-old frozen berries together, captive robins went for the fresh, juicier ones by 2.6 to 1 with spicebush and 5.4 to 1 with arrowwood. They ate the old fruit at about the normal rate when nothing better was on the table [6]. Put plainly, robins take second-rate fruit when they must and prefer it plump.",
      ],
      table: {
        caption: "Which dried fruit to use",
        headers: ["From the cupboard", "Use it for robins?", "Reason"],
        rows: [
          ["Plain seedless raisins", "Yes, soaked", "Nothing added but the drying"],
          ["Zante currants", "Yes, soaked", "Already berry-sized"],
          ["Golden raisins", "Better not", "Often treated with sulfites to keep the color; the plain kind is simpler"],
          ["Yogurt or chocolate raisins", "Never", "Chocolate is toxic to birds and dairy is off the menu [1]"],
          ["Raisins from cereal or trail mix", "No", "Often sugared, and mixed with salted nuts"],
        ],
      },
    },
    {
      heading: "How to prepare raisins for robins",
      paragraphs: ["Ten minutes of hands-off time is enough."],
      ordered: true,
      list: [
        "Cover a small handful with hot tap water and leave it until the raisins have swollen and feel soft all the way through.",
        "Drain them and cut jumbo raisins in half. An ordinary soaked raisin is about the size of a small wild grape and can stay whole.",
        "Clear a patch of snow down to the grass, the size of a doormat or larger, away from shrubs where a cat could wait.",
        "Scatter the raisins thinly so that several birds can feed without a fight, and set a pan of water beside them.",
        "Repeat in the afternoon if they are gone. Pick up leftovers before dark, since wet fruit freezes hard or goes moldy, and feeds mice at night.",
      ],
      after: [
        "In the yard of a dog owner, use a raised tray. The ASPCA warns that raisins and grapes can damage a dog's kidneys [7]. A tray at table height is safe from a terrier and still visible to a robin.",
      ],
    },
    {
      heading: "How many raisins is a portion?",
      paragraphs: [
        "There is no official figure. One yardstick comes from an aviary at Cornell, where robins at their December peak ate about 18 arrowwood berries an hour when that was the only food on offer [6]. A raisin holds a good deal more sugar than one of those thin-fleshed berries. Ten or so per bird, twice a day, for the few days the ground is closed, gives a useful boost without turning the flock into regulars.",
        "When the grass shows again, stop. Worms and grubs have the protein raisins lack. If you would like to keep offering something, [apple halves](/bird-food/apples/american-robin) are cheaper and carry their own water.",
      ],
    },
    {
      heading: "A better plan than raisins for next winter",
      paragraphs: [
        "Flocks go where fruit hangs. Georgia's wildlife agency suggests native dogwood, hawthorn, American holly, possumhaw, wax myrtle and a crabapple with small hard fruit that lasts through the cold [2]. One holly hedge feeds more robins in a blizzard than you can by hand, and it works while you are at the office. See our [list of berry plants](/plants/berry-producing-plants) for choices by region.",
      ],
    },
  ],
  faqHeading: "Raisins and robins: what people also ask",
  faq: [
    { question: "Can robins eat raisins in spring and summer?", answer: "They can, but there is little point. By May fruit is under a tenth of what robins eat [6], and parents are busy collecting worms and insects for the nest." },
    { question: "Will other birds take the raisins?", answer: "Probably. Bluebirds eat them as well, though [raisins for bluebirds](/bird-food/raisins/eastern-bluebird) need to be cut smaller. Starlings will also come, which is a reason to put out little at a time." },
    { question: "A robin is sitting still in the snow. Should I feed it raisins?", answer: "Scatter some nearby and step back. If it cannot fly or lets you walk up to it, food is not what it needs. Call a licensed wildlife rehabilitator." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Robins can eat plain raisins that have been soaked soft, and they are most useful when snow covers the ground.",
    preparation: "Plain seedless raisins soaked in hot water until plump, drained and cooled; jumbo ones halved.",
    amount: "About ten per robin, once or twice a day, only while natural food is out of reach.",
    evidence: "Species-level",
    sourceIds: [1, 2, 4, 5],
    reviewedAt: null,
  },
  relatedFoods: ["grapes", "apples", "blueberries"],
  sources: [
    { id: 1, label: "American Bird Conservancy: This Winter, Make Your Backyard a Safe Haven for Birds", url: "https://abcbirds.org/news/winter-backyard-birds/", accessed: READ },
    { id: 2, label: "Georgia DNR: Out My Backdoor, Robins Aren't Harbingers of Spring", url: "https://georgiawildlife.com/out-my-backdoor-robins-arent-harbingers-spring", accessed: READ },
    { id: 3, label: "F. E. L. Beal, USDA Bulletin 171: Food of the Robins and Bluebirds of the United States (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 4, label: "National Wildlife Federation blog: Bird of the Week, American Robin", url: "https://blog.nwf.org/?p=17007", accessed: READ },
    { id: 5, label: "Ottawa Field-Naturalists' Club: advice on feeding birds", url: "https://ofnc.ca/?p=5624", accessed: READ },
    { id: 6, label: "N. T. Wheelwright: Seasonal Changes in Food Preferences of American Robins in Captivity, The Auk 105 (1988)", url: "https://www.bowdoin.edu/profiles/faculty/nwheelwr/pdf/seasonal-changes-in-food.pdf", accessed: READ },
    { id: 7, label: "ASPCA Animal Poison Control: People Foods to Avoid Feeding Your Pets", url: "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets", accessed: READ },
  ],
};
