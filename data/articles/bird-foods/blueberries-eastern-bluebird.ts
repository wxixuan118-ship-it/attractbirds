import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "eastern-bluebird",
  food: "blueberries",
  foodSlug: "blueberries",
  bird: { slug: "eastern-bluebird", plural: "bluebirds" },
  keyword: "can bluebirds eat blueberries",
  title: "Can Bluebirds Eat Blueberries? Freeze Some for Winter",
  description: "Can bluebirds eat blueberries? Yes, and small ones go down whole. They want fruit most from October to February, so freeze a bag and serve it thawed then.",
  h1: "Can Bluebirds Eat Blueberries?",
  image: photo("ask-blueberries-eastern-bluebird", "Eastern Bluebird on a branch in early spring, for readers asking can bluebirds eat blueberries", "An Eastern Bluebird with the paler colors of a female."),
  intro: [
    "Can bluebirds eat blueberries? Yes. Wild blueberries are part of the Eastern Bluebird's natural food, and small fresh or thawed berries can be served whole. The catch is the calendar: blueberries ripen when bluebirds are busy with insects, and the birds crave fruit months later. For other species and for protecting a crop, see [blueberries for birds](/bird-food/blueberries).",
    "So the most useful thing you can do with a July surplus is to put a bag of it in the freezer.",
  ],
  sections: [
    {
      heading: "Proof that bluebirds eat blueberries in the wild",
      paragraphs: [
        "Two kinds of record agree. F. E. L. Beal's 1915 study of 855 Eastern Bluebird stomachs has both blueberries and huckleberries on its list of fruits identified [1]. The U.S. Forest Service's plant reviews name the Eastern Bluebird among songbirds that feed heavily on highbush blueberries [2], and among the birds that eat lowbush ones [3].",
        "Keep the scale in mind. Beal's list has at least 38 wild fruits, and dogwood, woodbine, bayberry, pokeberry and sumac were all found more often [1]. A bluebird is not a blueberry specialist. It takes what is ripe, small and close to a perch.",
      ],
    },
    {
      heading: "The verdict on blueberries",
      slot: "verdict",
      paragraphs: [
        "This is the strongest kind of evidence we use: the berry was found inside the bird. There is no disagreement among our sources about safety. What we could not find is any study of blueberries offered to bluebirds in a dish, so the serving advice below leans on people who feed them.",
      ],
    },
    {
      heading: "A fruit that ripens at the wrong time",
      paragraphs: [
        "Put the two calendars side by side and the mismatch is plain. NC State Extension says that a mix of varieties can fruit from June to the middle of September [4]. Beal found that only a quarter of the year's fruit was eaten outside the months from October to February [1].",
      ],
      table: {
        caption: "Blueberry season against bluebird appetite",
        headers: ["Period", "Blueberries", "Wild fruit in the bluebird's food [1]", "What to do"],
        rows: [
          ["May", "In flower", "None in 58 birds", "Mealworms only"],
          ["June to September", "Ripe [4]", "Starts low and climbs", "Leave berries on the bush; freeze spares"],
          ["October and November", "Over", "Climbing fast", "Offer the first thawed berries"],
          ["December", "Over", "Peak, nearly 58 percent", "A daily dish"],
          ["January to early spring", "Over", "Second to December, then falling", "Continue through cold spells"],
        ],
      },
      after: [
        "Georgia Extension's Jeff Jackson gave the same advice back in 1996: tempt bluebirds with sumac first, move on to blueberries, raisins or chopped fruit, and freeze blueberries in summer for the purpose [5]. Winter flocks visit stands of sumac anyway, he explained, and once they have found your feeder that way they keep coming back for whatever else is on it.",
      ],
    },
    {
      heading: "Berry size and the bluebird's throat",
      paragraphs: [
        "Bluebirds usually swallow fruit whole, and the Sialis site for bluebird hosts advises keeping pieces below seven-sixteenths of an inch [6]. Wild highbush berries measure three to four tenths of an inch [2], so they pass. Many garden and supermarket berries are half an inch or more. Those need cutting.",
        "A dime is a handy gauge, at seven-tenths of an inch. If a berry covers more than about half the width of the coin, cut it in two. Frozen wild blueberries sold in bags are nearly always small enough and cost less than fresh ones in December.",
      ],
    },
    {
      heading: "Can bluebirds eat blueberries straight from the freezer?",
      paragraphs: ["Thaw them first. A rock-hard berry is difficult to swallow and a one-ounce bird has to spend its own heat to melt it. This routine takes two minutes a day."],
      list: [
        "Freeze clean, dry berries in one layer, then bag them. Do not add sugar or syrup.",
        "Each evening, move a small handful to the refrigerator. Two dozen berries will serve a family group of four to six.",
        "In the morning drain the juice and halve any large berries.",
        "Set them out in a shallow dish with a rim, on a post or table in open lawn. Bluebirds like to sit low, look down and drop onto food [7].",
        "Add a few live mealworms on top until the birds know the dish.",
        "Bring in the dish before dark, rinse it, and throw out berries that have frozen again or gone soft.",
      ],
    },
    {
      heading: "Grow blueberries with bluebirds in mind",
      paragraphs: [
        "A bush feeds bluebirds without any dish. Plant it at the edge of open grass, within sight of a nest box but not against it, so that climbing predators gain no cover. Bluebirds take berries from a perch or in a short hovering flight [7]. A highbush plant grows to 6 to 12 feet and wants acid soil, so test the ground first [4].",
        "Since the crop is gone by fall, pair it with shrubs that hold fruit later. Dogwood, sumac and winterberry cover the months that matter. The [list of berry plants](/plants/berry-producing-plants) sorts them by season, and [how to attract bluebirds](/how-to-attract/bluebirds) deals with boxes and open ground.",
        "Gardeners need not fear for the harvest. Beal's verdict was that this bird does no harm to farm produce, as it lives on insects while small fruits are ripe [1]. The robins are the ones to net against.",
      ],
    },
    {
      heading: "If blueberries do not tempt them",
      paragraphs: [
        "Go back to live food, then add fruit to it again. Chopped, softened [raisins for bluebirds](/bird-food/raisins/eastern-bluebird) are the cupboard version, though they meet with more refusals. Dogwood berries gathered in fall are another freezer candidate, and closer to what bluebirds find for themselves in December.",
      ],
    },
  ],
  faqHeading: "Bluebirds and blueberries: more answers",
  faq: [
    { question: "Can baby bluebirds eat blueberries?", answer: "Parents may carry a few to older chicks, but the young are raised on insects. Leave any feeding of nestlings to the adults." },
    { question: "How many blueberries can one bluebird have in a day?", answer: "Nobody has set a limit. We suggest four to six small ones per bird, as a supplement to what it finds." },
    { question: "Do blueberries make bluebirds blue?", answer: "No. Blue in feathers comes from the way their structure scatters light, not from pigment in food. A Blue Jay's color works the same way [8]." },
    { question: "Are blueberry muffins or dried sweetened blueberries all right?", answer: "Leave both out. Baked goods are mostly flour and sugar, and dried blueberries are commonly sweetened. Unsweetened freeze-dried berries are acceptable [6]." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Blueberries are a natural food for Eastern Bluebirds and most useful to them in fall and winter.",
    preparation: "Fresh or fully thawed, plain, whole if small and halved if larger than 7/16 inch.",
    amount: "Four to six small berries per bird a day, from October until insects return.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3],
    reviewedAt: null,
  },
  relatedFoods: ["raisins", "grapes", "strawberries"],
  sources: [
    { id: 1, label: "F. E. L. Beal: Food of the Robins and Bluebirds of the United States, USDA Bulletin 171 (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 2, label: "USDA Forest Service, Fire Effects Information System: Vaccinium corymbosum (highbush blueberry)", url: "https://www.fs.usda.gov/database/feis/plants/shrub/vaccor/all.html", accessed: READ },
    { id: 3, label: "USDA Forest Service, Fire Effects Information System: Vaccinium angustifolium (lowbush blueberry)", url: "https://www.fs.usda.gov/database/feis/plants/shrub/vacang/all.html", accessed: READ },
    { id: 4, label: "NC State Extension Gardener Plant Toolbox: Vaccinium corymbosum", url: "https://plants.ces.ncsu.edu/plants/vaccinium-corymbosum/", accessed: READ },
    { id: 5, label: "University of Georgia CAES Field Report: Put a Fruit Feeder in the Wild Garden (1996)", url: "https://fieldreport.caes.uga.edu/news/put-a-fruit-feeder-in-the-wild-garden/", accessed: READ },
    { id: 6, label: "Sialis.org: Feeding Mealworms to Bluebirds (section on fruit)", url: "https://www.sialis.org/?p=2582", accessed: READ },
    { id: 7, label: "Audubon Field Guide: Eastern Bluebird", url: "https://www.audubon.org/field-guide/bird/eastern-bluebird", accessed: READ },
    { id: 8, label: "Audubon magazine: 10 Fun Facts About the Blue Jay", url: "https://www.audubon.org/magazine/10-fun-facts-about-blue-jay", accessed: READ },
  ],
};
