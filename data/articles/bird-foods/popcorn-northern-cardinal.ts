import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "northern-cardinal",
  food: "popcorn",
  foodSlug: "popcorn",
  bird: { slug: "northern-cardinal", plural: "cardinals" },
  keyword: "can cardinals eat popcorn",
  title: "Can Cardinals Eat Popcorn? Plain, a Little, Not Often",
  description: "Can cardinals eat popcorn? A few plain, air-popped pieces are fine, but there is little in it for them. What we know about cardinals, corn and salt.",
  h1: "Can Cardinals Eat Popcorn?",
  image: photo("ask-popcorn-northern-cardinal", "Male Northern Cardinal on a snowy rail, the season when people ask can cardinals eat popcorn", "A male Northern Cardinal in falling snow."),
  intro: [
    "Can cardinals eat popcorn? Yes, in small amounts, if it is air-popped with no salt, butter or flavoring. It is safe filler and not real food. Nobody appears to have recorded how Northern Cardinals respond to it, so this page is careful about what it claims. The wider picture is under [popcorn for birds](/bird-food/popcorn).",
    "Corn itself is another story. Cardinals have been eating it for as long as anyone has kept notes, and the records tell you how much they value it and what to put out in its place.",
  ],
  sections: [
    {
      heading: "Our verdict on popcorn",
      slot: "verdict",
      paragraphs: [
        "This is general advice. It rests on a Maine Audubon naturalist, who told the Bangor Daily News that a little popcorn is all right but gives wildlife little nutrition or fat [1], and on Audubon magazine, which strings plain popcorn for birds in its holiday project [2]. Neither mentions cardinals. Tufts Wildlife Clinic is stricter: it names popcorn among the human foods linked to a wing deformity in ducks, geese and swans [3]. That concerns waterfowl, yet it is a fair warning about filling any bird with it.",
      ],
    },
    {
      heading: "Cardinals and corn: a long record",
      paragraphs: [
        "When the Biological Survey opened 498 cardinal stomachs in 1908, corn was in 68 of them and supplied a little over 7 percent of the year's food. The share was highest in January, and nearly all of that was waste grain left lying in fields [4].",
        "So a cardinal knows a corn kernel and can break one. Given a choice, though, it goes elsewhere. The studies below all tested dry corn, which is far denser than the popped kind.",
      ],
      table: {
        caption: "How cardinals have treated corn in three studies",
        headers: ["Study", "Corn offered", "Result"],
        rows: [
          ["McAtee 1908 [4]", "Whatever wild birds found", "68 of 498 birds had eaten it, mostly in winter"],
          ["Geis 1980, Maryland feeders [5]", "Fine and coarse cracked corn", "Cardinals used it; all birds together ate it about a third as often as white millet"],
          ["LeBlanc and Otis, 22 captive cardinals [6]", "Cracked corn", "Eaten significantly less than millet or black-oil sunflower"],
        ],
      },
    },
    {
      heading: "Why popping takes the point out of it",
      paragraphs: [
        "A cardinal earns its living by opening hard things. The thick bill exists for that [7], and a good seed pays the bird back with fat in a small package. Popcorn turns the bargain around. One piece is mostly air, bulky for its weight, and the naturalist quoted above says fat is the very thing it lacks and animals most need in a northern winter [1].",
        "Hulls are sometimes raised as a danger. We found no report of a cardinal choking on one, and this is a bird that cracks acorns [4]. Unpopped kernels at the bottom of the bowl are only corn, and plain ones can go out with the seed.",
      ],
    },
    {
      heading: "Salt is the part to take seriously",
      paragraphs: [
        "Popcorn from a theater, a microwave bag or a tin is usually salted. How dangerous that is to a songbird depends on dose and water. Connecticut's environment agency explains that birds need some salt, but that too much, as from winter roads, can poison them [8]. A Georgia state columnist who went through the question found weak evidence of harm at feeders and still chose not to offer salt [9].",
        "We take the same line. A cardinal that stole two salted pieces at a picnic needs no help from you. If one looks weak or unsteady after eating a lot of salty food, call a licensed wildlife rehabilitator and keep your own remedies out of it.",
      ],
    },
    {
      heading: "Can cardinals eat popcorn from a garland?",
      paragraphs: [
        "Most popcorn reaches cardinals this way, strung on a tree in December. If you enjoy making one, design it for a bird that does not like to dangle. Cardinals prefer a tray, a platform or the ground [7], so a string on an outer twig is better suited to chickadees.",
      ],
      list: [
        "Pop it in an air popper and leave it out overnight. Audubon recommends stale popcorn [2].",
        "Thread one piece of popcorn to every four or five cranberries, pear chunks or bits of dried apricot. The Maine instructions also say to let fruit outnumber corn [1].",
        "Drape the string over thick inner branches of an evergreen, three to five feet up, where a cardinal can stand while it eats.",
        "Use thin cotton thread and cut it off the tree within a week, so that nothing gets tangled.",
        "Scatter a handful of sunflower seed below. That is what will actually bring the cardinals.",
      ],
      after: ["Loose popcorn on a tray should be limited to five or six pieces. Throw away what is wet, because it turns to paste within the day."],
    },
    {
      heading: "Better corn, and better than corn",
      paragraphs: [
        "If you like the idea of feeding corn, buy fine cracked corn. Audubon lists it among the foods cardinals eat gladly, along with peanuts and suet [10]. Keep it dry and buy small bags, because corn molds easily. A tablespoon on the ground at dusk is enough for a pair, and sparrows will soon clear up whatever the cardinals leave behind. Put black-oil sunflower first on the list, since it won the feeder trials among cardinals [5].",
        "For the pleasure of sharing something from the kitchen, clean [pumpkin seeds](/bird-food/pumpkin-seeds/northern-cardinal) are the stronger choice. They have a hull to crack and a kernel worth having, and an extension service names cardinals as birds that take them.",
      ],
    },
  ],
  faqHeading: "Popcorn and cardinals: short answers",
  faq: [
    { question: "Can cardinals eat popcorn kernels that did not pop?", answer: "Plain ones, yes. They are dry corn, and cardinals have long eaten corn. Kernels from an oiled, salted bag belong in the trash." },
    { question: "Is popcorn bad for baby cardinals?", answer: "It would be a poor meal. Nestlings live almost wholly on insects [4], so take popcorn off the menu from April to August." },
    { question: "Does kettle corn or caramel corn hurt them?", answer: "One dropped piece is unlikely to. We would not offer it, because sugar coating adds stickiness and nothing a cardinal needs." },
    { question: "Will popcorn bring more cardinals to my yard?", answer: "Probably not. No feeder study we read tested it. Sunflower on a low tray beside dense shrubs is the proven draw." },
  ],
  verdict: {
    answer: "In small amounts",
    summary: "A few pieces of plain popcorn will not hurt a cardinal, but they offer it very little.",
    preparation: "Air-popped, with no salt, butter, sugar or oil; strung with fruit or set on a tray.",
    amount: "Five or six pieces now and then, in winter only.",
    evidence: "General advice",
    sourceIds: [1, 2, 3],
    reviewedAt: null,
  },
  relatedFoods: ["pumpkin-seeds", "bread", "cereal"],
  sources: [
    { id: 1, label: "Bangor Daily News: How to make outdoor holiday decorations that feed wildlife (2020)", url: "https://www.bangordailynews.com/2020/12/01/outdoors/act-out/how-to-make-outdoor-holiday-decorations-that-feed-wildlife/", accessed: READ },
    { id: 2, label: "Audubon magazine: Outdoor Holiday Decorations That Double as Delectable Treats for Birds (Winter 2020)", url: "https://audubon.org/magazine/winter-2020/diy-outdoor-holiday-decorations-double-delectable", accessed: READ },
    { id: 3, label: "Tufts Wildlife Clinic: Feeding Wildlife", url: "https://vet.tufts.edu/tufts-wildlife-clinic/resource-library/feeding-wildlife", accessed: READ },
    { id: 4, label: "W. L. McAtee: Food Habits of the Grosbeaks, USDA Biological Survey Bulletin 32 (1908), Internet Archive", url: "https://archive.org/details/foodhabitsofgros32mcat", accessed: READ },
    { id: 5, label: "Geis: Relative Attractiveness of Different Foods at Wild Bird Feeders, U.S. Fish and Wildlife Service (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 6, label: "LeBlanc and Otis: Preferences by Mourning Doves and Two Granivorous Songbirds for Selected Seeds, SEAFWA proceedings 52", url: "https://seafwa.org/sites/default/files/journal-articles/LEBLANC-324-335.pdf", accessed: READ },
    { id: 7, label: "Maryland DNR, Wild Acres: Creating a Wild Backyard, Northern Cardinal", url: "https://dnr.maryland.gov/wildlife/Pages/habitat/wacardinal.aspx", accessed: READ },
    { id: 8, label: "Connecticut DEEP: Salt and Wildlife", url: "https://portal.ct.gov/deep/salt/wildlife", accessed: READ },
    { id: 9, label: "Georgia DNR Wildlife Resources Division, Out My Backdoor: Can Salt Harm Backyard Birds?", url: "https://georgiawildlife.com/out-my-backdoor-can-salt-harm-backyard-birds", accessed: READ },
    { id: 10, label: "Audubon: How to Attract Northern Cardinals to Your Home (2026)", url: "https://www.audubon.org/magazine/how-attract-northern-cardinals-your-home", accessed: READ },
  ],
};
