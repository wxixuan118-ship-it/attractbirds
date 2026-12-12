import inat from "../../inat-images.json";
import type { MigrationContent } from "../types";

type InatImage = (typeof inat)[keyof typeof inat];

/** The date every source below was opened and read while writing. */
export const READ = "2026-12-12";

/** The dataset every date on the page is computed from. */
export const GBIF = (id: number) => ({ id, label: "EOD – eBird Observation Dataset, Cornell Lab of Ornithology, via GBIF (doi:10.15468/aomfnb)", url: "https://doi.org/10.15468/aomfnb", accessed: READ });

export function photo(key: keyof typeof inat, alt: string, caption: string): MigrationContent["image"] {
  const { src, width, height, credit, creditUrl, license, licenseUrl, provider }: InatImage = inat[key];
  return { src, width, height, alt, caption, credit, creditUrl, license, licenseUrl, provider };
}
