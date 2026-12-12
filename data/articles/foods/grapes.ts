import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "grapes",
  food: "grapes",
  foodSlug: "grapes",
  keyword: "can birds eat grapes",
  title: "Can Birds Eat Grapes? Whole, Halved, Seedless or as Jelly",
  description: "Can birds eat grapes? Yes, and many species eat them wild. Learn which birds swallow them whole, why halves are safer, and why dogs must be kept away.",
  h1: "Can Birds Eat Grapes?",
  image: photo("food-grapes", "Clusters of dark grapes on the vine, where the question can birds eat grapes has an easy answer", "Dark grapes ripe on the vine."),
  intro: [
    "Can birds eat grapes? Yes: ripe, washed grapes are safe for wild birds, and Project FeederWatch calls them a favorite of many fruit-eating species [1]. The real hazard is to a dog that finds the ones the birds dropped. Grapes suit robins and mockingbirds that ignore seed, so they widen the menu set out in our guide to [what to feed birds](/bird-food).",
    "Few kitchen foods are so close to what birds already eat. Grapes grow wild as well as in vineyards, and no one has to teach a thrush what the fruit is for.",
  ],
  sections: [
    {
      heading: "Swallowers, peckers and juice thieves",
      paragraphs: [
        "How a bird handles a grape depends on its gape. Extension specialists who advise vineyards have recorded the technique species by species, because the damage tells them who was there.",
      ],
      table: {
        caption: "What birds do with a whole grape",
        headers: ["Method", "Birds", "Source of the record"],
        rows: [
          ["Swallow it whole", "American Robin, European Starling", "Pennsylvania fruit growers [2]"],
          ["Peck it open for juice and pulp", "House Finch", "Pennsylvania fruit growers [2]"],
          ["Peck holes in the skin", "House Sparrow", "Pennsylvania fruit growers [2]"],
          ["Pierce it and drink", "Cape May Warbler, on migration", "Audubon [3]"],
          ["Take some juice", "Tennessee Warbler", "Audubon [4]"],
          ["Feed in vineyards, method not given", "Flickers and crows often, orioles and mockingbirds at times", "Northern New England vineyards [5]"],
        ],
      },
      after: [
        "Wild vines widen the list. Hermit Thrushes include grapes in their winter fare [6], and Eastern Bluebirds that stay in northern New England for the winter travel in flocks looking for wild grape and other fruit [7]. In North Carolina the native vines carry ripe fruit from August to October [8].",
      ],
    },
    {
      heading: "Can birds eat grapes whole, or should you cut them?",
      paragraphs: [
        "Cut them. A robin can manage a whole one, but a store-bought table grape is often far bigger than a wild grape, and you cannot choose who lands first. We looked for a documented case of a wild songbird choking on a grape and found none, so treat halving as cheap insurance and not as a proven rescue.",
        "There is a second benefit. A cut grape shows wet flesh, which lets chickadee-sized birds and warblers use fruit they could not break open. Slice lengthwise into halves for a yard with robins and jays, and into quarters where smaller birds feed. The federal wildlife service suggests white seedless grapes [9]; seeds are no problem for birds that eat wild ones, but seedless fruit is easier to cut. For waterfowl, too, an English wildlife hospital specifies sliced grapes and not whole ones [16].",
      ],
    },
    { heading: "The verdict on grapes", slot: "verdict", paragraphs: ["Named species have been recorded eating grapes both in the wild and in crops, which is why the evidence rating is the highest we give. Amounts are our own common-sense figure. No agency we read sets a number."] },
    {
      heading: "Grapes and dogs do not mix",
      paragraphs: [
        "This is the part to take seriously. The Merck Veterinary Manual links grapes and raisins to kidney failure in some dogs, and says that more than one grape for each 10 pounds of body weight may hold enough tartaric acid to be a risk [10]. A terrier could reach that under a messy feeder in a minute.",
        "The RSPCA gives the same caution to British gardeners with dogs [11]. If one shares your yard, choose blueberries or apple instead, or serve grapes only in a raised dish you can bring indoors. If a dog has eaten some, ring a veterinarian at once and do not wait for symptoms.",
      ],
    },
    {
      heading: "Serving grapes without a mess",
      paragraphs: ["A shallow dish with a drain hole, about waist high and near a shrub, works better than scattering. Then:"],
      list: [
        "Wash the bunch and pull off any grape that is split, leaking or furry.",
        "Put out six to ten halves at first. Ten halves are enough for several robins and leave little to rot.",
        "Spear a few on a blunt skewer or an orange-feeder spike if jays carry the whole supply off.",
        "Thaw frozen grapes before serving and pour away the liquid.",
        "Clear leftovers by evening. FeederWatch warns that some fruit molds make toxins that harm birds [1].",
      ],
      after: [
        "Expect company in August. Arkansas extension staff find that fruit pulls in ants and wasps through spring and summer, and they suggest chunks of grape mainly for winter and spring [12]. Cold weather also keeps the fruit firm for longer.",
      ],
    },
    {
      heading: "Is grape jelly a fair substitute?",
      paragraphs: [
        "Orioles and catbirds love it, and Minnesota's wildlife agency recommends it in shallow trays [13]. But jelly is sugar with a fraction of the fruit, and it is sticky. Writer Laura Erickson recounts an oriole that became glued to old, hardened jelly on a platform and tore out all but two tail feathers getting free [14]. The Wisconsin Humane Society's rehabilitation director takes a milder view. She says her center has rarely seen the problem, blames wide or badly designed dishes, and advises a narrow-mouthed one [15].",
        "Arkansas's advice is very small quantities only, since jelly sours in warm weather [12]. Fresh halves carry neither risk. If you still want jelly for [Baltimore Orioles](/birds/baltimore-oriole), give a couple of spoonfuls in a small cup, wash it every day or two, and stop when the spring rush is over.",
      ],
    },
    {
      heading: "Grow them instead",
      paragraphs: [
        "A native grape on a fence gives fruit and cover without a trip to the store. If a vine is too vigorous for the space, our list of [berry-producing plants](/plants/berry-producing-plants) has tidier shrubs that the same birds use.",
      ],
    },
  ],
  faqHeading: "Grape questions answered",
  faq: [
    { question: "Do birds prefer red or green grapes?", answer: "In vineyards of northern New England, birds go for dark varieties more than green ones [5]. At a feeder, with the fruit cut open, either will do." },
    { question: "Can ducks eat grapes at the park?", answer: "Sliced grapes are on the list of good duck foods from Brent Lodge Wildlife Hospital, next to peas and chopped salad [16]. Cut them small, offer a handful, and check whether the park allows feeding." },
    { question: "Are grapes and raisins the same thing to a bird?", answer: "They are the same fruit, but a dried one is tougher and stickier and should be soaked first. Our page on [raisins for birds](/bird-food/raisins) explains how." },
    { question: "Do hummingbirds eat grapes?", answer: "They are not on any of the lists we read. Keep sugar water for them and let the grapes go to thrushes, orioles and catbirds." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Ripe grapes are safe for wild birds, and robins, mockingbirds, orioles and many others eat them.",
    preparation: "Wash, then cut lengthwise into halves, or quarters for small birds. Keep away from dogs.",
    amount: "Start with six to ten halves a day and remove leftovers by evening.",
    evidence: "Species-level",
    sourceIds: [1, 2, 5],
    reviewedAt: null,
  },
  relatedFoods: ["raisins", "blueberries", "apples", "oranges"],
  sources: [
    { id: 1, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 2, label: "Penn State Extension: Controlling Birds on Fruit Crops", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 3, label: "Audubon Field Guide: Cape May Warbler", url: "https://www.audubon.org/field-guide/bird/cape-may-warbler", accessed: READ },
    { id: 4, label: "Audubon Field Guide: Tennessee Warbler", url: "https://www.audubon.org/field-guide/bird/tennessee-warbler", accessed: READ },
    { id: 5, label: "University of New Hampshire Cooperative Extension: Bird Damage Prevention for Northern New England Fruit Growers", url: "https://extension.unh.edu/resources/files/Resource001797_Rep2514.pdf", accessed: READ },
    { id: 6, label: "Audubon Field Guide: Hermit Thrush", url: "https://www.audubon.org/field-guide/bird/hermit-thrush", accessed: READ },
    { id: 7, label: "Northern Woodlands, The Outside Story: Bluebirds in Winter", url: "https://northernwoodlands.org/pdf/TOS_Winter_Bluebirds.pdf", accessed: READ },
    { id: 8, label: "NC State Extension: Managing Backyards and Other Urban Habitats for Birds", url: "https://content.ces.ncsu.edu/managing-backyards-and-other-urban-habitats-for-birds", accessed: READ },
    { id: 9, label: "U.S. Fish and Wildlife Service: Bird Feeding (April 1999)", url: "https://www.fws.gov/sites/default/files/documents/BirdFeed.pdf", accessed: READ },
    { id: 10, label: "Merck Veterinary Manual: Grape, Raisin, and Tamarind Toxicosis in Dogs (September 2024)", url: "https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs", accessed: READ },
    { id: 11, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 12, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 13, label: "Minnesota Department of Natural Resources: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 14, label: "Laura Erickson's For the Birds (public radio): Jelly feeder hazard", url: "https://www.lauraerickson.com/radio/program/9202/jelly-feeder-hazard/", accessed: READ },
    { id: 15, label: "Birds & Blooms: Are Grape Jelly Feeders Dangerous for Hummingbirds? (interview with the Wisconsin Humane Society)", url: "https://www.birdsandblooms.com/birding/attracting-birds/feeding-birds/grape-jelly-hummingbirds/", accessed: READ },
    { id: 16, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
  ],
};
