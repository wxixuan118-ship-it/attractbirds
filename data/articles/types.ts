/**
 * Cited copy for one programmatic article page (birdhouse plans, "can birds eat
 * X", "can robins eat X").
 *
 * Copy may contain [n] markers that reference `sources[n]` and [text](/path)
 * internal links to live pages. No sentence may be shared between two pages;
 * advice that is the same for every page of a family lives on its parent page.
 */
import type { EditorialImage } from "../editorial/types";

export type ArticleTable = { caption: string; headers: string[]; /** Cells may carry [n] and links. The first cell is the row heading. */ rows: string[][] };

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** Number the list. */
  ordered?: boolean;
  /** Figure or table drawn from data by the page: "plan", "dimensions", "cuts" for birdhouses; "verdict" for foods. */
  slot?: string;
  table?: ArticleTable;
  after?: string[];
};

export type ArticleContent = {
  /** Last URL segment. */
  slug: string;
  /** Primary search phrase; used word for word in title, H1, first paragraph, one H2 and the image alt. */
  keyword: string;
  title: string;
  description: string;
  h1: string;
  image: EditorialImage & { caption: string; provider: string };
  intro: string[];
  sections: ArticleSection[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  sources: { id: number; label: string; url: string; accessed: string }[];
};

export type FoodVerdict = {
  /** The answer in one or two words, shown large. */
  answer: "Yes" | "In small amounts" | "Not recommended" | "No, harmful";
  /** One sentence that can be quoted on its own. */
  summary: string;
  preparation: string;
  amount: string;
  /** Species: a source names this bird eating it. Group: inferred from close relatives or the bird's diet. General: advice for birds as a whole. */
  evidence: "Species-level" | "Group-level" | "General advice";
  /** ids in `sources`. */
  sourceIds: number[];
  /** Set by the site owner after checking the verdict against its sources; null until then. */
  reviewedAt: string | null;
};

/** "Can birds eat X?" and "Can robins eat X?" pages. */
export type FoodArticle = ArticleContent & {
  /** Plain food name in a sentence: "oats". */
  food: string;
  foodSlug: string;
  /** Set on bird × food pages: slug and plural everyday name ("robins"). */
  bird?: { slug: string; plural: string };
  verdict: FoodVerdict;
  /** Slugs of related food pages shown in the body, most similar first. */
  relatedFoods: string[];
};
