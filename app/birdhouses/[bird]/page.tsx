import type { Metadata } from "next";
import Link from "../../components/SafeLink";
import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "../../components/Article";
import { BirdhousePlan, CutList, DimensionsTable } from "../../components/BirdhousePlan";
import { birdhouseArticles } from "../../../data/articles";
import { NEST_BOX_BY_SLUG, NEST_BOXES, buildPlan, type NestBox } from "../../../data/nest-boxes";
import { getPublishedBirdhouses, isBirdProfilePublished, isBirdhousePublished } from "../../../lib/indexing";
import { SITE, URL_REGISTRY } from "../../../lib/url-registry";

type Params = Promise<{ bird: string }>;

// Only birds on the publish list are generated (lib/indexing.ts); the rest return 404.
export function generateStaticParams() { return getPublishedBirdhouses().map((bird) => ({ bird })); }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { bird } = await params;
  return isBirdhousePublished(bird) ? articleMetadata(birdhouseArticles[bird], URL_REGISTRY.birdhouses.detail(bird)) : {};
}

const houseName = (box: NestBox) => `${box.bird} house`;

/** The four published boxes next to this one when they are ordered by entrance and floor. */
function SimilarBoxes({ box }: { box: NestBox }) {
  const ordered = NEST_BOXES.filter((b) => isBirdhousePublished(b.slug)).sort((a, b) => a.entrance - b.entrance || a.floor[0] - b.floor[0] || a.bird.localeCompare(b.bird));
  const start = Math.max(0, Math.min(ordered.length - 5, ordered.findIndex((b) => b.slug === box.slug) - 2));
  const near = ordered.slice(start, start + 5).filter((b) => b.slug !== box.slug);
  if (!near.length) return null;
  return (
    <section className="loc-section loc-prose">
      <div className="loc-section-header"><h2>Next sizes up and down</h2></div>
      <div className="prose"><ul className="prose-list">{near.map((b) => <li key={b.slug}><Link href={URL_REGISTRY.birdhouses.detail(b.slug)}>{houseName(b)}</Link></li>)}</ul></div>
    </section>
  );
}

export default async function Page({ params }: { params: Params }) {
  const { bird } = await params;
  if (!isBirdhousePublished(bird)) notFound();
  const content = birdhouseArticles[bird];
  const box = NEST_BOX_BY_SLUG[bird];
  const path = URL_REGISTRY.birdhouses.detail(bird);
  const build = content.sections.find((s) => s.ordered && s.list);
  return (
    <ArticlePage
      content={content}
      path={path}
      crumbs={[{ name: "Birdhouses", path: URL_REGISTRY.birdhouses.hub }, { name: houseName(box), path }]}
      slots={{ plan: <BirdhousePlan box={box} keyword={content.keyword} />, dimensions: <DimensionsTable box={box} />, cuts: <CutList box={box} /> }}
      jsonLd={build ? [{
        "@context": "https://schema.org", "@type": "HowTo", name: build.heading, image: `${SITE.origin}${content.image.src}`,
        supply: buildPlan(box).pieces.map((p) => ({ "@type": "HowToSupply", name: `${p.name}: ${p.size} inches` })),
        step: build.list!.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text: text.replace(/\s*\[\d+\]/g, "").replace(/\[([^\]]+)\]\(\/[^)]*\)/g, "$1") })),
      }] : []}
      related={[{ heading: `More about the ${box.bird}`, links: [
        ...(isBirdProfilePublished(bird) ? [{ label: `${box.bird} profile`, href: URL_REGISTRY.birds.detail(bird) }] : []),
        { label: "Birdhouse hole size chart", href: URL_REGISTRY.birdhouses.hub },
        { label: "How to attract birds to a birdhouse", href: URL_REGISTRY.howTo.guide("birds-to-a-birdhouse") },
        { label: "Plants birds nest in", href: "/plants/nesting-plants" },
      ] }]}
    >
      <SimilarBoxes box={box} />
    </ArticlePage>
  );
}
