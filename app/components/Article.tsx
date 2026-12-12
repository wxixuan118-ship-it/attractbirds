import type { ReactNode } from "react";
import type { ArticleContent, ArticleTable } from "../../data/articles/types";
import { SITE } from "../../lib/url-registry";
import { Breadcrumbs, Copy, CreditedPhoto, FaqSection, References, RelatedLinks, migrationJsonLd } from "./Migration";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "./Editorial";

type Crumb = { name: string; path: string };
type Sources = ArticleContent["sources"];

/** Date the programmatic articles were last reviewed against their sources. */
export const ARTICLES_REVIEWED = "2026-12-12";

export function CopyTable({ table, sources }: { table: ArticleTable; sources: Sources }) {
  return (
    <div className="table-scroll">
      <table className="data-table data-table-prose">
        <caption>{table.caption}</caption>
        <thead><tr>{table.headers.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>{row.map((cell, i) => (i === 0 ? <th scope="row" key={i}><Copy text={cell} sources={sources} /></th> : <td key={i}><Copy text={cell} sources={sources} /></td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Key figures under the opening paragraphs. */
export function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  return <dl className="location-stats migration-facts">{facts.map((f) => <div key={f.label} className="location-stat"><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>;
}

/** Article layout shared by the birdhouse and bird-food families; `slots` fills figures and tables drawn from data. */
export function ArticlePage({ content, path, crumbs, facts, slots = {}, secondPhoto, related, jsonLd = [], children }: { content: ArticleContent; path: string; crumbs: Crumb[]; facts?: { label: string; value: string }[]; slots?: Record<string, ReactNode>; /** Shown at the end of the first section. */ secondPhoto?: ArticleContent["image"]; related: { heading: string; links: { label: string; href: string }[] }[]; jsonLd?: Record<string, unknown>[]; children?: ReactNode }) {
  const { sources } = content;
  return (
    <div className="site-shell">
      <Header />
      <main>
        <JsonLd blocks={[...migrationJsonLd({ path, title: content.title, description: content.description, image: content.image.src, modified: ARTICLES_REVIEWED, crumbs, faq: content.faq, sources }), ...jsonLd]} />
        <Breadcrumbs crumbs={crumbs} />
        <section className="location-hero">
          <h1>{content.h1}</h1>
          {content.intro.map((p, i) => <p key={i} className="lede"><Copy text={p} sources={sources} /></p>)}
          {facts && <Facts facts={facts} />}
          <CreditedPhoto image={content.image} priority />
        </section>
        {content.sections.map((section, index) => {
          const List = section.ordered ? "ol" : "ul";
          if (section.slot && !slots[section.slot]) throw new Error(`${path}: nothing fills slot "${section.slot}"`);
          return (
            <section key={section.heading} className="loc-section loc-prose">
              <div className="loc-section-header"><h2>{section.heading}</h2></div>
              <div className="prose">
                {section.paragraphs.map((p, i) => <p key={i}><Copy text={p} sources={sources} /></p>)}
                {section.list && <List className="prose-list">{section.list.map((item, i) => <li key={i}><Copy text={item} sources={sources} /></li>)}</List>}
                {section.slot && slots[section.slot]}
                {section.table && <CopyTable table={section.table} sources={sources} />}
                {section.after?.map((p, i) => <p key={i}><Copy text={p} sources={sources} /></p>)}
                {index === 0 && secondPhoto && <CreditedPhoto image={secondPhoto} />}
              </div>
            </section>
          );
        })}
        {children}
        <FaqSection heading={content.faqHeading} faq={content.faq} sources={sources} />
        <References sources={sources} />
        <RelatedLinks groups={related} />
      </main>
      <Footer />
    </div>
  );
}

export function articleMetadata(content: ArticleContent, path: string) {
  const { title, description, image } = content;
  return {
    title: { absolute: title }, description, alternates: { canonical: path }, robots: { index: true, follow: true },
    openGraph: { title, description, type: "article" as const, siteName: SITE.brand, images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] },
  };
}
