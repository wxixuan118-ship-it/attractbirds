import type { ArticleContent } from "./types";
import { READ, photo } from "./photo";

/** /birdhouses: the size table and every piece of box advice that is the same for all birds, written here once. */
export const birdhouseHub: ArticleContent = {
  slug: "birdhouses",
  keyword: "birdhouse hole size chart",
  title: "Birdhouse Hole Size Chart: Box Dimensions by Bird",
  description: "Birdhouse hole size chart for 25 birds, with floor, height and mounting figures from the U.S. Fish and Wildlife Service, and how to build a safe nest box.",
  h1: "Birdhouse hole size chart and box dimensions by bird",
  image: photo("box-tree-swallow", "Tree Swallow filling a round nest box entrance, the fit that a birdhouse hole size chart is meant to give", "A Tree Swallow fills the round entrance of its nest box."),
  intro: [
    "This birdhouse hole size chart covers 25 North American birds that nest in boxes, from chickadees, which need an opening of 1⅛ inches, to Barn Owls, which need 6. The figures are those of the U.S. Fish and Wildlife Service, printed in its booklet For the Birds [1].",
    "The hole matters most because it decides who can get in. The floor, the depth below the hole and the height of the mount decide whether the bird you had in mind stays. Twenty of the birds have a page with a scale drawing and a cut list; follow the links in the chart.",
  ],
  sections: [
    {
      heading: "The birdhouse hole size chart for 25 birds",
      paragraphs: ["All measurements are inside measurements in inches, except the mounting height, which is in feet above the ground. The rows run from the smallest entrance to the largest."],
      slot: "chart",
      after: ["Treat the ranges as room to work with. Extension wildlife specialists in Florida, who publish their own table, say dimensions should be close to the stated ones but need not be exact [2]. Robins, phoebes and Barn Swallows are missing on purpose: they want an open shelf, and the federal table lists no entrance for them [1]."],
    },
    {
      heading: "What each birdhouse hole size lets in",
      paragraphs: ["Drawn to one scale, the openings show how little separates a wren box from a bluebird box, and how large the step to an owl is."],
      slot: "holes",
      list: [
        "1⅛ inches: chickadees. The federal table gives the Prothonotary Warbler the same size, while Florida's table gives that warbler 1¼ inches [1][2].",
        "1¼ inches: House Wren, Bewick's Wren, Tufted Titmouse, Red-breasted Nuthatch and Downy Woodpecker [1].",
        "1½ inches: the three bluebirds, Tree and Violet-green Swallows, Carolina Wren and Ash-throated Flycatcher [1].",
        "2½ and 3 inches: flickers at 2½, screech-owls and kestrels at 3 [1].",
      ],
      after: ["House Sparrows and European Starlings, both brought from Europe, will harass or kill native birds over a cavity [1]. A smaller hole is the simplest defense, so choose the smallest one that your bird can use and do not enlarge it to be generous."],
    },
    {
      heading: "Where birdhouse dimensions differ between sources",
      paragraphs: ["No single set of numbers is official. Three public tables that we read side by side agree on most holes and disagree on floors and depths:"],
      table: {
        caption: "The same box in three published tables, inside measurements in inches",
        headers: ["Box", "U.S. Fish and Wildlife Service", "NC State Extension", "Texas Parks and Wildlife"],
        rows: [
          ["Eastern Bluebird floor", "5 × 5 [1]", "5½ × 5½ [3]", "5¾ × 5½ [4]"],
          ["Eastern Bluebird hole", "1½ [1]", "1½ [3]", "1½ [4]"],
          ["House Wren height", "6–8 [1]", "6–8 [3]", "8–10 [4]"],
          ["Titmouse height", "10–12 [1]", "8 [3]", "8–10 [4]"],
          ["Carolina Wren hole", "1½ [1]", "1½ [3]", "1½ [4]"],
        ],
      },
      after: ["Our drawings follow the federal column throughout, so that one page can be compared with the next. Where a state source asks for something else for a particular bird, its page says so."],
    },
    {
      heading: "How to build a birdhouse that is safe for any bird",
      paragraphs: ["These points hold for every box in the chart, whatever its size."],
      ordered: true,
      list: [
        "Use boards about ¾ inch thick. Cedar and bald cypress last longest; pine will do. Keep stains and preservatives off the inside, because the fumes can harm birds [1].",
        "Leave the inside of the front board rough, or score grooves in it, so that nestlings can climb to the hole [1][3].",
        "Cut off the corners of the floor or drill at least four ¼-inch holes in it for drainage [3], and set the floor about ¼ inch above the lower edge of the walls [1][2].",
        "Leave a gap under the roof or drill ¼-inch holes near the top of the sides, so that hot air can escape [1].",
        "Slope the roof and let it overhang the front. The federal booklet suggests 3 inches, which also makes it harder for small mammals to reach in [1].",
        "Do not add a perch. No cavity nester needs one, and it gives sparrows, starlings and predators a place to stand [1][3].",
        "Make one side or the roof open, so that the box can be checked and emptied [1].",
      ],
    },
    {
      heading: "Where to put a birdhouse, and how many",
      paragraphs: [
        "A box on a metal pole is harder for predators to reach than one nailed to a trunk or hung from a branch [1]. North Carolina's extension service adds a baffle or other guard below it, and warns that boxes on live trees are used less [3]. An extra block of ¾-inch wood around the entrance lengthens the tunnel, so that a raccoon's or cat's arm cannot reach the nest [1].",
        "Keep boxes away from feeders. For one kind of bird, the federal booklet advises no more than four small boxes or one large box to an acre, with about 100 yards between bluebird boxes [1]. In places with very hot summers, turn the entrance north or east [1].",
        "Have the box up early. In North Carolina the advice is February [3], and in Florida the main nesting season starts in March [2]. A box put up later is not wasted. Several pairs may use one box over a summer if it is emptied between broods, and an empty wooden box gives shelter in winter [1].",
      ],
    },
    {
      heading: "Checking and cleaning a birdhouse",
      paragraphs: [
        "Watch from a distance for 20 to 30 minutes first. If nothing comes or goes, tap the box, open it, look in briefly and close it again [1]. Handling a nestling that has tumbled out does not make the parents abandon it, so put it back [1].",
        "Empty the box after each brood has flown, since some species will not nest on top of old material [1]. Native birds are protected by law. House Sparrows and starlings are not, and their nests may be removed [1]. If a House Wren moves into a box meant for another bird, leave it alone, because it is a native species too [1].",
        "For attracting tenants in the first place, see our guide on [how to attract birds to a birdhouse](/how-to-attract/birds-to-a-birdhouse). Shrubs and trees that offer natural sites are listed under [nesting plants](/plants/nesting-plants).",
      ],
    },
  ],
  faqHeading: "Questions about birdhouse holes and sizes",
  faq: [
    { question: "What size hole keeps House Sparrows out of a birdhouse?", answer: "The federal booklet notes that the larger the opening, the more likely House Sparrows are to move in [1]. The 1⅛-inch chickadee hole is the smallest in our chart and the safest choice." },
    { question: "How high above the floor should the hole be?", answer: "For small songbirds, 4 to 10 inches depending on the species, and the depth helps to keep predators from the nest [1]. Purple Martins are the exception, with a hole only 1 to 2 inches above the floor [1]." },
    { question: "Is there one birdhouse size that suits most birds?", answer: "No. The closest thing is a 5 by 5 inch floor with a 1½-inch hole, which the chart gives for bluebirds and for Tree and Violet-green Swallows [1]. A chickadee can enter it too, but so can larger rivals." },
    { question: "Should I paint a birdhouse?", answer: "Cedar and cypress need no paint. On pine or plywood use water-based exterior latex on the outside only, in tan, gray or dull green, and white for Purple Martin houses [1]." },
  ],
  sources: [
    { id: 1, label: "U.S. Fish & Wildlife Service: For the Birds (2001), via Project Gutenberg #61796", url: "https://www.gutenberg.org/ebooks/61796", accessed: READ },
    { id: 2, label: "University of Florida IFAS Extension: Helping Cavity-Nesters in Florida (SSWIS901/UW058)", url: "https://edis.ifas.ufl.edu/publication/UW058", accessed: READ },
    { id: 3, label: "NC State Extension: Building Songbird Boxes", url: "https://content.ces.ncsu.edu/building-songbird-boxes", accessed: READ },
    { id: 4, label: "Texas Parks and Wildlife Department: Nestboxes and Birdhouses for Common Birds", url: "https://tpwd.texas.gov/huntwild/wild/birding/birdhouses/", accessed: READ },
  ],
};
