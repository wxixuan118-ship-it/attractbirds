import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "raisins",
  food: "raisins",
  foodSlug: "raisins",
  keyword: "can birds eat raisins",
  title: "Can Birds Eat Raisins? Soak Them First, Mind the Dog",
  description: "Can birds eat raisins? Yes, soaked overnight and free of additives. How to do it, which winter birds respond, and why a yard with a dog should skip them.",
  h1: "Can Birds Eat Raisins?",
  image: photo("food-raisins", "Close view of brown raisins, for readers asking can birds eat raisins", "Raisins."),
  intro: [
    "Can birds eat raisins? Yes: plain raisins softened in water are safe for wild birds, and Audubon suggests them for robins, waxwings, bluebirds and mockingbirds, which seldom touch birdseed [1]. They keep in the cupboard for months, so they are a handy standby when snow covers the berries. Our main guide explains [what to feed birds](/bird-food) that do prefer seed.",
    "Two cautions come with them. Dry raisins should be soaked, and no raisin should go where a dog can find it.",
  ],
  sections: [
    {
      heading: "Keep raisins away from dogs, always",
      paragraphs: [
        "We put this ahead of everything else because the risk is to an animal you may own. Raisins, grapes and the small dried grapes sold as Zante currants can cause kidney failure in some dogs. The Merck Veterinary Manual says that more than one raisin for every 10 pounds of a dog's weight may be enough to pose a risk [2]. A 20-pound beagle crosses that line with its third raisin.",
        "British charities have built the point into their feeding advice. The RSPB tells people to put dried fruit out only in pet-free gardens [3]. Merck notes stories of kidney failure in cats as well, though no case has been published [2]. If you have a dog, or if the neighbor's dog visits, use [blueberries](/bird-food/blueberries) instead. If a dog has already eaten some, call a veterinarian without waiting.",
      ],
    },
    { heading: "The verdict on raisins for birds", slot: "verdict", paragraphs: ["Conservation groups, a federal agency and two state extension services all suggest raisins for named kinds of birds, and none reports harm to birds. Those lists come from experience at feeders, not from experiments, so think of them as good practical knowledge."] },
    {
      heading: "Can birds eat raisins dry? What each source says",
      paragraphs: ["Most advisers want them soaked. Not all of them spell it out, and none that we read claims a dry raisin is poisonous. Here is the wording side by side, in our paraphrase:"],
      table: {
        caption: "Soaking advice compared",
        headers: ["Source", "On soaking", "Other conditions"],
        rows: [
          ["Audubon", "Soak overnight [1]", "Serve on a table feeder"],
          ["Nebraska Extension", "Soak overnight [4]", "Suggested for summer"],
          ["University of Arkansas Extension", "Soften in water [5]", "Suggested for winter and spring"],
          ["British Trust for Ornithology", "Soak first [6]", "Toxic to dogs"],
          ["Project FeederWatch", "Not mentioned", "No preservatives [7]"],
          ["U.S. Fish and Wildlife Service", "Not mentioned", "On a platform or in a raised dish [8]"],
        ],
      },
      after: [
        "Nobody in that list explains the reason for soaking. The North Carolina Bluebird Society comes closest, remarking only that it plumps the fruit up [10]. The common-sense case is that a plump raisin is softer to break apart, less sticky, and carries some water in freezing weather when puddles are solid. It costs nothing, so follow the majority.",
      ],
    },
    {
      heading: "How to soak and serve raisins",
      ordered: true,
      paragraphs: ["Start the evening before. A heaped tablespoon of dry raisins is plenty for a first try."],
      list: [
        "Read the packet. You want raisins and nothing else: no sugar coating, yogurt, chocolate or sulfite preservative.",
        "Cover them with cool water and leave them overnight in the refrigerator.",
        "Drain, then chop them roughly if bluebirds, wrens or other small-billed birds are your target.",
        "Spoon them into a shallow dish on a table or platform. Off the ground is best, for the dog's sake.",
        "Remove what is left at dusk. Wet fruit freezes into a lump in January and molds in a day or two in May.",
      ],
      after: [
        "The RSPB's word for the portion is \"small\" [3]. Raisins are grapes with most of the water taken out, so the sugar is concentrated. A spoonful or two each day for a yard is a treat; a bowlful would crowd out better food.",
      ],
    },
    {
      heading: "Birds that go for raisins",
      paragraphs: [
        "Audubon's fruit specialists head the list [1]. Nebraska adds orioles, catbirds and the [Northern Cardinal](/birds/northern-cardinal), which also has raisins on its chart of favorite foods there [4]. The federal leaflet mentions wrens, grosbeaks and Yellow-rumped Warblers among the birds that a mixed fruit offering can bring in [8].",
        "Bluebirds may need to see them. Stephen Kress, in an Audubon book on attracting birds, recommends a conspicuous spot such as a flat rock or a table feeder [9]. The North Carolina Bluebird Society's recipe page folds chopped, soaked raisins into a winter mix of lard, cornmeal, flour and nut or sunflower hearts, and it suggests stirring soaked raisins into a dish of dogwood berries [10]. Look at our [bluebird guide](/how-to-attract/bluebirds) for where to put such a dish.",
      ],
    },
    {
      heading: "Raisins in suet and other mixtures",
      paragraphs: [
        "Raisins work well as a minor ingredient. NC State Extension's homemade suet combines them with chopped apple, birdseed, oatmeal and cracked corn or peanut hearts in melted fat [11]. Inside a cake they stay off the ground, which is a help with pets, although crumbs still fall. A wire cage from our page on [suet feeders](/feeders/for/suet) keeps the block together.",
        "Skip raisin bread, oatmeal cookies and trail mix. The fruit in them is fine but the salt, sugar and possible chocolate are not.",
      ],
    },
    {
      heading: "When raisins are worth the trouble",
      paragraphs: [
        "They earn their place in late winter, once hollies, dogwoods and crabapples have been stripped and ice seals the lawn. In June the same birds have insects and fresh berries, and wet raisins mostly feed ants. Fresh [grapes](/bird-food/grapes) are the juicier choice when you can get them, with exactly the same warning about dogs.",
      ],
    },
  ],
  faqHeading: "Raisin questions",
  faq: [
    { question: "Are sultanas, currants and cranberries the same for birds?", answer: "Sultanas and Zante currants are dried grapes, so soak them and keep them from dogs. Dried cranberries are a different fruit and nearly always sweetened. Leave those out unless the label shows no added sugar." },
    { question: "How long can raisins be soaked?", answer: "Overnight is the usual advice [1]. If you need them sooner, half an hour in warm water will soften them. Throw out any that smell sour." },
    { question: "Can robins live on raisins in a snowstorm?", answer: "They are an emergency supplement. Robins eat fruit heavily in winter [12], so soaked raisins, chopped apple and open water together are a sensible rescue tray until the thaw." },
    { question: "Will raisins bring starlings?", answer: "Very likely, since starlings will swallow fresh [grapes](/bird-food/grapes) whole. Offer a small amount at a time, close to a window or a shrub, so shyer birds get a turn." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Plain soaked raisins are safe for wild birds, and robins, bluebirds, mockingbirds and cardinals take them.",
    preparation: "Soak overnight, drain, chop for small birds and serve in a raised dish. Never where dogs go.",
    amount: "One or two tablespoons a day for the whole yard.",
    evidence: "Species-level",
    sourceIds: [1, 4, 7],
    reviewedAt: null,
  },
  relatedFoods: ["grapes", "apples", "blueberries", "oats"],
  sources: [
    { id: 1, label: "Audubon: 11 Tips for Feeding Backyard Birds", url: "https://www.audubon.org/magazine/11-tips-feeding-backyard-birds", accessed: READ },
    { id: 2, label: "Merck Veterinary Manual: Grape, Raisin, and Tamarind Toxicosis in Dogs (September 2024)", url: "https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs", accessed: READ },
    { id: 3, label: "RSPB: Top tips for feeding birds in autumn", url: "https://www.rspb.org.uk/whats-happening/news/top-tips-for-feeding-birds-in-autumn", accessed: READ },
    { id: 4, label: "Nebraska Extension: Backyard Wildlife, Feeding Birds (G2003)", url: "https://extensionpubs.unl.edu/publication/g2003/na/html/view", accessed: READ },
    { id: 5, label: "University of Arkansas Cooperative Extension: Feeding Backyard Birds in Arkansas", url: "https://www.uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 6, label: "British Trust for Ornithology: Feeding garden birds", url: "https://www.bto.org/how-you-can-help/provide-birds/feeding-garden-birds", accessed: READ },
    { id: 7, label: "Project FeederWatch: Fruit", url: "https://feederwatch.org/food_type/fruit/", accessed: READ },
    { id: 8, label: "U.S. Fish and Wildlife Service: Bird Feeding (April 1999)", url: "https://www.fws.gov/sites/default/files/documents/BirdFeed.pdf", accessed: READ },
    { id: 9, label: "Northern Woodlands, The Outside Story: Bluebirds in Winter", url: "https://northernwoodlands.org/pdf/TOS_Winter_Bluebirds.pdf", accessed: READ },
    { id: 10, label: "North Carolina Bluebird Society: Food for Bluebirds", url: "https://ncbluebirds.squarespace.com/food", accessed: READ },
    { id: 11, label: "NC State Extension: Managing Backyards and Other Urban Habitats for Birds", url: "https://content.ces.ncsu.edu/managing-backyards-and-other-urban-habitats-for-birds", accessed: READ },
    { id: 12, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
  ],
};
