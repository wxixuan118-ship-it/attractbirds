import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "apples",
  food: "apples",
  foodSlug: "apples",
  keyword: "can birds eat apples",
  title: "Can Birds Eat Apples? Halves, Cores, Seeds and Windfalls",
  description: "Can birds eat apples? Yes. Robins, catbirds, jays and cardinals take them in halves. How to fix them in place, what to do about seeds, and when to stop.",
  h1: "Can Birds Eat Apples?",
  image: photo("food-apples", "An apple halved to show the core and seeds, for readers asking can birds eat apples", "An apple cut in half, with the core and seeds exposed."),
  intro: [
    "Can birds eat apples? Yes, fresh apple flesh is safe for wild birds, and robins, catbirds, jays and cardinals will come to a plain halved fruit fixed near the ground. It needs no cooking and no recipe, which makes it the easiest item in the fruit bowl to add to [what you feed birds](/bird-food).",
    "Bruises do not matter. Mold does. Between those two facts lies most of what you need, along with one real disagreement about the seeds.",
  ],
  sections: [
    {
      heading: "Which birds eat apples in an American yard",
      paragraphs: [
        "Minnesota's Department of Natural Resources names four species as readily drawn to apple halves: American Robin, Gray Catbird, Blue Jay and Northern Cardinal [1]. Nebraska Extension adds orioles for summer [2]. That is direct feeder advice from state sources, so we rate the evidence as species-level for those birds.",
        "Orchards supply the rest of the picture, since growers notice who damages the crop. Each bird leaves its own mark:",
      ],
      table: {
        caption: "How different birds work on an apple",
        headers: ["Bird", "Where it is recorded", "What it does to the fruit"],
        rows: [
          ["[American Robin](/birds/american-robin)", "Feeders", "Pecks flesh from a half at ground level [1]"],
          ["[Northern Cardinal](/birds/northern-cardinal)", "Feeders", "Comes to halves on low perches [1]"],
          ["European Starling", "Orchards", "Pecks a hole, eats the inside and leaves a hollow shell [3]"],
          ["House Finch", "Orchards", "Takes small, ragged nicks from the skin [3]"],
          ["Common Grackle", "Orchards", "Slashes the fruit open [3]"],
        ],
      },
      after: [
        "Seed specialists such as goldfinches are missing from every list we read. If finches are your main visitors, an apple may sit untouched.",
      ],
    },
    { heading: "Apples at a glance", slot: "verdict", paragraphs: ["The answer is yes with ordinary hygiene. Think of apple as an extra beside the seed and suet you already offer, and not as a replacement for either. It mainly wins over birds that ignore seed."] },
    {
      heading: "Can birds eat apples with the seeds and core left in?",
      paragraphs: [
        "Here the sources part ways. Brent Lodge Wildlife Hospital in England puts fruit pips on its list of foods to avoid, because apple seeds contain cyanide compounds [4]. Project FeederWatch, run by the Cornell Lab of Ornithology and Birds Canada, says the opposite about appeal: many species are attracted to the dried seeds of fruits such as pumpkins or apples [5].",
        "Neither gives a dose, and we found no report of a wild bird poisoned by an apple core. The careful course costs ten seconds. Scoop out the core with a spoon or melon baller, then put out the cup that remains. If a windfall on the lawn still has its pips, there is no need to run outside and remove it.",
      ],
    },
    {
      heading: "How to put an apple out",
      ordered: true,
      paragraphs: ["A loose apple rolls, gets dirty and frustrates a bird that is trying to pull off a bite. Fixing it solves all three."],
      list: [
        "Rinse the apple, cut it across the middle and take out the core.",
        "Drive a nail partway into a stump, log or old fence rail near the ground, the mounting Minnesota recommends [1]. Leave about an inch and a half showing and check there are no loose splinters.",
        "Push a half down on the nail with the cut side facing up, the way North Carolina's extension service advises for sliced fruit [6].",
        "Start with one apple for the whole yard. Add a second only when the first is being emptied to the skin within a day.",
        "Lift off the remains each evening in warm weather, and every second or third day when it is near freezing.",
      ],
      after: [
        "No nail? The U.S. Fish and Wildlife Service suggests quarters on a platform or in a dish raised off the ground [7]. For suet mixtures, chop the fruit into bits about the size of a pea.",
      ],
    },
    {
      heading: "Bruised, wormy, frozen or moldy?",
      paragraphs: [
        "You do not have to spend good fruit on birds. Nebraska Extension is cheerful about wormy apples [2], and Britain's RSPB is happy with bruised and unwanted ones so long as they are not moldy [8]. Cutting around a brown patch is fine. A fuzzy patch is a reason to bin the whole thing, because some molds make toxins that harm birds [5].",
        "Fruit that has frozen and thawed on the tree calls for a little thought. Yeast can turn its sugar into alcohol, and Audubon lists crabapples among the winter fruits on which waxwings and robins sometimes get drunk [9]. A tipsy bird flies into windows. You cannot manage a whole tree, but you can rake up apples that smell of cider from the ground beside a picture window.",
      ],
    },
    {
      heading: "When apples help birds most",
      paragraphs: [
        "Late fall through early spring is the natural slot. Arkansas's extension service points out that fruit is unnecessary once native berries ripen, and that in the warm months it mostly feeds ants and wasps [10]. In winter wasps are not a problem, the fruit keeps longer, and robins are already in fruit-eating mode: berries and fruit make up perhaps 60 percent of their diet across the year [11].",
        "Apples left on your own tree do the same work for nothing. Rake the ground under it if rats or deer become regulars, and leave the top few branches unpicked.",
      ],
    },
    {
      heading: "Apple foods to keep off the feeder",
      paragraphs: [
        "Sweetened applesauce, pie filling, candied apples and cinnamon chips all bring sugar or additives that birds have no use for. FeederWatch asks for dried grapes and raisins without preservatives [5], and the same label check makes sense for dried apple rings. Where starlings take over, a cardinal or robin may do better with the fruit on a [ground feeder](/feeders/ground-feeder) close to shrubs than on an open table. [Grapes](/bird-food/grapes) and [oranges](/bird-food/oranges) are good ways to vary the menu, and a [serviceberry](/plants/canadian-serviceberry) gives the same birds fruit they can pick for themselves.",
      ],
    },
  ],
  faqHeading: "Apple questions",
  faq: [
    { question: "Do I have to peel the apple first?", answer: "No. Birds eat through or around the skin. A rinse under the tap is enough, and the empty skin shows you when a half is finished." },
    { question: "Are red apples better than green ones for birds?", answer: "Color may catch the eye. Penn State Extension reports more bird damage on apple varieties that redden early, which suggests birds respond to the change [3]. Cut open on a nail, a green apple shows the same pale flesh, so use what you have." },
    { question: "Can baby birds have apple?", answer: "Please do not feed a nestling anything yourself. Young robins are raised mainly on insects and earthworms [11]. Call a licensed wildlife rehabilitator about a chick that seems to be alone." },
    { question: "Will apple pieces attract rats?", answer: "Any food left on the ground overnight can. Offer an amount that disappears by dusk, and pick up cores and skins before dark." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Fresh apple flesh is safe for wild birds, and robins, catbirds, jays and cardinals eat it at feeders.",
    preparation: "Halve, core and fix it cut side up on a nail or tray. No mold, sugar or spice.",
    amount: "One apple a day for a yard, cleared away before it spoils.",
    evidence: "Species-level",
    sourceIds: [1, 2],
    reviewedAt: null,
  },
  relatedFoods: ["oranges", "grapes", "blueberries", "raisins", "watermelon"],
  sources: [
    { id: 1, label: "Minnesota Department of Natural Resources: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 2, label: "Nebraska Extension: Backyard Wildlife, Feeding Birds (G2003)", url: "https://extensionpubs.unl.edu/publication/g2003/na/html/view", accessed: READ },
    { id: 3, label: "Penn State Extension: Controlling Birds on Fruit Crops", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 4, label: "Brent Lodge Wildlife Hospital (UK): Myth vs. Fact, Is Bread and Milk Really That Bad for Wildlife?", url: "https://www.brentlodge.org/post/myth-vs-fact-feeding-wildlife-best-practices", accessed: READ },
    { id: 5, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 6, label: "NC State Extension: Managing Backyards and Other Urban Habitats for Birds", url: "https://content.ces.ncsu.edu/managing-backyards-and-other-urban-habitats-for-birds", accessed: READ },
    { id: 7, label: "U.S. Fish and Wildlife Service: Bird Feeding (April 1999)", url: "https://www.fws.gov/sites/default/files/documents/BirdFeed.pdf", accessed: READ },
    { id: 8, label: "RSPB: Top tips for feeding birds in autumn", url: "https://www.rspb.org.uk/whats-happening/news/top-tips-for-feeding-birds-in-autumn", accessed: READ },
    { id: 9, label: "Audubon: Spring Is in the Air, and So Are Intoxicated Birds (2011)", url: "https://www.audubon.org/news/spring-air-and-so-are-intoxicated-birds", accessed: READ },
    { id: 10, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 11, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
  ],
};
