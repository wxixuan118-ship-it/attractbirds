import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "american-robin",
  food: "bread",
  foodSlug: "bread",
  bird: { slug: "american-robin", plural: "robins" },
  keyword: "can robins eat bread",
  title: "Can Robins Eat Bread? Why Crumbs Are a Poor Swap for Worms",
  description: "Can robins eat bread? A crumb won't poison one, but bread is not recommended. It fills a worm-and-fruit eater with starch. What to put on the lawn instead.",
  h1: "Can Robins Eat Bread?",
  image: photo("ask-bread-american-robin", "American Robin holding a worm on grass, a better meal than crusts if you ask can robins eat bread", "An American Robin with a worm."),
  intro: [
    "Can robins eat bread? They can swallow it and a crumb will not poison them, but bread is not recommended: it fills the bird with starch and gives it almost none of the protein or fruit it lives on. Our main page on [bread for birds](/bird-food/bread) explains the general case, ducks included. Here the question is what a slice of toast means to a robin.",
    "The short version is that robins are about the worst candidates for bread on the lawn. They are not seed eaters, they barely touch grain, and the food they want is usually right under the crumbs.",
  ],
  sections: [
    {
      heading: "What robins eat when nobody is handing out bread",
      paragraphs: [
        "The US Department of Agriculture once examined 1,236 robin stomachs from 42 states. Animal food, mainly insects, made up 42 percent and vegetable food 58 percent, most of it fruit [1]. Grain was there too. Rice, corn, oats and wheat all turned up, but in amounts so small that the author concluded robins do not much care for it [1].",
        "That is as close as the record gets to a robin's opinion of bread. A house sparrow or a pigeon is built around grain. A robin hunts worms by sight on short grass, then switches to berries when the ground hardens.",
      ],
      table: {
        caption: "What each food offers a robin",
        headers: ["On the lawn", "What the robin gets", "Natural to it?"],
        rows: [
          ["Earthworm or beetle grub", "Protein, fat, water", "Yes, the main spring and summer food [2]"],
          ["Wild berries", "Sugar it can use quickly, water", "Yes, staple of fall and winter [2]"],
          ["Wheat grain", "Starch, some protein", "Rarely taken [1]"],
          ["White bread", "Starch, added salt, a full stomach", "No"],
        ],
      },
    },
    {
      heading: "Verdict: bread for robins",
      slot: "verdict",
      paragraphs: [
        "We found no study of robins fed on bread, so the evidence level is general advice, and you should read it that way. The advice itself is consistent. The American Bird Conservancy puts bread on its list of foods to leave off the menu and adds that it can bring rodents [3]. BirdLife Australia says it fills a bird with empty calories and turns moldy fast [4]. A veterinarian writing for PetMD calls it non-toxic but best avoided, since regular feeding can lead to malnutrition [5].",
      ],
    },
    {
      heading: "Not every bird columnist agrees",
      paragraphs: [
        "It is fair to mention the other side. Georgia's Department of Natural Resources runs a long-standing backyard column, and its robin edition lists cornbread and doughnuts among the things that may bring robins to a feeder, beside suet, sliced fruit and mealworms [6]. The writer is describing what robins will accept. That robins will eat a crumb of cornbread is not in doubt.",
        "Accepting a food and doing well on it are different matters, and the same list contains half a dozen better choices. With apples and mealworms on it, there is no reason to reach for the doughnut.",
      ],
    },
    {
      heading: "Why can robins eat bread and still go short?",
      paragraphs: [
        "Stomach space is the limit. A robin weighs only two to three ounces [7]. Each soft lump of dough takes room that a few worms or berries would have used, and the bird flies off feeling fed.",
        "The cost is highest from April to July. Robins can raise two broods in a season, sometimes three, and the young are fed chiefly on insects and earthworms until they leave the nest at about two weeks old [2]. A parent that can fill its bill with crumbs beside the back door may carry crumbs home. Nobody has measured that in robins. It is still a risk with nothing on the other side of the scale.",
        "Then there is the spoilage. Bread on damp grass grows mold quickly, and BirdLife warns that mold spores can cause aspergillosis, a lung infection that may kill a bird [4].",
      ],
    },
    {
      heading: "Feed robins this instead of bread",
      paragraphs: [
        "Oregon State University's robin guide names three things robins accept from people: chopped apple, berries and mealworms [7]. All three go on the ground or a low tray.",
      ],
      list: [
        "Mealworms: a tablespoon, live, in a smooth-sided dish. They are the closest match for what a robin digs up.",
        "Apple: half a fruit fixed cut side up, or a few quarter-inch cubes. Our [apple page for robins](/bird-food/apples/american-robin) shows how.",
        "Raisins: a small handful, soaked soft, kept for days when snow hides the lawn. See [raisins for robins](/bird-food/raisins/american-robin).",
        "A patch of bare, damp, unsprayed soil raked over in the morning. It costs nothing, and you can watch the bird work it.",
        "Clean water, shallow enough to stand in. It draws more robins than any food [6].",
      ],
    },
    {
      heading: "If the robins have already eaten bread",
      paragraphs: [
        "Do nothing dramatic. Sweep up what is left, especially if it is damp, and let the birds return to the grass. A healthy robin that took a few crusts needs no help.",
        "A bird that is fluffed up, weak, gasping or unable to fly is another matter, whatever it ate. Do not offer it food or try a home remedy. Put it in a ventilated box somewhere quiet and warm and call a licensed wildlife rehabilitator, your state wildlife agency or a vet.",
      ],
    },
  ],
  faqHeading: "Robins, bread and baby birds",
  faq: [
    { question: "Can I feed bread to a baby robin I found?", answer: "No, and not anything else either. Rehabilitators quoted by Audubon ask people not to feed found chicks, because wrongly fed ones arrive with food in their lungs [8]. Most feathered youngsters on the ground still have parents nearby." },
    { question: "Is brown or whole-grain bread better for robins?", answer: "It has a little more in it, but it is still grain, which robins hardly eat in the wild [1]. Seeded loaves do not change that, because robins are poor seed eaters too." },
    { question: "Why do I see robins near bread scraps?", answer: "Often they are after something else: insects on the lawn, a worm, or water. Scraps draw [other ground feeders](/feeders/ground-feeder) first, and robins feed in the same open places." },
    { question: "What about bread in winter, when robins look hungry?", answer: "Offer fruit. Winter robins are fruit eaters, so a soaked raisin or a thawed berry fits their gut and their habits in a way that toast does not." },
  ],
  verdict: {
    answer: "Not recommended",
    summary: "Bread is not toxic to robins, but it is starch for a bird that needs worms, insects and fruit, so leave it out.",
    preparation: "Do not serve it. Offer chopped apple, berries or live mealworms at ground level.",
    amount: "None. A stray crumb is nothing to worry about.",
    evidence: "General advice",
    sourceIds: [1, 3, 4, 5],
    reviewedAt: null,
  },
  relatedFoods: ["cereal", "oats", "apples"],
  sources: [
    { id: 1, label: "F. E. L. Beal, USDA Bulletin 171: Food of the Robins and Bluebirds of the United States (1915), Internet Archive", url: "https://archive.org/details/foodofrobinsblue171beal", accessed: READ },
    { id: 2, label: "Audubon Field Guide: American Robin", url: "https://www.audubon.org/field-guide/bird/american-robin", accessed: READ },
    { id: 3, label: "American Bird Conservancy: This Winter, Make Your Backyard a Safe Haven for Birds", url: "https://abcbirds.org/news/winter-backyard-birds/", accessed: READ },
    { id: 4, label: "BirdLife Australia: guide to feeding wild birds", url: "https://birdlife.org.au/?p=15019", accessed: READ },
    { id: 5, label: "PetMD: Can Birds Eat Bread? (Sandra C. Mitchell, DVM, DABVP)", url: "https://www.petmd.com/bird/can-birds-eat-bread", accessed: READ },
    { id: 6, label: "Georgia DNR: Out My Backdoor, Robins Aren't Harbingers of Spring", url: "https://georgiawildlife.com/out-my-backdoor-robins-arent-harbingers-spring", accessed: READ },
    { id: 7, label: "Oregon State University Extension, EC 1568: The Wildlife Garden, American Robin", url: "https://extension.oregonstate.edu/sites/default/files/documents/ec1568.pdf", accessed: READ },
    { id: 8, label: "Audubon: When You Should, and Should Not, Rescue Baby Birds", url: "https://www.audubon.org/news/when-you-should-and-should-not-rescue-baby-birds", accessed: READ },
  ],
};
