import type { ArticleContent } from "../types";
import { FWS, READ, photo } from "./_shared";

export const article: ArticleContent = {
  slug: "tufted-titmouse",
  keyword: "titmouse house dimensions",
  title: "Titmouse House Dimensions: Hole, Depth and Box Plan",
  description: "Titmouse house dimensions for the Tufted Titmouse: 1¼-inch hole, 4 by 4 inch floor, 10 to 12 inches tall. Scale plan, cut list and nesting calendar.",
  h1: "Titmouse house dimensions for the Tufted Titmouse",
  image: photo("box-tufted-titmouse", "Tufted Titmouse with its crest raised, the woodland bird these titmouse house dimensions suit", "A Tufted Titmouse with its crest raised."),
  intro: [
    "Titmouse house dimensions describe a tall, narrow box: 10 to 12 inches high on a floor of only 4 by 4 inches (102 by 102 mm), with a 1¼-inch (32 mm) entrance 6 to 10 inches above the floor [1]. Our [guide to birdhouse sizes](/birdhouses) has the figures for its usual neighbors.",
    "The Tufted Titmouse is a year-round resident of eastern woods, from southern Minnesota and Vermont down to the Gulf Coast [2], and its range is still moving north [3]. It cannot dig a nest hole for itself and depends on old woodpecker holes, natural hollows and boxes [4].",
  ],
  sections: [
    {
      heading: "Titmouse house dimensions: depth is the difference",
      paragraphs: [
        "At 10 to 12 inches this is the tallest of the federal 4-inch boxes. Chickadees and nuthatches get 8 to 10 [1]. The extra wood puts distance between the door and the nest, which makes it harder for anything that reaches in to find eggs or young.",
      ],
      slot: "dimensions",
      after: ["Nobody else asks for quite as much, as the next table shows. If you already own an 8-inch or 9-inch box with the right hole, use it."],
      table: {
        caption: "How tall should a Tufted Titmouse box be?",
        headers: ["Agency", "Box height, inches", "Entrance, inches", "Feet above ground"],
        rows: [
          ["U.S. Fish and Wildlife Service", "10–12 [1]", "1¼ [1]", "5–15 [1]"],
          ["Texas Parks and Wildlife", "8–10 [5]", "1¼ [5]", "6–15 [5]"],
          ["Connecticut DEEP", "8–10 [6]", "1¼ [6]", "6–15 [6]"],
          ["USDA conservation leaflet", "9 [7]", "1¼ [7]", "not given"],
          ["NC State Extension", "8 [8]", "1¼ [8]", "5–10 [8]"],
        ],
      },
    },
    {
      heading: "A titmouse is bigger than a chickadee",
      paragraphs: [
        "The two travel together and eat the same food, yet a titmouse is more than an inch longer [9]. That is why its entrance is an eighth of an inch wider. Drill 1⅛ inches by mistake and you have built a [chickadee house](/birdhouses/black-capped-chickadee).",
        "At exactly 1¼ inches the hole still excludes House Sparrows, by the University of Missouri's rule [10]. One slip of the rasp takes you past that limit, so use a new bit and leave the rim alone.",
      ],
    },
    {
      heading: "Drawing: the tall titmouse box",
      paragraphs: ["We settled on a front 11 inches high. The entrance sits at 8 inches, which leaves 3 inches of wall over its center to hold the roof clear of the opening."],
      slot: "plan",
    },
    {
      heading: "Building order for the titmouse house",
      paragraphs: ["These steps follow the titmouse house dimensions in the drawing, not the shallower state versions."],
      ordered: true,
      list: [
        "Measure the front at 5½ × 11 inches. Measure the back at 5½ × 12 inches.",
        "Drill the entrance, 1¼ inches wide, with its center 8 inches from the foot of the front.",
        "Groove the inner face of the front all the way down. In a deep box the young have a longer climb.",
        "Cut both sides 4 inches wide, running from 11 inches high at the front edge to 12 at the rear.",
        "Trim the corners from the 4 × 4 inch floor, then screw it between the walls just above their lower ends.",
        "Close three sides for good. Let the fourth turn on two nails, and secure it with a hook.",
        "Set the 9½ × 8½ inch roof in place and seal the joint with the back board.",
      ],
      slot: "cuts",
    },
    {
      heading: "Big trees first, then the box",
      paragraphs: [
        "No box will make up for missing trees. Titmice live in deciduous woods with tall growth, and in orchards, parks and suburbs where the trees are large enough [3]. NestWatch adds that mature shade trees are what makes a neighborhood suitable [11].",
        "Tennessee's wildlife agency places the box near woods, shrubs and thickets, farther into cover than a bluebird box would go. It prefers a conduit pole with a baffle to a trunk, the entrance about 5 feet up and facing east, and 100 yards between boxes [12]. Wild nests in that state average 12 feet [2], and across the range some are as high as 90 [3], so the bird will not object if you go higher.",
        "NestWatch suggests 580 feet between titmouse boxes [11]. That is more than most lots measure, so plan on one pair.",
      ],
    },
    {
      heading: "Fur, moss and snakeskin",
      paragraphs: [
        "The nest begins with moss, leaves, grass and bark strips and is finished with hair [3]. Titmice are bold about finding it. They pluck it from live woodchucks and dogs, and now and then from people [3]. Pieces of shed snakeskin turn up too [2].",
        "If you want to help, follow a tip from Alabama's extension service and hang a berry basket filled with dog hair or moss from a branch [13].",
      ],
    },
    {
      heading: "Titmouse nesting calendar",
      paragraphs: ["The season opens earlier than for most box birds. Males may start to sing for territory in mid-January in Tennessee [2]. In Texas, eggs have been found from late February to June [14]."],
      list: [
        "January to February: hang the box. Winter flocks break up and pairs choose their ground [3].",
        "Spring: five or six eggs, with a range of three to nine. The female sits for 12 to 14 days and her mate brings food [3].",
        "In the nest: 15 to 16 days by one account [3], 17 to 18 by another [2].",
        "Helpers: now and then a young bird from the year before stays to feed the new brood [3].",
        "Summer: Missouri reports one brood a year [4]. A family may stay together for weeks, sometimes into winter [2].",
      ],
      after: [
        "A pair may return to the same cavity in later years [2]. Empty the box once the young have gone, check the screws, and leave it on its pole.",
      ],
    },
    {
      heading: "Who may take the titmouse box",
      paragraphs: [
        "A 1¼-inch entrance also suits Carolina Chickadees, nuthatches, House Wrens and Prothonotary Warblers, and Tennessee uses a single plan for all of them [12]. Wrens are the ones to watch, since they sometimes puncture the eggs of other birds [1]. The [House Wren plan](/birdhouses/house-wren) gives the distances. For the songs and feeder habits of your tenant, see the [Tufted Titmouse profile](/birds/tufted-titmouse).",
      ],
    },
  ],
  faqHeading: "Titmouse box questions",
  faq: [
    { question: "Do titmice really use birdhouses?", answer: "Yes, though not eagerly everywhere. The Texas Breeding Bird Atlas calls boxes a less common choice than natural cavities [14]. Yards with large trees but few old ones offer the best chance." },
    { question: "Should I put wood shavings in a titmouse box?", answer: "It is not required. Unlike chickadees, titmice do not excavate [3][4], and they bring in plenty of moss and leaves themselves." },
    { question: "Does the same plan work for other titmice?", answer: "The federal booklet has one row for titmice in general [1], and the USDA leaflet lists the Plain and Bridled Titmice of the West among box users as well [7]. Keep the hole at 1¼ inches." },
  ],
  sources: [
    FWS(1),
    { id: 2, label: "Tennessee Wildlife Resources Agency: Tufted Titmouse", url: "https://www.tn.gov/twra/wildlife/birds/forest-birds/tufted-titmouse.html", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Tufted Titmouse", url: "https://www.audubon.org/field-guide/bird/tufted-titmouse", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation: Tufted Titmouse", url: "https://mdc.mo.gov/discover-nature/field-guide/tufted-titmouse", accessed: READ },
    { id: 5, label: "Texas Parks and Wildlife Department: Nestboxes and Birdhouses for Common Birds", url: "https://tpwd.texas.gov/huntwild/wild/birding/birdhouses/", accessed: READ },
    { id: 6, label: "Connecticut Department of Energy and Environmental Protection: Nest Boxes and Structures for Wildlife (2026)", url: "https://portal.ct.gov/deep/wildlife/fact-sheets/nest-boxes-and-structures-for-wildlife", accessed: READ },
    { id: 7, label: "USDA Natural Resources Conservation Service: Artificial Nesting Structures, Leaflet 20 (January 2001)", url: "https://efotg.sc.egov.usda.gov/references/public/SC/Nesting_Structures.pdf", accessed: READ },
    { id: 8, label: "NC State Extension: Building Songbird Boxes (revised 2024)", url: "https://content.ces.ncsu.edu/building-songbird-boxes", accessed: READ },
    { id: 9, label: "Mass Audubon: Tufted Titmice", url: "https://www.massaudubon.org/nature-wildlife/birds/tufted-titmice", accessed: READ },
    { id: 10, label: "University of Missouri Extension: Nest Boxes for Wildlife, G9413 (reviewed 2025)", url: "https://extension.missouri.edu/publications/g9413", accessed: READ },
    { id: 11, label: "Cornell Lab of Ornithology, NestWatch: Tufted Titmouse", url: "https://nestwatch.org/learn/all-about-birdhouses/birds/tufted-titmouse/", accessed: READ },
    { id: 12, label: "Tennessee Wildlife Resources Agency: Tufted Titmouse Nest Box", url: "https://www.tn.gov/twra/wildlife/woodworking-for-wildlife/tufted-titmouse-nest-box.html", accessed: READ },
    { id: 13, label: "Alabama Cooperative Extension System: Bird Houses for Songbirds, ANR-0550 (reviewed 2023)", url: "https://www.aces.edu/blog/topics/wildlife/bird-houses-for-songbirds/", accessed: READ },
    { id: 14, label: "Texas Breeding Bird Atlas, Texas A&M: Tufted Titmouse", url: "https://txtbba.tamu.edu/species-accounts/tufted-titmouse/", accessed: READ },
  ],
};
