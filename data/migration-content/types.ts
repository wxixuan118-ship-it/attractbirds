/**
 * Cited editorial content for one state's migration page.
 *
 * Copy may contain:
 *  - {tokens} for computed dates and counts (see lib/migration-data.ts); a date
 *    that comes from the data is never typed by hand;
 *  - [n] markers that reference `sources[n]`;
 *  - [text](/path) internal links.
 *
 * No sentence may be shared between two states. Advice that is the same
 * everywhere (nectar recipe, cleaning, the two-week rule) lives on
 * /migration/hummingbirds and state pages link to it in one sentence.
 */
import type { EditorialImage } from "../editorial/types";

export type MigrationTable = {
  caption: string;
  /** Heading of the first column. */
  rowHeader: string;
  /** [column heading, token field], e.g. ["Typical arrival", "arrive"]. */
  columns: [string, string][];
  /** Scope is the token prefix for the row: "2023", "south", "@kentucky", "rufous-hummingbird" or "" for the state itself. */
  rows: { label: string; scope: string; note: string; href?: string }[];
  noteHeader: string;
};

export type MigrationSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** Data-driven figure or table shown after the paragraphs. */
  curve?: { title: string; alt: string; caption: string; species: string[] };
  table?: MigrationTable;
  /** Paragraphs after the figure or table. */
  after?: string[];
};

export type MigrationContent = {
  state: string;
  /** Primary search phrase; used in the title, H1 and opening paragraph. */
  keyword: string;
  title: string;
  description: string;
  h1: string;
  image: EditorialImage & { caption: string; provider: string };
  intro: string[];
  facts: { label: string; value: string }[];
  sections: MigrationSection[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  /** `accessed` is the date the page was read while writing. */
  sources: { id: number; label: string; url: string; accessed: string }[];
};
