import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "baltimore-oriole",
  food: "grapes",
  foodSlug: "grapes",
  bird: { slug: "baltimore-oriole", plural: "orioles" },
  keyword: "can orioles eat grapes",
  title: "Can Orioles Eat Grapes? Yes, and They Like Them Dark",
  description: "Can orioles eat grapes? Yes. Offer purple ones, cut open. Read why color matters to Baltimore Orioles, how they drain a grape, and how grapes beat jelly.",
  h1: "Can Orioles Eat Grapes?",
  image: photo("ask-grapes-baltimore-oriole", "Male Baltimore Oriole among green leaves, the bird behind the question can orioles eat grapes", "A Baltimore Oriole in Brooklyn's Green-Wood Cemetery."),
  intro: [
    "Can orioles eat grapes? Yes. Baltimore Orioles take them at feeders and from vines, and they lean toward the darkest, ripest ones. Use purple or black grapes cut in half. Washing, choking and storage are the same for every species, so those points stay with [grapes for birds](/bird-food/grapes).",
    "Most advice about orioles stops at oranges and jelly. Grapes sit between the two. They are sweeter than an orange, cleaner than jelly, and in the right color as close as a shop comes to the wild fruit an oriole would choose.",
  ],
  sections: [
    {
      heading: "Purple, not green: the color orioles choose",
      paragraphs: [
        "New Hampshire PBS's wildlife guide says the Baltimore Oriole prefers dark, ripe fruit and gives cherries and deep purple grapes as examples [1]. The National Wildlife Federation also reports a liking for dark-colored fruit [2]. This is a useful clue at the store, because the pale green seedless grapes most of us buy are the ones an oriole is least likely to notice.",
        "It makes sense outdoors. Mulberries, wild cherries and wild grapes darken as they sweeten, so a dark skin is a fair promise of sugar. We have not found an experiment with table grapes, and a hungry bird may take what it gets. If green ones are all you have, cut them, so that the wet flesh shows, and set them beside something orange to catch the bird's attention.",
      ],
    },
    {
      heading: "Grape verdict for Baltimore Orioles",
      slot: "verdict",
      paragraphs: [
        "The clearest sighting comes from Project FeederWatch. A participant in Grand Rapids, Michigan, tried for three years to attract orioles and then had two females coming every day for oranges and grapes [3]. One yard is not a study, but with the preference described above it supports a species-level yes.",
      ],
    },
    {
      heading: "Punctured, not plucked",
      paragraphs: [
        "An oriole seldom treats a grape as something to swallow. It stabs the fruit with a closed bill, opens the bill inside and drinks what collects [1]. Birders call the motion gaping, and it works only on fruit soft enough to give way. Growers see the result as a split, sagging grape still hanging on its stem.",
        "This is why we suggest halves for orioles, with the cut side up, fixed so they cannot roll. A loose whole grape skids away from the first stab. It is also the reason for spearing them: the bird needs to push against something.",
      ],
      list: [
        "Choose six to eight ripe purple grapes and wash them.",
        "Halve them lengthwise and pick out large seeds. Orioles have no use for seeds and drink around them.",
        "Thread the halves on a thin bamboo skewer, skin against skin, with a thumb's width between pairs.",
        "Tie the skewer flat along a branch or railing. Blunt the tip or push it into a cork.",
        "Hang it near the tree where you hear singing. Orioles spend most of the day up there [1].",
        "Bring it in by evening. Opened grapes draw wasps by the afternoon and can ferment overnight in warm weather.",
      ],
    },
    {
      heading: "Do orioles raid vineyards? Two answers",
      paragraphs: [
        "Sources disagree. Penn State Extension includes the Baltimore Oriole in a second group of fruit-crop birds that may cause trouble depending on season and surroundings, behind robins, starlings and finches [4]. A century ago the government biologist F. E. L. Beal looked for proof. He noted that one writer accused the oriole of damaging grapes, and that in 204 stomachs he had found none [5].",
        "Some of that gap may come from the method, because a bird that drinks juice leaves little to identify. Timing helps explain the rest. Orioles leave early: most are gone by mid-September [6], before many grapes are ripe in the North.",
      ],
    },
    {
      heading: "When to offer grapes to orioles",
      paragraphs: [
        "There are two windows, with a gap between them that belongs to insects.",
      ],
      table: {
        caption: "Grapes through an oriole summer",
        headers: ["Weeks", "What the birds are doing", "Grapes?"],
        rows: [
          ["First two or three after arrival", "Refueling, claiming a nest tree", "Yes, next to orange halves"],
          ["Nesting", "Hunting caterpillars for themselves and their young", "Cut back; offer mealworms"],
          ["After the young fledge", "Parents lead the family to feeders they know [7]", "Yes, small amounts"],
          ["Late August and September", "Eating fruit to fuel migration [1]", "Yes; dark ones are in season"],
        ],
      },
      after: [
        "Nestlings need protein, so do not judge June by May. When an oriole that loved your grapes vanishes for three weeks, she is probably sitting on eggs.",
      ],
    },
    {
      heading: "Can orioles eat grapes in place of jelly?",
      paragraphs: [
        "They can, and it spares you the main worry about jelly. Laura Erickson tells of a female oriole that stuck fast in old jelly hardened on a platform. She got away with only two tail feathers left, and was back at the feeder with her mate next morning [8]. A grape cannot trap anyone.",
        "Jelly does have its supporters. In Georgia a couple drew more than two dozen wintering orioles with it, and the state's wildlife columnist calls it one of the best foods for a wintering bird [9]. If you use both, give jelly by the spoonful in a small cup, change it every day or two, and keep grapes as the main fruit.",
        "For the opening weeks of spring, an [orange half](/bird-food/oranges/baltimore-oriole) is still the stronger signal. A [red mulberry](/plants/red-mulberry) is the long-term answer. It ripens its dark fruit in summer and needs no skewer.",
      ],
    },
  ],
  faqHeading: "Grape questions from oriole watchers",
  faq: [
    { question: "Do orioles eat wild grapes?", answer: "Ripe wild grapes fit what they like, dark and soft, but many orioles have left before the crop is ready. Robins and cardinals get most of it." },
    { question: "Should grapes for orioles be peeled?", answer: "No. The bird opens the skin itself, and the skin holds the juice in while it drinks." },
    { question: "Can I freeze grapes for orioles?", answer: "Yes. Freeze purple grapes in September and thaw them in the refrigerator for the birds' return. They come out soft, which suits a bird that drinks its fruit." },
    { question: "Why does the female come to grapes when the male does not?", answer: "It may be chance. In the Michigan yard the male sang in a nearby tree while two females fed [3]. Males spend much of spring on guard." },
  ],
  verdict: {
    answer: "Yes",
    summary: "Baltimore Orioles eat grapes, preferring dark ripe ones, which they pierce and drink.",
    preparation: "Purple grapes, washed, halved, large seeds removed and fixed on a skewer or tray.",
    amount: "Six to eight grapes a day in spring and late summer, removed by evening.",
    evidence: "Species-level",
    sourceIds: [1, 3],
    reviewedAt: null,
  },
  relatedFoods: ["oranges", "blueberries", "strawberries"],
  sources: [
    { id: 1, label: "New Hampshire PBS NatureWorks: Baltimore Oriole", url: "https://natureworks.nhpbs.org/?p=14176", accessed: READ },
    { id: 2, label: "National Wildlife Federation, Wildlife Guide: Baltimore Oriole", url: "https://nwf.org/Educational-Resources/Wildlife-Guide/Birds/Baltimore-Oriole", accessed: READ },
    { id: 3, label: "Project FeederWatch participant photo: Grape Eater", url: "https://feederwatch.org/community/participant-photos/grape-eater/", accessed: READ },
    { id: 4, label: "Penn State Extension: Controlling Birds on Fruit Crops", url: "https://extension.psu.edu/controlling-birds-on-fruit-crops", accessed: READ },
    { id: 5, label: "F. E. L. Beal: Some Common Birds Useful to the Farmer, USDA Farmers' Bulletin 630 (Project Gutenberg)", url: "https://gutenberg.org/cache/epub/62678/pg62678-images.html", accessed: READ },
    { id: 6, label: "Birds of the World, Cornell Lab of Ornithology: Baltimore Oriole, introduction", url: "https://birdsoftheworld.org/bow/species/balori/cur/foodhabits", accessed: READ },
    { id: 7, label: "Animal Diversity Web, University of Michigan: Icterus galbula", url: "https://animaldiversity.org/accounts/Icterus_galbula/", accessed: READ },
    { id: 8, label: "Laura Erickson's For the Birds: Jelly feeder hazard", url: "https://www.lauraerickson.com/radio/program/9202/jelly-feeder-hazard/", accessed: READ },
    { id: 9, label: "Georgia DNR Wildlife Resources Division, Out My Backdoor: Baltimore Orioles in Winter", url: "https://georgiawildlife.com/out-my-backdoor-baltimore-orioles-winter", accessed: READ },
  ],
};
