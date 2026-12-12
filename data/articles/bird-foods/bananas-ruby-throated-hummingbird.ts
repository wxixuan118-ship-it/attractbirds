import type { FoodArticle } from "../types";
import { READ, photo } from "../foods/_shared";

export const article: FoodArticle = {
  slug: "ruby-throated-hummingbird",
  food: "bananas",
  foodSlug: "bananas",
  bird: { slug: "ruby-throated-hummingbird", plural: "hummingbirds" },
  keyword: "can hummingbirds eat bananas",
  title: "Can Hummingbirds Eat Bananas? No, but Hang One Anyway",
  description: "Can hummingbirds eat bananas? Not the fruit itself. An overripe banana breeds fruit flies, and those are real food. How to set up a bag near your feeder.",
  h1: "Can Hummingbirds Eat Bananas?",
  image: photo("ask-bananas-ruby-throated-hummingbird", "Female Ruby-throated Hummingbird at a red feeder, for readers asking can hummingbirds eat bananas", "A female Ruby-throated Hummingbird at a sugar-water feeder."),
  intro: [
    "Can hummingbirds eat bananas? No, not in any useful way. A Ruby-throated Hummingbird has a needle bill and a tongue built for liquid, and banana pulp is neither liquid nor insect. What it can eat are the fruit flies that gather on an old banana, and that is why people hang one up. Birds that do eat the flesh are covered in [bananas for birds](/bird-food/bananas).",
    "So the banana is bait. Set out with a little care, it turns kitchen waste into the protein that a sugar-water feeder cannot supply.",
  ],
  sections: [
    {
      heading: "What a hummingbird would have to do to eat a banana",
      paragraphs: [
        "It would need to bite or scoop, and it can do neither. A hummingbird laps its food. Arizona State University describes a long, thin tongue that licks up nectar as a dog laps water, as often as thirteen times a second [1]. The method works on anything thin and sweet. It fails on paste.",
        "The nearest natural parallel is tree sap. Ruby-throats drink at the rows of small wells that sapsuckers drill, and while there they take the tiny insects caught by the sweetness, according to the National Park Service [2]. A soft banana offers the second half of that deal. One might dip its tongue in the juice at the edge, but we found no source that reports it.",
      ],
    },
    {
      heading: "The verdict on bananas for hummingbirds",
      slot: "verdict",
      paragraphs: [
        "As food, bananas are not recommended, because the bird cannot use them. As a lure they have good support. Minnesota's Department of Natural Resources, Audubon and the founder of the Hummingbird Society all suggest overripe fruit for its flies [3][4][5]. Fruit flies are on the University of Michigan's list of insects that Ruby-throats eat [6]. The evidence is group-level, since the advice speaks of hummingbirds as a whole and nobody has measured the result.",
        "If you have already put out a banana, no harm is done. We found no report of a hummingbird hurt by one, so there is nothing to treat or undo.",
      ],
    },
    {
      heading: "Can hummingbirds eat bananas' fruit flies in useful numbers?",
      paragraphs: [
        "They can. Arizona State says a single bird may take hundreds of fruit flies in a day [1]. A laboratory study gives that some weight. Researchers kept Green-backed Firecrowns, a South American hummingbird, on nectar without any nitrogen and added fruit flies. The birds needed about 150 flies a day to hold their weight [7].",
        "The same study has a warning. When nectar was cut short, flies alone could not keep the birds going. Protein builds the body; sugar runs it. A banana bag is an addition to the feeder and never a replacement.",
      ],
      table: {
        caption: "What each item at the station gives a hummingbird",
        headers: ["Item", "Does the bird eat it?", "What it supplies"],
        rows: [
          ["Sugar water, 1 part sugar to 4 parts water", "Yes", "Energy"],
          ["Fruit flies from a banana", "Yes, snatched in the air", "Protein and minerals"],
          ["Banana pulp", "No", "Nothing the bird can reach"],
          ["Banana peel", "No", "More flies, less mess"],
          ["Banana blended into nectar", "Must not be offered", "Clogged ports and spoiled feed"],
        ],
      },
    },
    {
      heading: "Setting up a banana bag",
      paragraphs: ["Minnesota's version is several overripe bananas in a mesh bag, hung near the hummingbird feeder [3]. Audubon says peels will do [4]. We have added the details."],
      ordered: true,
      list: [
        "Start with one banana that has gone black and soft. Slit the skin in three places.",
        "Put it in a mesh produce bag with openings too small for a bill to catch in, and tie it shut.",
        "Hang it in shade, six to ten feet from the sugar water, so that ants and wasps at one do not find the other.",
        "Set a saucer underneath for drips. It also helps to have a thin twig nearby where a bird can perch between sorties.",
        "Wait. In warm weather a cloud of flies builds up over a week or so; Ross Hawkins of the Hummingbird Society suggests about ten days [5].",
        "Replace the fruit when it dries out or grows fur, and take it all down if wasps, raccoons or bears show interest.",
      ],
      after: ["If the mess bothers you, use a lidded tub with slits cut around the sides. Hawkins recommends a commercial container made that way, which lets the flies out and keeps the fruit in [5]."],
    },
    {
      heading: "When fruit flies matter most to Ruby-throats",
      paragraphs: [
        "The peak is nesting time. The female does the feeding, and Audubon says nestlings are fed almost entirely on insects and spiders [4]. In Missouri nesting begins in mid-May [8], just as the weather grows warm enough for fruit flies. A bag hung in the first days of May will be ready.",
        "The next good stretch is late summer, when young birds are learning to hunt and adults are fattening up. Before they cross the Gulf of Mexico, Ruby-throats come close to doubling their weight [2]. Early spring is too cold for the idea. Flies breed slowly then, and an April arrival needs sugar water and sap.",
      ],
    },
    {
      heading: "Better ways to feed insects to hummingbirds",
      paragraphs: [
        "A garden without insecticide makes more small prey than any fruit. Audubon's advice is to stop spraying, leave spider webs alone and grow native plants, since they support more insects than imported ones [4]. Ruby-throats pick prey from leaves and webs as well as from the air. Our [Ruby-throated Hummingbird page](/birds/ruby-throated-hummingbird) lists the flowers to pair with it.",
        "Have a spare banana and no hummingbirds? Split it lengthwise on a tray in May for orioles. They will like an [orange half](/bird-food/oranges/baltimore-oriole) beside it.",
      ],
    },
  ],
  faqHeading: "Banana questions from hummingbird hosts",
  faq: [
    { question: "Can I put banana juice in a hummingbird feeder?", answer: "No. Fill it with plain white sugar and water only. Fruit sugars ferment quickly, and bits of pulp block the ports." },
    { question: "Do other fruits bring fruit flies for hummingbirds?", answer: "Yes. Audubon's suggestion is any overripe fruit or banana peels [4]. Melon rind and soft peaches work too, though they drip more." },
    { question: "Will a banana bag fill my house with flies?", answer: "Not if it hangs well away from doors and windows. Twenty feet from the kitchen is a sensible minimum." },
    { question: "I never see the birds catch flies. Is it working?", answer: "Look against a dark background early in the day. The bird darts a few inches from a hover and the fly is gone, which is easy to miss." },
  ],
  verdict: {
    answer: "Not recommended",
    summary: "Hummingbirds cannot eat banana, but they do eat the fruit flies an overripe one attracts.",
    preparation: "Do not serve as food or mix into nectar; hang an overripe banana in a mesh bag as a fly lure.",
    amount: "One old banana at a time, near a sugar-water feeder, in warm weather.",
    evidence: "Group-level",
    sourceIds: [1, 3, 4, 6],
    reviewedAt: null,
  },
  relatedFoods: ["oranges", "watermelon", "strawberries"],
  sources: [
    { id: 1, label: "Arizona State University, Ask A Biologist: Hummingbird foraging", url: "https://askabiologist.asu.edu/hummingbird-foraging", accessed: READ },
    { id: 2, label: "National Park Service, Northeast Temperate Network: Species Spotlight, Ruby-throated Hummingbird", url: "https://home.nps.gov/articles/netn-species-spotlight-ruby-throated-hummingbird.htm", accessed: READ },
    { id: 3, label: "Minnesota DNR: Summer bird feeding tips", url: "https://dnr.state.mn.us/birdfeeding/summer.html", accessed: READ },
    { id: 4, label: "Audubon: How to Create a Hummingbird-Friendly Yard", url: "https://www.audubon.org/community-science/hummingbirds/how-create-hummingbird-friendly-yard", accessed: READ },
    { id: 5, label: "Bangor Daily News: How to attract hummingbirds to your yard (2019)", url: "https://bangordailynews.com/2019/03/25/homestead/how-to-attract-hummingbirds-to-your-yard/", accessed: READ },
    { id: 6, label: "Animal Diversity Web, University of Michigan: Archilochus colubris", url: "https://animaldiversity.org/accounts/Archilochus_colubris/", accessed: READ },
    { id: 7, label: "The integration of energy and nitrogen balance in the hummingbird Sephanoides sephaniodes, Journal of Experimental Biology, abstract", url: "https://europepmc.org/article/MED/12939367", accessed: READ },
    { id: 8, label: "Missouri Department of Conservation Field Guide: Ruby-throated Hummingbird", url: "https://mdc.mo.gov/discover-nature/field-guide/ruby-throated-hummingbird", accessed: READ },
  ],
};
