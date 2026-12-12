import type { FoodArticle } from "../types";
import { READ, photo } from "./_shared";

export const article: FoodArticle = {
  slug: "oats",
  food: "oats",
  foodSlug: "oats",
  keyword: "can birds eat oats",
  title: "Can Birds Eat Oats? Dry Rolled, Quick or Cooked",
  description: "Can birds eat oats? Yes, dry from the packet. Learn why cooked porridge is off the menu, which birds bother with oats, and how to use them in suet dough.",
  h1: "Can Birds Eat Oats From the Kitchen Cupboard?",
  image: photo("food-oats", "Close view of dry rolled oats, the plain kind to use if you ask can birds eat oats", "Dry rolled oats."),
  intro: [
    "Can birds eat oats? Yes: plain oats are safe for wild birds when they are dry and uncooked, and the only firm rule is never to serve them as porridge. Rolled, quick and pinhead (steel-cut) oats can all go out straight from the packet. Where they sit among other choices is covered in our overview of [bird feed and what to feed birds](/bird-food).",
    "Safe is not the same as popular, though. When federal researchers offered oats at feeders, most songbirds went elsewhere. That makes oats a useful stopgap and a good baking ingredient, not a replacement for sunflower seed.",
  ],
  sections: [
    {
      heading: "Plain oats: the verdict",
      slot: "verdict",
      paragraphs: [
        "British bird charities are the clearest on this point. The RSPCA names oats among suitable seeds and grains for garden birds from November to April [1]. The Woodland Trust says porridge oats are fine as long as they are not cooked [2].",
        "American advice is cooler, but for a different reason. The University of Arkansas extension service files oats under feeds to avoid, because most birds leave them and the waste can grow mold [3]. Nobody in that debate calls dry oats toxic.",
      ],
    },
    {
      heading: "Why cooked oatmeal is the one to avoid",
      paragraphs: [
        "Cooking turns oats to glue. The RSPB used to warn readers that cooked porridge becomes glutinous and could harden around a bird's beak [4], and its present cold-weather advice still lists cooked porridge oats among foods that can be dangerous [5].",
        "We did not find a published case count behind that warning, so treat it as a sensible precaution from people who answer bird questions for a living. It costs nothing to follow. The same caution applies to instant oatmeal sachets, which often carry sugar, salt and flavoring as well.",
        "Rain does part of the job that a saucepan does. The British Trust for Ornithology recommends pinhead oats for fine-billed ground birds, then adds that they should not be left out in wet weather [6].",
      ],
    },
    {
      heading: "Which birds eat oats at American feeders?",
      paragraphs: [
        "The U.S. Fish and Wildlife Service put this to the test in a study released in 1980. Aelred Geis and his helpers logged 179,000 feeding observations around Washington and Baltimore to learn which ingredients in seed mixes earn their place [7].",
        "Hulled oats did badly. The report calls adding them ill-advised, because starlings were the only species that found them strongly attractive. In limited trials, whole oats drew starlings alone [8]. The [Mourning Dove](/birds/mourning-dove) was the exception among native birds: hulled oats appear on its list of accepted foods, some way below sunflower and millet [7].",
      ],
      table: {
        caption: "Forms of oats and how each one suits wild birds",
        headers: ["Form", "Serve it?", "Notes"],
        rows: [
          ["Rolled or quick oats", "Yes, dry", "Flat and light, so shelter them from wind and rain"],
          ["Pinhead or steel-cut", "Yes, dry", "Small hard pieces; the BTO's pick for fine-billed birds [6]"],
          ["Hulled oats (groats)", "Yes, but expect starlings", "Mourning doves also take them [7][8]"],
          ["Whole oats in the hull", "Little point", "Only starlings showed interest in limited tests [8]"],
          ["Flavored instant sachets", "No", "Added sugar and salt"],
          ["Cooked oatmeal", "No", "Sticky, may set on the bill [4]"],
        ],
      },
      after: [
        "One limit on that evidence: it shows what birds chose when better seed sat beside the oats. In a hard freeze with empty feeders the results could look different, and nobody tested that.",
      ],
    },
    {
      heading: "Can birds eat oats in homemade suet?",
      paragraphs: [
        "This is where oats earn their keep. Nature writer Julie Zickefoose's well-known dough, published by Audubon magazine, uses two cups of quick oats along with chick starter, flour, cornmeal, lard and peanut butter. Over more than twenty years in her Ohio yard it has fed nuthatches, chickadees, titmice, Blue Jays and Brown Thrashers [9].",
        "Her notes include a warning worth repeating. An earlier version without the chick starter led to gout in her bluebirds when they ate too much of it, which a reader traced to excess fat and too little calcium. She now serves half a cup once a day, only below 55°F, and stops in late spring [9].",
        "Oats here work as a dry binder that keeps the fat crumbly. They do not turn it into a complete diet. Our page on [peanut butter for birds](/bird-food/peanut-butter) covers the other half of the recipe.",
      ],
    },
    {
      heading: "Putting out dry oats, step by step",
      ordered: true,
      paragraphs: [
        "The amounts below are our own rule of thumb, kept small because leftovers are the real hazard.",
      ],
      list: [
        "Read the label. The ingredients should say oats and nothing more.",
        "Start with two tablespoons, scattered thinly on a dry tray or a swept patch of patio.",
        "Mix in a handful of millet or sunflower hearts so that native birds have a reason to stop.",
        "Choose a dry day, and bring in whatever remains by evening.",
        "Set out fresh water nearby if you can change it every day.",
        "If only starlings turn up after three or four tries, keep the oats for your own breakfast.",
      ],
    },
    {
      heading: "Oats for ducks and geese",
      paragraphs: [
        "At a pond where feeding is permitted, oats are among the better handouts. Tufts Wildlife Clinic lists them with wheat and barley as healthy grains for waterfowl, in contrast to white bread, popcorn and crackers [10]. Keep portions modest, since piles that sink will rot.",
      ],
    },
    {
      heading: "What to offer instead of oats",
      paragraphs: [
        "For the birds most people hope to see, the Geis study had two clear winners: small black oil sunflower seeds and white proso millet [7]. Millet belongs low down, and a [ground feeder](/feeders/ground-feeder) suits it. If it is a pantry clear-out you have in mind, compare notes on [cereal](/bird-food/cereal) before you empty the box.",
      ],
    },
  ],
  faqHeading: "More questions about oats",
  faq: [
    { question: "Do raw oats expand inside a bird?", answer: "None of the organizations we read gives that as a reason to avoid dry oats. The RSPB, RSPCA and Woodland Trust all accept them uncooked, and the recorded worry is about sticky cooked oats on the bill." },
    { question: "Should I soak oats first for baby birds?", answer: "No. Wet oats head toward the same sticky paste as cooked ones. Anyone who finds a chick that seems abandoned should phone a wildlife rehabilitator before offering any food." },
    { question: "Are oats fine for a parrot or budgie?", answer: "This page is about wild birds. Pet birds live on a controlled diet with different needs, so ask an avian veterinarian." },
    { question: "Will oats bring rats?", answer: "They can, like any grain left lying overnight. Utah State University Extension lists mice, voles and rats among the uninvited guests at platform feeders stocked with oats and wheat [11]." },
  ],
  sources: [
    { id: 1, label: "RSPCA: Feeding garden birds", url: "https://www.rspca.org.uk/adviceandwelfare/wildlife/birds/feeding", accessed: READ },
    { id: 2, label: "Woodland Trust: Feeding winter birds", url: "https://www.woodlandtrust.org.uk/blog/2018/02/feeding-winter-birds/", accessed: READ },
    { id: 3, label: "University of Arkansas Cooperative Extension: Feeding Backyard Songbirds", url: "https://uaex.uada.edu/environment-nature/wildlife/backyard-habitat/feeding-backyard-birds.aspx", accessed: READ },
    { id: 4, label: "RSPB: What do birds eat (archived 2020 page)", url: "https://web.archive.org/web/2020/https://www.rspb.org.uk/birds-and-wildlife/advice/how-you-can-help-birds/feeding-birds/safe-food-for-birds/", accessed: READ },
    { id: 5, label: "RSPB: Three ways you can help birds in a cold snap", url: "https://www.rspb.org.uk/whats-happening/news/three-ways-you-can-help-birds-in-a-cold-snap", accessed: READ },
    { id: 6, label: "British Trust for Ornithology: Feeding garden birds", url: "https://www.bto.org/our-science/projects/gbw/gardens-wildlife/garden-birds/feeding", accessed: READ },
    { id: 7, label: "U.S. Fish and Wildlife Service news release: New report tells what to feed wild birds (November 28, 1980)", url: "https://www.fws.gov/sites/default/files/documents/historic-news-releases/1980/19801128.PDF", accessed: READ },
    { id: 8, label: "Geis, Relative Attractiveness of Different Foods at Wild Bird Feeders, USFWS Special Scientific Report, Wildlife No. 233 (1980)", url: "https://www.archive.org/download/specialscientifi233unit/specialscientifi233unit_bw.pdf", accessed: READ },
    { id: 9, label: "Audubon magazine: This Addictive Homemade Suet Will Keep Your Birds Returning for More (2023)", url: "https://www.audubon.org/magazine/addictive-homemade-suet-will-keep-your-birds-returning-more", accessed: READ },
    { id: 10, label: "Tufts Wildlife Clinic: Feeding Wildlife", url: "https://vet.tufts.edu/tufts-wildlife-clinic/resource-library/feeding-wildlife", accessed: READ },
    { id: 11, label: "Utah State University Extension: Keeping Your Feathered Friends Fed This Winter", url: "https://extension.usu.edu/archive/keeping-your-feathered-friends-fed-this-winter", accessed: READ },
  ],
  verdict: {
    answer: "Yes",
    summary: "Plain, dry, uncooked oats are safe for wild birds; cooked oatmeal is not recommended because it is sticky and may harden on the bill.",
    preparation: "Dry and unflavored, straight from the packet, or mixed into homemade suet dough.",
    amount: "About two tablespoons at a time, cleared up by evening and kept out of the rain.",
    evidence: "General advice",
    sourceIds: [1, 2, 4, 6],
    reviewedAt: null,
  },
  relatedFoods: ["cereal", "rice", "bread", "eggshells"],
};
