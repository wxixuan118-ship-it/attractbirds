import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "peanut-butter",
  food: "peanut butter",
  foodSlug: "peanut-butter",
  keyword: "can birds eat peanut butter",
  title: "Can Birds Eat Peanut Butter? Choking Fear vs. Facts",
  description: "Can birds eat peanut butter? Yes, and woodpeckers love it. Get the 1 to 5 cornmeal mix, the label checks that matter and what changes in hot weather.",
  h1: "Can Birds Eat Peanut Butter Without Choking?",
  image: photo("food-peanut-butter", "Creamy peanut butter in an open jar, for readers who ask can birds eat peanut butter", "An open jar of creamy peanut butter."),
  intro: [
    "Can birds eat peanut butter? Yes. It is one of the few processed foods that wildlife agencies actively suggest for feeders, because it packs the fat and protein that insect-eating birds look for [1]. Buy a jar with no added salt or sweetener, stiffen it with cornmeal, and treat it as a winter food. Our [what to feed birds](/bird-food) page shows where it fits beside seed and suet.",
    "Two worries come up again and again: that it glues a bird's throat shut, and that summer heat makes it dangerous. The first has little behind it. On the second, state advice conflicts.",
  ],
  sections: [
    {
      heading: "Do birds choke on peanut butter?",
      paragraphs: [
        "The Audubon Society of Rhode Island answers the rumor directly: birds will not choke on it [1]. National Geographic, after interviewing staff from National Audubon and the National Aviary, called it the exception to the rule against processed food [2].",
        "Stickiness is still worth managing. The University of Arkansas extension service notes that soft peanut butter can cling to birds' mouths and leave oil on their feathers, and recommends cutting it with cornmeal or flour [3]. That advice is about mess, not suffocation, and it takes thirty seconds to follow.",
      ],
    },
    {
      heading: "Our verdict on peanut butter for birds",
      slot: "verdict",
      paragraphs: [
        "Missouri, Minnesota and Iowa all promote it on their state wildlife pages [4][5][6]. Because those recommendations cover feeder birds generally, we label the evidence general, even though several visitors are named below.",
      ],
    },
    {
      heading: "Which jar to buy",
      paragraphs: [
        "Read the back of the label before the front. A single-ingredient jar is the simplest choice, and Audubon's own wreath recipe specifies nut butter free of additives [7].",
      ],
      table: {
        caption: "Reading a peanut butter label with birds in mind",
        headers: ["On the label", "Use it?", "Why"],
        rows: [
          ["Peanuts only", "Best", "Nothing to worry about except freshness"],
          ["Peanuts and salt", "Avoid if you can", "The RSPB says garden birds cannot process salt and large amounts are toxic to them [8]"],
          ["Xylitol or birch sugar", "Never", "Can be deadly to dogs that lick the feeder [9]"],
          ["Honey, chocolate or candy swirls", "No", "Dessert, not bird food"],
          ["Rancid smell or any mold", "No", "Moldy peanuts may hold aflatoxins, harmful to birds even at low levels [3]"],
        ],
      },
      after: [
        "The xylitol line deserves attention if you own a dog. The Food and Drug Administration lists some peanut and nut butters among products that may contain the sweetener [9]. Pinecones get dropped by squirrels, and dogs find them.",
      ],
    },
    {
      heading: "A cornmeal mix that holds its shape",
      paragraphs: [
        "The Missouri Department of Conservation gives two versions. Its warmer-weather mix is one part peanut butter to five parts cornmeal. Its cold-weather suet takes two parts melted beef fat or lard, two parts yellow cornmeal and one part natural peanut butter [4]. Ohio State Extension's Noble County educator uses a no-cook blend for days below 40°F: one part peanut butter, a quarter part cornmeal and three parts birdseed [10].",
        "Any of these can be served in the same few ways:",
      ],
      list: [
        "Drill one-inch holes in a short log, pack them full and hang it from a branch [4].",
        "Press the mix deep into an open pinecone and roll it in seed [4].",
        "Smear a thin line into rough bark at least five feet up, beyond the reach of dogs [11].",
        "Freeze it in muffin tins and drop a cake into a wire suet cage.",
      ],
      after: [
        "Start with a piece about the size of a walnut. When it vanishes within a day, put out two. Wide, deep dollops are the thing to avoid, since a bird can smear its breast while leaning in.",
      ],
    },
    {
      heading: "Can birds eat peanut butter in summer?",
      paragraphs: [
        "Here the states part company. Missouri offers the one-to-five cornmeal mix as a substitute for suet once the weather warms [4]. Arkansas says to stop in the summer months, because softened oil can transfer from a parent's feathers to its eggs, block the pores of the shell and kill the embryo [3].",
        "We lean toward Arkansas. Natural food is easier to find in those months, so there is little to gain from taking the chance. If you do go on, keep to the dry mix, hang it in shade, and remove it on any day hot enough to make it shine.",
      ],
    },
    {
      heading: "Who comes to peanut butter",
      paragraphs: [
        "Missouri's list is woodpeckers, chickadees, titmice and nuthatches, with warblers now and then [4]. Utah State University Extension adds jays, kinglets, brown creepers and wrens, and cautions that starlings may join in [11]. A [Black-capped Chickadee](/birds/black-capped-chickadee) will often be among the first.",
        "Minnesota's wildlife agency recommends it for filling log-style feeders [5], a shape that suits birds that cling to trunks. We set out how the [Downy Woodpecker takes peanut butter](/bird-food/peanut-butter/downy-woodpecker) on a separate page. If what you have is whole nuts, use a [peanut feeder](/feeders/peanut-feeder) with mesh instead.",
        "Mammals like it as well. Missouri asks people to wait until at least December before hanging homemade suet, since putting it out too early can attract bears [4].",
      ],
    },
    {
      heading: "Peanut butter is rich, so keep servings small",
      paragraphs: [
        "Writer Julie Zickefoose learned this in her Ohio yard. Bluebirds that gorged on her first peanut butter and fat dough came down with gout, and she changed the recipe to add calcium and cut the share of fat. She now offers half a cup of dough a day, in winter and early spring only [12].",
        "One well-fed feeder is enough. Set it up as a supplement to black oil sunflower seed, not as the main course, and let the birds work for the rest.",
      ],
    },
  ],
  faqHeading: "Peanut butter troubleshooting",
  faq: [
    { question: "Is crunchy better than smooth?", answer: "Either will do. Crunchy has fragments that a chickadee can carry off, while smooth blends more evenly with cornmeal. Salt content matters more than texture." },
    { question: "I used salted peanut butter. Should I worry?", answer: "Take it down and replace it, but a few pecks of a cornmeal mix contain very little salt. If you see a bird that is limp, trembling or unable to perch, contact a licensed wildlife rehabilitator." },
    { question: "Can I use almond or cashew butter instead?", answer: "Audubon's recipe simply says additive-free nut butter [7], so plain versions without salt should be fine. They cost more and offer birds no proven advantage." },
    { question: "What can I use if someone in the house has a peanut allergy?", answer: "Rhode Island's Audubon society suggests vegetable shortening in its place [1]. Plain beef suet from the butcher also avoids the problem." },
  ],
  sources: [
    { id: 1, label: "Audubon Society of Rhode Island: Tips to Help Birds During Winter Weather (updated 2025)", url: "https://asri.org/news-events/articles-2020-01/brrr-feeding-audubon-offers-tips-to-help-birds-during-winter-weather.html", accessed: READ },
    { id: 2, label: "National Geographic: The do's and don'ts of feeding birds (2022)", url: "https://www.nationalgeographic.com/family/article/the-dos-and-donts-of-feeding-birds", accessed: READ },
    { id: 3, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 4, label: "Missouri Department of Conservation, Missouri Conservationist: Bird's-Eye View (December 2020)", url: "https://mdc.mo.gov/node/252742", accessed: READ },
    { id: 5, label: "Minnesota Department of Natural Resources: Winter bird feeding", url: "https://www.dnr.state.mn.us/birdfeeding/winter.html", accessed: READ },
    { id: 6, label: "Iowa Department of Natural Resources: 8 festive birdfeeders to make this winter (2016)", url: "https://www.iowadnr.gov/news-release/2016-01-19/8-festive-birdfeeders-make-winter", accessed: READ },
    { id: 7, label: "Audubon magazine: Outdoor Holiday Decorations That Double as Delectable Treats for Birds (Winter 2020)", url: "https://audubon.org/magazine/winter-2020/diy-outdoor-holiday-decorations-double-delectable", accessed: READ },
    { id: 8, label: "RSPB: Food fit for birds? (leaflet, revised 2008), archived copy", url: "https://web.archive.org/web/2020id_/https://community.rspb.org.uk/cfs-file/__key/telligent-evolution-components-attachments/00-901-01-00-00-06-26-00/Food-fit-for-birds.pdf", accessed: READ },
    { id: 9, label: "U.S. Food and Drug Administration: Paws Off Xylitol; It's Dangerous for Dogs", url: "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs", accessed: READ },
    { id: 10, label: "Ohio State University Extension, Fairfield County Master Gardeners: Easy Suet for a Crowd (2023)", url: "https://u.osu.edu/fairfieldmg/2023/12/04/easy-suet-for-a-crowd", accessed: READ },
    { id: 11, label: "Utah State University Extension: Keeping Your Feathered Friends Fed This Winter", url: "https://extension.usu.edu/archive/keeping-your-feathered-friends-fed-this-winter", accessed: READ },
    { id: 12, label: "Audubon magazine: This Addictive Homemade Suet Will Keep Your Birds Returning for More (2023)", url: "https://www.audubon.org/magazine/addictive-homemade-suet-will-keep-your-birds-returning-more", accessed: READ },
  ],
  verdict: {
    answer: "Yes",
    summary: "Unsalted, unsweetened peanut butter is a good cold-weather food for wild birds, best mixed with cornmeal; the idea that birds choke on it is not supported.",
    preparation: "No salt, no xylitol. Mix 1 part with up to 5 parts cornmeal and pack it into a log, pinecone or suet cage.",
    amount: "A walnut-sized piece a day to start, mainly from late fall to early spring.",
    evidence: "General advice",
    sourceIds: [1, 2, 3, 4],
    reviewedAt: null,
  },
  relatedFoods: ["oats", "popcorn", "pumpkin-seeds", "eggshells", "avocado"],
};
