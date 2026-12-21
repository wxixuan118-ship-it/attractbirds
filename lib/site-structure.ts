import { isLiveHref } from "./retired-paths";
import { URL_REGISTRY as U } from "./url-registry";

/**
 * The site's information architecture, in one place. The header, the mobile
 * menu and the footer all render from it. Links to retired pages are dropped
 * here, so retiring a page never needs a navigation edit.
 */
export type SiteLink = { label: string; href: string };
export type SiteGroup = { heading: string; links: SiteLink[] };
export type SiteSection = { label: string; /** Section without a menu: the label itself is the link. */ href?: string; groups: SiteGroup[] };

const STRUCTURE: SiteSection[] = [
  {
    label: "Birds",
    groups: [
      { heading: "Find birds", links: [
        { label: "Bird encyclopedia", href: U.birds.hub },
        { label: "Birds by state", href: U.locations.hub },
        { label: "Backyard bird finder", href: U.tools.birdFinder },
      ] },
      { heading: "Through the year", links: [
        { label: "Seasonal birds", href: U.seasonal.hub },
        { label: "Spring birds", href: U.seasonal.season("spring") },
        { label: "Summer birds", href: U.seasonal.season("summer") },
        { label: "Fall birds", href: U.seasonal.season("fall") },
        { label: "Winter birds", href: U.seasonal.season("winter") },
        { label: "Migration dates", href: U.migration.hub },
      ] },
    ],
  },
  {
    label: "Feeding",
    groups: [
      { heading: "Food and feeders", links: [
        { label: "Bird food guide", href: U.birdFood },
        { label: "Types of bird feeders", href: U.feeders.hub },
        { label: "Hummingbird feeders", href: U.feeders.detail("hummingbird-feeder") },
        { label: "Window feeders", href: U.feeders.detail("window-feeder") },
        { label: "Squirrel-resistant feeders", href: U.feeders.detail("squirrel-proof") },
      ] },
      { heading: "Tools and fixes", links: [
        { label: "Feeder calculator", href: U.tools.feederCalculator },
        { label: "Nectar calculator", href: U.tools.nectarCalculator },
        { label: "All tools", href: U.tools.hub },
        { label: "No birds at your feeder?", href: U.birdProblems.noBirdsAtFeeder },
      ] },
    ],
  },
  {
    label: "Habitat",
    groups: [
      { heading: "Plants", links: [
        { label: "Plants that attract birds", href: U.plants.hub },
        { label: "Native plants", href: U.plants.detail("native-plants") },
        { label: "Berry plants", href: U.plants.detail("berry-producing-plants") },
        { label: "Nectar plants", href: U.plants.detail("nectar-plants") },
        { label: "Trees", href: U.plants.detail("trees") },
        { label: "Shrubs", href: U.plants.detail("shrubs") },
      ] },
      { heading: "Nesting and water", links: [
        { label: "Birdhouse sizes", href: U.birdhouses.hub },
        { label: "Birdhouse setup", href: U.howTo.guide("birds-to-a-birdhouse") },
        { label: "Nesting plants", href: U.plants.detail("nesting-plants") },
        { label: "Bird baths", href: U.howTo.guide("birds-to-a-bird-bath") },
      ] },
    ],
  },
  { label: "How to Attract", href: U.howTo.hub, groups: [] },
];

/** Guides listed in the footer, next to the three menu sections. */
const GUIDES: SiteLink[] = [
  { label: "How to attract birds", href: U.howTo.hub },
  { label: "Attract birds to your yard", href: U.howTo.guide("birds-to-your-yard") },
  { label: "Attract birds to a balcony", href: U.howTo.guide("birds-to-a-balcony") },
  { label: "Attract cardinals", href: U.howTo.species("northern-cardinal") },
  { label: "Attract hummingbirds", href: U.howTo.species("ruby-throated-hummingbird") },
  { label: "Attract bluebirds", href: U.howTo.species("bluebirds") },
  { label: "Plan my yard", href: "/#planner" },
];

const live = (links: SiteLink[]) => links.filter((link) => isLiveHref(link.href));

export const SITE_SECTIONS: SiteSection[] = STRUCTURE
  .map((section) => ({ ...section, groups: section.groups.map((group) => ({ ...group, links: live(group.links) })).filter((group) => group.links.length > 0) }))
  .filter((section) => section.groups.length > 0 || (section.href && isLiveHref(section.href)));

export const FOOTER_COLUMNS: SiteGroup[] = [
  ...SITE_SECTIONS.filter((section) => section.groups.length > 0).map((section) => ({ heading: section.label, links: section.groups.flatMap((group) => group.links) })),
  { heading: "Guides", links: live(GUIDES) },
];
