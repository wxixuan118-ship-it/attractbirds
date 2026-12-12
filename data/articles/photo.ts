import inat from "../inat-images.json";
import groupImages from "../group-images.json";
import articleImages from "../article-images.json";
import type { ArticleContent } from "./types";

type Entry = { src: string; width: number; height: number; credit: string; creditUrl: string; license: string; licenseUrl: string; provider?: string };
const IMAGES: Record<string, Entry> = { ...groupImages, ...inat, ...articleImages };

/** The date every source in this family was opened and read while writing. */
export const READ = "2026-12-12";

export function photo(key: string, alt: string, caption: string): ArticleContent["image"] {
  const image = IMAGES[key];
  if (!image) throw new Error(`no licensed photo "${key}"`);
  const { src, width, height, credit, creditUrl, license, licenseUrl, provider = "Wikimedia Commons" } = image;
  return { src, width, height, alt, caption, credit, creditUrl, license, licenseUrl, provider };
}
