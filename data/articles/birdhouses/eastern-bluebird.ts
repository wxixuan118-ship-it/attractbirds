import type { ArticleContent } from "../types";
import { FWS, READ, photo } from "./_shared";

export const article: ArticleContent = {
  slug: "eastern-bluebird",
  keyword: "bluebird house dimensions",
  title: "Bluebird House Dimensions: Hole Size, Floor and Plan",
  description: "Bluebird house dimensions for Eastern Bluebirds: a 1½-inch hole, a 5 by 5 inch floor, a scale plan, and how to site, pair and check the box all season.",
  h1: "Eastern bluebird house dimensions and building plan",
  image: photo("box-eastern-bluebird", "Eastern Bluebird carrying an insect to a wooden box, the tenant these bluebird house dimensions are for", "An Eastern Bluebird brings food to a wooden nest box."),
  intro: [
    "The bluebird house dimensions that matter most are a round hole 1½ inches (38 mm) across and a floor of 5 by 5 inches (127 by 127 mm) inside the walls [1]. Set the box 4 to 6 feet up, over short grass [1][2]. Our [birdhouse hole size chart](/birdhouses) shows how that compares with boxes for 24 other birds.",
    "This page is about the Eastern Bluebird, which lives east of the Rocky Mountains [4] and now relies heavily on us: a high percentage of the population nests in birdhouses put up for it [3]. Its western relative needs the slightly roomier entrance described under [mountain bluebird boxes](/birdhouses/mountain-bluebird).",
  ],
  sections: [
    {
      heading: "Bluebird house dimensions in inches and millimeters",
      paragraphs: [
        "The Fish and Wildlife Service allows a good deal of room in the height, from 8 to 12 inches, with the entrance 6 to 10 inches over the floor [1]. The hole has no such range. An inch and a half admits a bluebird and is small enough to deter starlings [1].",
      ],
      slot: "dimensions",
      after: [
        "It does not shut out a House Sparrow. Missouri's extension specialists put the limit for sparrows at 1¼ inches, which is too tight for a bluebird [6]. With this bird you have to manage sparrows by choosing the site and looking inside, because the drill cannot do it for you.",
      ],
    },
    {
      heading: "What other state bluebird plans say",
      paragraphs: [
        "The four plans in this table agree on the width of the entrance and part ways on the floor, so a box that is half an inch off is no reason to start again.",
      ],
      table: {
        caption: "Eastern Bluebird boxes in four public sources, inches",
        headers: ["Who publishes it", "Floor", "Depth", "Hole above floor", "Mounting height"],
        rows: [
          ["U.S. Fish and Wildlife Service", "5 × 5 [1]", "8–12 [1]", "6–10 [1]", "4–6 ft [1]"],
          ["NC State Extension", "5½ × 5½ [5]", "9 [5]", "8 [5]", "4–6 ft [5]"],
          ["University of Missouri Extension", "4 × 4 [6]", "11–12 [6]", "6–7 [6]", "3–6 ft [6]"],
          ["Connecticut DEEP", "4 × 4 [7]", "8 [7]", "6 [7]", "5–6 ft [7]"],
        ],
      },
      after: [
        "Missouri also accepts a narrow slit across the top of the front in place of a circle. Bluebirds use it, and House Sparrows find it less attractive [6].",
      ],
    },
    {
      heading: "The bluebird box drawn to scale",
      paragraphs: [
        "We took the middle of each federal range. That gives a front wall 10 inches tall, a back wall 11½ inches tall and a roof that drops an inch and a half toward the entrance.",
      ],
      slot: "plan",
    },
    {
      heading: "Building the bluebird house, step by step",
      paragraphs: ["The sizes match the cut list, and all of them are in inches of ¾-inch board."],
      ordered: true,
      list: [
        "Saw the front to 6½ by 10 inches and the back to 6½ by 11½ inches. Leave the back longer if you want a strip to bolt to the pole.",
        "Cut two sides 5 inches wide that slope from 11½ inches at the rear to 10 inches at the front.",
        "Mark the entrance on the center line of the front, 8 inches from the bottom edge, and cut it with a 1½-inch hole saw.",
        "Score a ladder of shallow grooves on the inner face, from the hole downward, for the nestlings.",
        "Cut the 5 by 5 inch floor, trim its corners, and fix it a quarter inch above the lower edges of the walls.",
        "Join the back, floor, front and one side. Hang the second side from two nails near its top so that it swings out for inspections.",
        "Screw on the 10½ by 9½ inch roof with the long overhang over the entrance, then close the swinging side with one screw.",
      ],
      slot: "cuts",
      after: ["Wood choice, air gaps and predator guards are the same for all small boxes, and we cover them with the [general building advice](/birdhouses)."],
    },
    {
      heading: "Where a bluebird house belongs in the yard",
      paragraphs: [
        "Bluebirds hunt by sitting on a low perch and fluttering down on insects they see in the grass [3]. So a mown lawn, pasture, orchard or cemetery edge suits them, and a shady garden full of shrubs does not. Tennessee's wildlife agency wants open ground without underbrush, a few perches such as scattered trees or wires, and a tree or shrub within 100 feet for the young to fly to [2].",
        "The agency prefers a smooth metal conduit pole to a tree or a fence post, with the hole about 5 feet up, facing east if you can manage it [2]. Nebraska extension staff report studies in which boxes facing northeast did best, perhaps because the early sun warms them [8]. Keep away from feedlots and barnyards, which are House Sparrow territory [2].",
        "A pair defends its surroundings. Leave at least 100 yards between two bluebird boxes [1][2]. Where Tree Swallows are common, put up a second box within 25 feet of the first, and each species may settle in one of them [2]. The [tree swallow house](/birdhouses/tree-swallow) page looks at that arrangement from the other side.",
      ],
    },
    {
      heading: "A bluebird season, from the first straw to the last brood",
      paragraphs: [
        "In Missouri nesting starts in March or early April on average [6], and Nebraska advises having boxes ready by March [8]. In much of the South the birds are resident [3], so a box put up in winter can be found well before spring.",
      ],
      list: [
        "Nest: the female does most of the work and needs about ten days. She brings grass and stems and lines the cup with finer grass, hair or feathers [3][4].",
        "Eggs: usually four or five, pale blue and unmarked, occasionally white. They hatch after 13 to 16 days [3].",
        "Nestlings: both parents feed them, and they leave at around 18 or 19 days old [3].",
        "Next round: two broods a year are normal, and sometimes three. Young from the first brood may help to feed the second [3].",
      ],
      after: [
        "Look in once a week on a warm, dry day, and stop opening the box 12 days after hatching, because older nestlings may jump out too soon [2]. When they have flown, take out the old nest. The adults build a fresh one for the following brood [2].",
      ],
    },
    {
      heading: "Bluebird rivals, predators and common mistakes",
      paragraphs: [
        "Starlings and House Sparrows compete for the same cavities, and both have killed bluebirds [1]. Remove sparrow nests as soon as you recognize them [2]. Chipmunks and flying squirrels take eggs and nestlings, while rat snakes, raccoons and cats are a danger to adults as well [4]. A baffle on the pole deals with most climbers [2].",
        "Native guests are another matter. Chickadees, titmice, nuthatches and House Wrens all fit through a bluebird entrance [2], and the law protects them [1].",
        "Three mistakes follow from all this: a box in brush or tall grass, a box beside a barn, and two boxes a few yards apart in the hope of two bluebird families. A fourth is impatience. Tennessee suggests giving a box two years before moving it [2]. Our guide to [attracting bluebirds](/how-to-attract/bluebirds) covers food, water and perches.",
      ],
    },
  ],
  faqHeading: "Bluebird house questions",
  faq: [
    { question: "Is a 1⅜-inch hole too small for an Eastern Bluebird?", answer: "Sources disagree. A Department of Agriculture leaflet from the same year as our federal table does list 1⅜ inches [9], while the booklet and all three state plans here ask for 1½ [1][5][6][7]. We would follow the majority." },
    { question: "Can two bluebird families share one yard?", answer: "Only in a very large one. With 100 yards needed between boxes [1], an ordinary lot has room for one pair, plus a swallow box nearby." },
    { question: "Do bluebirds reuse the same house?", answer: "Yes, often within the same summer, provided you empty it. They build anew instead of returning to the old nest [2]." },
    { question: "Should I take the box down in winter?", answer: "There is no need. Clean it after the last brood and leave it standing, since wooden boxes also shelter birds in the cold months [1]." },
  ],
  sources: [
    FWS(1),
    { id: 2, label: "Tennessee Wildlife Resources Agency: Eastern Bluebird Nest Box", url: "https://www.tn.gov/twra/wildlife/woodworking-for-wildlife/eastern-bluebird-nest-box.html", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Eastern Bluebird", url: "https://www.audubon.org/field-guide/bird/eastern-bluebird", accessed: READ },
    { id: 4, label: "Animal Diversity Web, University of Michigan: Sialia sialis", url: "https://animaldiversity.org/accounts/Sialia_sialis/", accessed: READ },
    { id: 5, label: "NC State Extension: Building Songbird Boxes (revised 2024)", url: "https://content.ces.ncsu.edu/building-songbird-boxes", accessed: READ },
    { id: 6, label: "University of Missouri Extension: Nest Boxes for Wildlife, G9413 (reviewed 2025)", url: "https://extension.missouri.edu/publications/g9413", accessed: READ },
    { id: 7, label: "Connecticut Department of Energy and Environmental Protection: Nest Boxes and Structures for Wildlife (2026)", url: "https://portal.ct.gov/deep/wildlife/fact-sheets/nest-boxes-and-structures-for-wildlife", accessed: READ },
    { id: 8, label: "University of Nebraska-Lincoln Extension: Birdhouses and Shelves, G2002 (2010)", url: "https://extensionpubs.unl.edu/publication/g2002/na/html/view", accessed: READ },
    { id: 9, label: "USDA Natural Resources Conservation Service: Artificial Nesting Structures, Leaflet 20 (January 2001)", url: "https://efotg.sc.egov.usda.gov/references/public/SC/Nesting_Structures.pdf", accessed: READ },
  ],
};
