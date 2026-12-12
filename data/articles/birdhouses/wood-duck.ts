import type { ArticleContent } from "../types";
import { FWS, READ, photo } from "./_shared";

export const article: ArticleContent = {
  slug: "wood-duck",
  keyword: "wood duck box dimensions",
  title: "Wood Duck Box Dimensions, Oval Hole and Duckling Ladder",
  description: "Wood duck box dimensions: 10 by 18 inch floor, 4-inch hole, 10 to 24 inches high. Plus the 3 by 4 inch oval that stops raccoons and the duckling ladder.",
  h1: "Wood duck box dimensions, with a ladder for the ducklings",
  image: photo("box-wood-duck", "Drake Wood Duck standing on a rail; wood duck box dimensions are set by the hen, who nests alone", "A drake Wood Duck."),
  intro: [
    "The federal wood duck box dimensions are a 10 × 18 inch (254 × 457 mm) floor, a height of 10 to 24 inches and a 4-inch (102 mm) round hole, 12 to 16 inches above the floor [1]. A duck weighing about a pound and a half has to squeeze through that [2]. See the [full list of nest box openings](/birdhouses) for scale.",
    "State wildlife agencies have put these boxes up for decades, and two lessons stand out. An oval hole is safer than a round one, and a box without a predator guard should not go up at all [8].",
  ],
  sections: [
    {
      heading: "A pond is not always a wood duck pond",
      paragraphs: [
        "Wood Ducks live in two separate populations, one in the East and one along the Pacific, with the Great Plains and western deserts between them [2]. They like quiet water with trees around it: swamps, beaver ponds, slow rivers and shady lake edges [3].",
        "The ducklings need more than the hen does. They cannot fly for about 50 days, so the water must offer cover, such as cattails, pond lilies, buttonbush or willow. Louisiana's biologists say that fishing ponds with clean, mown shores add little to duck numbers [4]. If that is what you have, let one bank grow wild first.",
      ],
    },
    {
      heading: "Wood duck box dimensions in the federal table",
      paragraphs: ["Our conversion to millimeters is alongside."],
      slot: "dimensions",
      after: ["The floor is the same size as the one listed for a [barn owl](/birdhouses/barn-owl) [1]. Other agencies give the hen a tall, narrow shaft in its place."],
    },
    {
      heading: "Oval or round: choosing the duck's doorway",
      paragraphs: ["Other published plans keep the 4-inch width but take half an inch or an inch off the height:"],
      table: {
        caption: "Entrance and shaft in four wood duck plans, inches",
        headers: ["Published by", "Opening, wide × high", "Floor", "Depth"],
        rows: [
          ["NestWatch", "4 × 3 [5]", "8 × 9¼", "24"],
          ["Missouri Extension", "4 × 3 [6]", "7 × 8", "24–26"],
          ["University of Florida Extension", "4 × 3 [7]", "10 wide", "24"],
          ["Connecticut DEEP", "4 × 3½ [12]", "9 × 10", "25"],
        ],
      },
      after: [
        "The missing inch is there for raccoons. Washington's manual reports that animals a year old or more cannot get through a 3 × 4 inch ellipse, while a hen just can [2]. Tennessee says that it stops most of them [9]. South Carolina keeps the circle because black-bellied whistling-ducks use its boxes as well [8].",
        "For most of the country the oval is the better cut. It fits inside the 4-inch circle on our drawing, so nothing else in the plan changes.",
      ],
    },
    {
      heading: "Plan view of the duck box",
      paragraphs: ["The front is 17 inches high here. If you would rather have the 24-inch shaft, add 7 inches to the front, back and sides, and move the hole up by no more than 3 inches to stay within the federal range."],
      slot: "plan",
    },
    {
      heading: "What to cut for a wood duck box",
      paragraphs: ["Rough-sawn cedar or cypress is the usual choice near water [4]. The 18-inch parts need glued-up boards or exterior plywood."],
      slot: "cuts",
    },
    {
      heading: "Wood duck box assembly in eight steps",
      paragraphs: ["Turn any rough face inward."],
      ordered: true,
      list: [
        "Cut the front 11½ × 17 inches and the back 11½ × 21½ inches.",
        "Cut two sides 18 inches deep, 17 inches tall in front and 21½ behind.",
        "Cut the 10 × 18 inch floor and the 15½ × 22½ inch roof.",
        "Mark a point 14 inches above the lower edge of the front, as on the plan. With the floor in place it will be 13 inches above the nest.",
        "Around that point draw the 4-inch circle, or an oval 4 inches wide and 3 inches high, and cut it with a jigsaw.",
        "Staple a strip of ¼-inch hardware cloth to the inside, from the hole almost to the floor, with its sharp edges folded under [2].",
        "Join the floor, back, sides and front with screws. Hinge one side and fit a latch.",
        "Screw down the roof and add 4 inches of wood shavings, not sawdust [2][4].",
      ],
      after: [
        "Do not skip the ladder. The morning after they hatch, the ducklings climb to the hole with their claws and jump [3]. On smooth wood they may never get there.",
        "Four inches of shavings is a measured amount. With less, the hen cannot cover her eggs; with more, she sits within reach of a raccoon's arm [2].",
      ],
    },
    {
      heading: "Posts, guards and distance for a duck box",
      paragraphs: [
        "The federal table gives 10 to 20 feet [1]. On a guarded post the box can be much lower: Tennessee sets the hole at 6 feet [9], and South Carolina puts the bottom of the box at least 4 feet above high water [8].",
        "Avoid trees if you can. Washington still allows them, with sheet metal around the trunk [2], but Louisiana and Tennessee say no, since rat snakes and raccoons climb [4][9]. Use a metal post with a cone three feet across just below the box, at least nine feet from any trunk [9]. South Carolina calls that guard the most important part of the job [8].",
        "On land, choose a place in the woods 30 to 100 feet from the shore with the hole toward the water [9]. No road, curb or wire fence should lie between the two, because the brood has to walk. Tip the box slightly forward so that rain runs off and the climb is easier [5][8].",
      ],
    },
    {
      heading: "Why two duck boxes side by side can fail",
      paragraphs: [
        "Wood Duck hens follow one another and lay in each other's nests. A normal clutch is about 12 eggs. Fifteen or more suggests a shared nest, and some hold over 30 [4]. The overloaded hen may give up, and in bad cases only about one egg in ten hatches [9].",
        "Crowding is the cause, and open water makes it worse. Never mount boxes back to back. Tennessee asks for 300 feet between them, with none visible from the next [9]; NestWatch prefers 600 feet [5].",
      ],
    },
    {
      heading: "The wood duck calendar",
      paragraphs: [
        "Put fresh shavings in by December or January in the South [4]. Laying begins there in February or March, and from mid-March to mid-April farther north [10]. Incubation takes about 30 days, and the brood is gone within a day of hatching [10].",
        "Then open the box again. Southern hens often raise a second brood [10], and clean shavings in April or May can encourage it [4]. If you want to look during incubation, go in the early evening, when the hen tends to be away feeding [5].",
      ],
    },
  ],
  faqHeading: "Duck box questions",
  faq: [
    { question: "What else might move into the box?", answer: "Hooded Mergansers, [screech-owls](/birdhouses/eastern-screech-owl), flickers and Great Crested Flycatchers are all on Louisiana's list, along with squirrels, bees and wasps [4]." },
    { question: "How far from water can it be?", answer: "Ohio accepts woodland up to half a mile away [11]. The shorter the walk, the better for the ducklings." },
    { question: "Did boxes really save the Wood Duck?", answer: "They helped. Early in the 20th century the species seemed close to extinction, and Audubon credits legal protection together with nest boxes for its recovery [3]." },
  ],
  sources: [
    FWS(1),
    { id: 2, label: "Washington Department of Fish and Wildlife: Guidelines for Managing Wood Duck Nest Boxes (Fielder, 2000)", url: "https://wdfw.wa.gov/sites/default/files/publications/00406/wdfw00406.pdf", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Wood Duck", url: "https://www.audubon.org/field-guide/bird/wood-duck", accessed: READ },
    { id: 4, label: "Louisiana Department of Wildlife and Fisheries: Wood Duck Nest Boxes", url: "https://wlf.louisiana.gov/assets/Resources/Publications/Landowner_Assistance/Wood_Duck_Nest_Boxes_low-res.pdf", accessed: READ },
    { id: 5, label: "Cornell Lab of Ornithology, NestWatch: Wood Duck", url: "https://nestwatch.org/learn/all-about-birdhouses/birds/wood-duck/", accessed: READ },
    { id: 6, label: "University of Missouri Extension: Nest Boxes for Wildlife, G9413", url: "https://extension.missouri.edu/publications/g9413", accessed: READ },
    { id: 7, label: "University of Florida IFAS Extension: Helping Cavity-Nesters in Florida (UW058)", url: "https://ask.ifas.ufl.edu/uw058", accessed: READ },
    { id: 8, label: "South Carolina Department of Natural Resources: Wood Duck Box Construction", url: "https://www.dnr.sc.gov/wildlife/waterfowl/woodduck/construction.html", accessed: READ },
    { id: 9, label: "Tennessee Wildlife Resources Agency: Wood Duck Nest Box", url: "https://www.tn.gov/twra/wildlife/woodworking-for-wildlife/wood-duck-nest-box.html", accessed: READ },
    { id: 10, label: "Animal Diversity Web, University of Michigan: Aix sponsa", url: "https://animaldiversity.org/accounts/Aix_sponsa/", accessed: READ },
    { id: 11, label: "Ohio Division of Wildlife: Nest Box Plans, Publication 419", url: "https://dam.assets.ohio.gov/image/upload/ohiodnr.gov/documents/wildlife/backyard-wildlife/Nest%20Box%20Plans%20pub419.pdf", accessed: READ },
    { id: 12, label: "Connecticut DEEP: Nest Boxes and Structures for Wildlife", url: "https://portal.ct.gov/deep/wildlife/fact-sheets/nest-boxes-and-structures-for-wildlife", accessed: READ },
  ],
};
