import { photo } from "./photo";
import type { ArticleContent } from "./types";

/**
 * Second photo of each food page: a bird its text discusses. Captions say what
 * the bird has to do with the food, and do not claim it was photographed eating it.
 */
export const FOOD_BIRD_PHOTOS: Readonly<Record<string, ArticleContent["image"]>> = {
  bread: photo("ask-bread-american-robin", "American Robin on grass with a worm in its bill", "An American Robin with a worm, the sort of meal that bread displaces."),
  oats: photo("ask-oats-mourning-dove", "Mourning Dove feeding on stony ground", "A Mourning Dove, a seed eater that feeds on the ground."),
  rice: photo("ask-rice-mourning-dove", "Mourning Dove on a bare branch against green leaves", "A Mourning Dove in Prospect Park, Brooklyn."),
  popcorn: photo("ask-popcorn-northern-cardinal", "Male Northern Cardinal on a snowy rail", "A male Northern Cardinal. We found no study showing that cardinals take popcorn."),
  "peanut-butter": photo("ask-peanut-butter-downy-woodpecker", "Downy Woodpecker clinging to a suet cage", "A Downy Woodpecker at a suet cage."),
  apples: photo("ask-apples-american-robin", "American Robin eating a crabapple in a leafless tree", "An American Robin eating crabapples in Toronto."),
  grapes: photo("ask-grapes-baltimore-oriole", "Male Baltimore Oriole among green leaves", "A Baltimore Oriole in Brooklyn's Green-Wood Cemetery."),
  bananas: photo("ask-bananas-ruby-throated-hummingbird", "Female Ruby-throated Hummingbird hovering at a red feeder", "A female Ruby-throated Hummingbird. Fruit flies, not the banana, are what would interest her."),
  blueberries: photo("ask-blueberries-eastern-bluebird", "Eastern Bluebird on a bare branch", "An Eastern Bluebird with the paler colors of a female."),
  strawberries: photo("ask-raisins-american-robin", "American Robin standing on a green lawn", "An American Robin, one of the birds growers report in ripe strawberries."),
  oranges: photo("minnesota-oriole", "Male Baltimore Oriole beside a halved orange on a deck rail", "A male Baltimore Oriole at a halved orange in Minnesota, May 26."),
  watermelon: photo("house-finch", "House Finch leaning over a pink, knobbly tree fruit", "A House Finch at a tree fruit. The species was watched eating watermelon rinds in California in 1930."),
  raisins: photo("ask-raisins-eastern-bluebird", "Eastern Bluebird in a shrub with red berries", "An Eastern Bluebird among red berries."),
  "pumpkin-seeds": photo("ask-pumpkin-seeds-northern-cardinal", "Female Northern Cardinal beside a cylinder of pressed seed", "A female Northern Cardinal at a seed feeder."),
  eggshells: photo("ask-eggshells-blue-jay", "Blue Jay standing on a white ledge with scattered seed", "A Blue Jay beside a scatter of seed."),
  cheese: photo("american-robin", "American Robin on an evergreen branch", "An American Robin. The robin in British advice about cheese is a different species."),
  potatoes: photo("blue-jay", "Blue Jay on a lawn with fallen leaves", "A Blue Jay. Expect jays, crows and starlings to find scraps first."),
  cereal: photo("house-sparrow", "Female House Sparrow on red soil", "A female House Sparrow, a likely customer for leftover cereal."),
  chocolate: photo("black-capped-chickadee", "Black-capped Chickadee in the shade of a conifer", "A Black-capped Chickadee. Nobody has tested chocolate on a chickadee, so the warning rests on other birds."),
  avocado: photo("northern-cardinal", "Northern Cardinal perched outdoors", "A Northern Cardinal. No cardinal, jay or finch has been tested with avocado."),
};
