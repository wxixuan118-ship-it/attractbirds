/** Wording and cross-links of each migration group; everything else about a group comes from data/migration and data/migration-content. */
export type MigrationGroupInfo = {
  /** "Hummingbirds", for breadcrumbs. */
  label: string;
  /** "hummingbirds" in running text. */
  plural: string;
  /** "hummingbird" before another noun. */
  singular: string;
  /** Dropped from species names in the national table ("Ruby-throated Hummingbird" → "Ruby-throated"). */
  nameSuffix: string;
  mapAlt: string;
  /** Pages outside /migration that every state page of the group links to (retired paths are left out automatically). */
  crossLinks: { label: string; href: string }[];
};

export const MIGRATION_GROUP_INFO = {
  hummingbirds: {
    label: "Hummingbirds", plural: "hummingbirds", singular: "hummingbird", nameSuffix: " Hummingbird",
    mapAlt: "Tile map of the 50 states shaded by the date hummingbirds typically arrive, from early March on the Gulf Coast to early May along the Canadian border",
    crossLinks: [
      { label: "Nectar calculator", href: "/tools/hummingbird-nectar-calculator" },
      { label: "Hummingbird feeders", href: "/feeders/hummingbird-feeder" },
      { label: "Nectar plants for birds", href: "/plants/nectar-plants" },
    ],
  },
  orioles: {
    label: "Orioles", plural: "orioles", singular: "oriole", nameSuffix: " Oriole",
    mapAlt: "Tile map of the 50 states shaded by the date orioles typically arrive, from March in the Southwest to May along the Canadian border",
    crossLinks: [
      { label: "Oriole species of the U.S.", href: "/birds/oriole" },
      { label: "Nectar calculator with oriole mix", href: "/tools/hummingbird-nectar-calculator" },
      { label: "How to attract Baltimore Orioles", href: "/how-to-attract/baltimore-oriole" },
    ],
  },
} satisfies Record<string, MigrationGroupInfo>;
