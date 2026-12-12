import type { ArticleContent } from "../types";
import { FWS, READ, photo } from "./_shared";

export const article: ArticleContent = {
  slug: "barn-owl",
  keyword: "barn owl box dimensions",
  title: "Barn Owl Box Dimensions: Federal Plan vs Bigger Boxes",
  description: "Barn owl box dimensions from the federal table are 10 by 18 inches with a 6-inch hole. See why newer plans use a larger floor and a higher, smaller entrance.",
  h1: "Barn owl box dimensions, and what we would change",
  image: photo("box-barn-owl", "Barn Owl on a fence post at night, the bird these barn owl box dimensions are for", "A Barn Owl on a post at night."),
  intro: [
    "The barn owl box dimensions in the U.S. Fish and Wildlife Service table are a 10 × 18 inch (254 × 457 mm) floor, walls of 15 to 18 inches and a 6-inch (152 mm) hole set only 4 inches above the floor [1]. It is the largest round opening in our [chart of birdhouse hole sizes](/birdhouses).",
    "Treat those numbers as a minimum. Texas repeats them [14], but several other plans are roomier, and both a British owl charity and an American maker of owl boxes warn that a hole so near the floor lets chicks tumble out [9][10]. We list the federal figures below, then draw the box with the hole moved up.",
  ],
  sections: [
    {
      heading: "Is your land right for barn owls?",
      paragraphs: [
        "This is a box for farms, not for most back yards. Kentucky's biologists think a pair needs at least 35 acres of grass, hay, pasture, marsh or similar open ground, and note that the birds avoid forest [2]. In Napa Valley, where researchers followed 297 boxes, about a third were occupied each year, and the owls favored those with more grassland within a kilometer [3].",
        "The species lives across much of the United States as far north as the northern states [4]. It is scarce in places, though. Kentucky lists it among its species of greatest conservation need because of local decline, and says a lack of nest sites is one of the limits [2].",
      ],
    },
    {
      heading: "Barn owl box dimensions in the federal table",
      paragraphs: ["The 18-inch side runs from the front to the back, so the sitting bird can settle well away from the light."],
      slot: "dimensions",
    },
    {
      heading: "Front and side views of the barn owl box",
      paragraphs: ["Floor and walls follow the table. The entrance does not: we drew its center 12½ inches above the lower edge of the front, because the next section shows why 4 inches above the floor is too low."],
      slot: "plan",
    },
    {
      heading: "Where other owl box plans disagree",
      paragraphs: ["All four are for the same bird:"],
      table: {
        caption: "Four alternative barn owl boxes, inches",
        headers: ["Plan", "Floor", "Wall height", "Entrance"],
        rows: [
          ["California researchers, 2022", "About 17 × 23 [5]", "24", "5 round, high in the front"],
          ["NestWatch", "12⅜ × 22¾ [6]", "16", "4½"],
          ["Ohio Division of Wildlife", "12 × 36 [7]", "15–18", "6 × 6"],
          ["Missouri Extension", "18 × 22 [8]", "18", "10 × 10, 8 above the floor"],
        ],
      },
      after: [
        "Floor area matters because the brood is big and slow. Four to seven eggs are usual, and the young stay for 50 to 70 days [4]. The California team sized its box so that they could exercise their wings [5].",
        "Height below the entrance is a safety question. Britain's Barn Owl Trust wants at least 450 mm, close to 18 inches, between the bottom of the hole and the nest floor, and half as much again for the larger American bird [9]. The U.S. manufacturer asks for 6 inches or more and considers 5 to 5½ inches the right width of hole [10]. With the hole where the federal table has it, the gap is 1 inch.",
        "That is why we raised it. In a front 16½ inches high, a center 12½ inches from the lower edge leaves about 8½ inches beneath a 6-inch hole, more than the American maker asks for and less than the British charity wants. With room for a deeper box, choose the California plan.",
      ],
    },
    {
      heading: "Parts list for a ¾-inch plywood owl box",
      paragraphs: ["The sides and roof are too wide for boards. Exterior plywood gives every piece from one sheet."],
      slot: "cuts",
    },
    {
      heading: "Building the barn owl box step by step",
      paragraphs: ["Allow a weekend and a helper. The finished box is awkward for one person."],
      ordered: true,
      list: [
        "Cut the front 11½ × 16½ inches and the back 11½ × 21 inches.",
        "Cut two sides 18 inches deep, 16½ inches tall at the front and 21 at the back, then a 10 × 18 inch floor and a 15½ × 22½ inch roof.",
        "Mark the center of the hole on the front, 12½ inches above the lower edge.",
        "Cut the 6-inch circle with a jigsaw and sand the rim.",
        "Cut grooves about an inch apart beneath the hole, inside and out, for the owls' feet [5].",
        "Screw floor, back and sides together, then the front. Hang one side, or a large part of it, on hinges with two latches, which Kentucky now recommends against predators [2].",
        "Cut off any screw tips that show inside [2], fix the roof, and spread about 2 inches of plain wood chips [5].",
      ],
    },
    {
      heading: "Barn first, pole second, tree last",
      paragraphs: [
        "A quiet barn is the best address, according to Kentucky [2]. The box can stand on a beam against the end wall, with a matching hole through the siding, so that the owls never enter the building. The federal table puts it 12 to 18 feet up [1]; Tennessee prefers 20 to 25 feet but knows of owls using boxes as low as 8 [11].",
        "Without a barn, use a smooth metal pole in the open. Trees are the last choice in Kentucky, because squirrels and other animals move in [2]. An Israeli study found the opposite preference, with tree boxes used most and staying cooler [12], so shade is worth having wherever the box goes. North or east is the better way for the hole to face [2].",
        "Three things spoil a good site: a road close by, since young owls are hit by cars [2]; tractors parked underneath, because of the droppings [2]; and a bedroom window, as hungry chicks call all night [6]. Keep 100 feet between boxes [6].",
      ],
    },
    {
      heading: "The owl year, and when to keep away",
      paragraphs: [
        "Barn owls can breed in any month when food is plentiful [4], but Kentucky's mostly nest from mid-March through August [2]. Eggs hatch in 29 to 34 days [4]. Do not look in early in the attempt: these owls abandon a nest readily if disturbed [6].",
        "They bring no sticks or grass. The female lays on a bed of shredded pellets [4], which slowly raises the floor and brings the chicks closer to the hole. Clear it between September and February, once you are sure that nobody is home [2], and wear an N95 mask [5].",
        "Put rodent poison away for good. NestWatch asks box owners to avoid it and let the owls do the hunting [6]. Do not expect a farm without gophers, however. The federal farm conservation service in California found no evidence that a box clears the land around it [13].",
      ],
    },
  ],
  faqHeading: "Barn owl box questions from farm owners",
  faq: [
    { question: "Is a 6-inch hole too large?", answer: "Opinions differ. Federal and Ohio plans use 6 inches, while California and the box maker quoted above prefer 5 to 5½ [5][10]. A smaller hole keeps out more of the larger predators [10], and Kentucky's 5½ inches is a sensible compromise [2]." },
    { question: "Will the box suit a smaller owl?", answer: "It is far too open for one. In woods or a leafy suburb, build to [screech owl box dimensions](/birdhouses/eastern-screech-owl) instead." },
    { question: "Can I hang it over the same field as a kestrel box?", answer: "Both birds hunt open ground, one by night and the other by day. The falcon needs a much smaller door, described on the page about [kestrel nest boxes](/birdhouses/american-kestrel)." },
  ],
  sources: [
    FWS(1),
    { id: 2, label: "Kentucky Department of Fish and Wildlife Resources: Barn Owl Nest Box Construction and Installation", url: "https://fw.ky.gov/Wildlife/Documents/BarnOwlBoxes.pdf", accessed: READ },
    { id: 3, label: "Wendt and Johnson, Agriculture, Ecosystems and Environment (2017): Barn owl nest box selection on Napa Valley vineyards", url: "https://www.humboldt.edu/sites/default/files/wildlife/2025-03/wendtjohnson2017.pdf", accessed: READ },
    { id: 4, label: "Animal Diversity Web, University of Michigan: Tyto alba", url: "https://animaldiversity.org/accounts/Tyto_alba/", accessed: READ },
    { id: 5, label: "Martinico and others, UC Cooperative Extension Napa County: Barn Owl Nest Box Plans (2022)", url: "https://ucanr.edu/sites/NapaCountyUCCE/files/397322.pdf", accessed: READ },
    { id: 6, label: "Cornell Lab of Ornithology, NestWatch: Barn Owl", url: "https://nestwatch.org/learn/all-about-birdhouses/birds/barn-owl/", accessed: READ },
    { id: 7, label: "Ohio Division of Wildlife: Nest Box Plans, Publication 419", url: "https://dam.assets.ohio.gov/image/upload/ohiodnr.gov/documents/wildlife/backyard-wildlife/Nest%20Box%20Plans%20pub419.pdf", accessed: READ },
    { id: 8, label: "University of Missouri Extension: Nest Boxes for Wildlife, G9413", url: "https://extension.missouri.edu/publications/g9413", accessed: READ },
    { id: 9, label: "The Barn Owl Trust: Barn Owl nestboxes for inside buildings", url: "https://www.barnowltrust.org.uk/barn-owl-nestbox/barn-owl-nestboxes/", accessed: READ },
    { id: 10, label: "Barn Owl Box Company: How to Build or Buy a Barn Owl Nest Box", url: "https://www.barnowlbox.com/how-to-build-or-buy-a-barn-owl-nest-box/", accessed: READ },
    { id: 11, label: "Tennessee Wildlife Resources Agency: Barn Owl Nest Box", url: "https://www.tn.gov/twra/wildlife/woodworking-for-wildlife/barn-owl-nest-box.html", accessed: READ },
    { id: 12, label: "Charter and Rozman, Animals (2022): The Importance of Nest Box Placement for Barn Owls", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9597710", accessed: READ },
    { id: 13, label: "USDA Natural Resources Conservation Service, California: Structures for Wildlife, Barn Owl Nest Box (2023)", url: "https://arcd.specialdistrict.org/files/0ddf694b8/649_CA_PS_Structures_for_Wildlife-Barn_Owl_Nest_Box__2023.pdf", accessed: READ },
    { id: 14, label: "Texas Parks and Wildlife: Nest box specifications for Texas birds", url: "https://tpwd.texas.gov/huntwild/wild/birding/birdhouses/", accessed: READ },
  ],
};
