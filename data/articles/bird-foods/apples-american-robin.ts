import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "american-robin",
  food: "apples",
  foodSlug: "apples",
  bird: { slug: "american-robin", plural: "robins" },
  keyword: "can robins eat apples",
  title: "Can Robins Eat Apples? Yes: Halves, Chunks and Windfalls",
  description: "Can robins eat apples? Yes. Minnesota and Maryland wildlife staff list apple among robin feeder foods. How to cut it, where to put it and when robins want it.",
  h1: "Can Robins Eat Apples?",
  image: photo("ask-apples-american-robin", "American Robin with a crabapple in its bill, a wild answer to can robins eat apples", "An American Robin eating crabapples in Toronto."),
  intro: [
    "Can robins eat apples? Yes: American Robins eat apple flesh at feeders and old fruit left hanging after harvest, and two state wildlife agencies name apple as a food that brings them in [1][2]. Offer it raw, opened up so the flesh shows, and low to the ground. Our page on [apples for birds](/bird-food/apples) deals with seeds, skins and the other species that will turn up.",
    "An apple is an odd meal for this bird all the same. A robin would rather swallow fruit whole, and nothing that swallows berries can swallow a Gala. Most of what follows is about getting around that.",
  ],
  sections: [
    {
      heading: "The short verdict on apples for robins",
      slot: "verdict",
      paragraphs: [
        "The evidence here is as direct as backyard evidence gets. The Minnesota Department of Natural Resources says robins are readily attracted to apple halves [1]. Maryland's wildlife service lists apple twice, once among the fruits robins take outdoors and again among their favorites on a platform feeder [2]. Oregon State University's robin leaflet suggests chopped apple [3].",
      ],
    },
    {
      heading: "A berry swallower meets a big fruit",
      paragraphs: [
        "Penn State's guide to fruit damage sorts orchard birds by the marks they leave. Robins take cherries, grapes and blueberries whole. The wounds on apples belong to others: crows punch deep triangular holes, starlings hollow the fruit out, and house finches leave small ragged nicks [4].",
        "That matches what federal biologists reported a century ago. After opening 1,236 robin stomachs they could say that growers seldom if ever complained of robins eating apples, because wild fruit is everywhere by the time apples ripen [5]. Apple did appear among the stomach contents, but as one entry in a list of some 65 kinds of wild fruit and about ten cultivated ones [6].",
        "So an uncut apple on the lawn is nearly useless to a robin in September. Once you cut it, or frost and other birds have opened it, the soft flesh is within reach.",
      ],
    },
    {
      heading: "When can robins eat apples? Mostly in the cold months",
      paragraphs: [
        "Robins change menus with the calendar. Fruit fills 80 to 99 percent of the stomach in fall and winter, depending on month and region, and less than a tenth in April and May [7]. Apple put out in December meets a bird that is looking for fruit; the same apple in May competes with earthworms, and loses.",
        "There is one more window. The old federal report describes robins in early spring eating waste fruit that had stayed on the trees since the previous year, before serviceberries ripened in June [6]. A late snowfall in March or early April, when the lawn is shut, is therefore a good moment for a cut apple.",
      ],
      table: {
        caption: "Apple through a robin's year",
        headers: ["Season", "What robins are after", "Is apple worth offering?"],
        rows: [
          ["December to February", "Fruit that has stayed on trees and shrubs [7]", "Yes, every day while you have robins"],
          ["March and early April", "First beetles and worms, plus last year's leftover fruit [6]", "Yes, above all in a late snow"],
          ["Late April to June", "Insects and worms for themselves and the nest [8]", "Little interest; skip it"],
          ["July to September", "Raspberries, then grasshoppers [6]", "Only a token piece; wasps will find it first"],
          ["October and November", "Wild berries at their peak", "Start again when the berries thin out"],
        ],
      },
    },
    {
      heading: "Small apples do the job better: crabapples",
      paragraphs: [
        "The apple that suits a robin best is one it can pull off and gulp. Maryland names crabapple among the fruits that make up more than half of the robin's diet outside spring [2]. In January 2024 a columnist at the Greenfield Recorder in Massachusetts watched part of a flock of more than 100 robins come down on a neighbor's crabapple in a snowstorm. They stayed ten to fifteen minutes and left plenty of fruit behind, which he guessed was not ready yet [9].",
        "If you are choosing a tree, look for a crabapple whose fruit is small and stays on the branch into winter. It will feed more robins than any dish you fill, and it needs no cleaning. Our list of [berry plants for birds](/plants/berry-producing-plants) has native company for it.",
      ],
    },
    {
      heading: "Serving apples to robins, step by step",
      paragraphs: ["The Minnesota method needs a hammer and one nail [1]. The rest is our own housekeeping advice."],
      ordered: true,
      list: [
        "Wash a ripe apple and cut it in half across the middle, which opens a wide face of flesh.",
        "Drive a nail through a stump or the top of a log near the ground, point up, and press the half onto it with the cut side showing [1]. Fixed fruit can be pecked; loose fruit rolls.",
        "For robins that ignore the half, dice a quarter of an apple into cubes of about a quarter inch, so a piece goes down like a berry.",
        "Scatter the cubes on a low tray or a patch of cleared snow in the open, where a robin can run up to them as it does on grass.",
        "Put out half an apple at a time. Replace it when the face turns brown and slimy, and the same day in warm weather.",
      ],
      after: [
        "Give the birds a few days. Robins do not come for seed [3], so a yard full of finches tells you nothing about who is checking the stump. If you use a dish, a [ground feeder](/feeders/ground-feeder) with a mesh floor keeps the fruit out of the mud.",
      ],
    },
    {
      heading: "Leave apples out of the nest season",
      paragraphs: [
        "Nestling robins are raised mainly on insects and earthworms [8]. The half-grown chicks in the federal collection had eaten much what their parents had, with animal food in a larger share [6]. Apple gives a growing chick water and sugar when it needs protein, so from May onward an unsprayed lawn is the better gift. Live mealworms are the nearest thing a shop can sell you, and Oregon State puts them on the same list as apple [3].",
      ],
    },
  ],
  faqHeading: "Robins and apples: quick questions",
  faq: [
    { question: "Will robins eat apples off the tree?", answer: "Seldom while the fruit is sound. Growers rarely blamed robins for apple damage in the days when farmers reported every thief [5]. They do take fruit that has hung on through winter [6]." },
    { question: "Do robins like frozen apples?", answer: "They will work at a thawing one. Robins in an aviary ate frozen and thawed wild fruit at nearly the same rate as fresh, though they picked fresh when both were offered [7]. That test used spicebush and arrowwood berries, not apple." },
    { question: "What else comes to an apple half?", answer: "Minnesota lists catbirds, jays and cardinals beside robins [1]. Read [how cardinals use apples](/bird-food/apples/northern-cardinal) if you have both. Starlings hollow out apples too [4], so pull the fruit for a few days if they take over." },
    { question: "Are grapes easier for a robin than apple?", answer: "Yes, because a grape is closer to the size it swallows. See [grapes for robins](/bird-food/grapes/american-robin)." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Robins eat raw apple, most of all in winter, and take it best as a halved fruit fixed near the ground or as small cubes.",
    preparation: "Washed and raw; halved on a nail, or diced to about a quarter inch. Nothing cooked, sweetened or spiced.",
    amount: "Half an apple at a time for a few robins, replaced before it spoils.",
    evidence: "Species-level",
    sourceIds: [1, 2, 3],
    reviewedAt: null,
  },
  relatedFoods: ["grapes", "blueberries", "raisins"],
  sources: [
    { id: 1, label: "Minnesota DNR: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 2, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, American Robin", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/warobin.aspx", accessed: READ },
    { id: 3, label: "Oregon State University Extension, EC 1568: The Wildlife Garden, American Robin", url: "https://extension.oregonstate.edu/sites/default/files/documents/ec1568.pdf", accessed: READ },
    { id: 4, label: "Penn State Extension: Controlling Birds on Fruit Crops (2005)", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 5, label: "F. E. L. Beal, USDA Farmers' Bulletin 630: Some Common Birds Useful to the Farmer (1926 edition), Project Gutenberg", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 6, label: "F. E. L. Beal, USDA Bulletin 171: Food of the Robins and Bluebirds of the United States (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 7, label: "N. T. Wheelwright: Seasonal Changes in Food Preferences of American Robins in Captivity, The Auk 105 (1988)", url: "https://www.bowdoin.edu/profiles/faculty/nwheelwr/pdf/seasonal-changes-in-food.pdf", accessed: READ },
    { id: 8, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
    { id: 9, label: "Greenfield Recorder: Speaking of Nature, Robins brave the snow in search of food (January 2024)", url: "https://recorder.com/2024/01/15/speaking-of-nature-jan-15-53668495/", accessed: READ },
  ],
};
