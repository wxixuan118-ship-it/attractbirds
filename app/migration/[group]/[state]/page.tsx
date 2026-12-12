import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MigrationStatePage } from "../../../components/Migration";
import { getMigrationContent } from "../../../../data/migration-content";
import { getMigrationStateParams, isMigrationStatePublished } from "../../../../lib/indexing";
import { fillMigrationTokens, getStateMigration, isMigrationGroup } from "../../../../lib/migration-data";
import { URL_REGISTRY } from "../../../../lib/url-registry";

type Params = Promise<{ group: string; state: string }>;

// Only states on the publish list are generated (lib/indexing.ts); the rest return 404.
export function generateStaticParams() { return getMigrationStateParams(); }

function load(group: string, state: string) {
  if (!isMigrationGroup(group) || !isMigrationStatePublished(group, state)) return null;
  const data = getStateMigration(group, state);
  const content = getMigrationContent(group, state);
  return data && content ? { data, content } : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { group, state } = await params;
  const page = load(group, state);
  if (!page) return {};
  const { data, content } = page;
  const description = fillMigrationTokens(data, content.description);
  return {
    title: { absolute: content.title },
    description,
    alternates: { canonical: URL_REGISTRY.migration.state(group, state) },
    robots: { index: true, follow: true },
    openGraph: { title: content.title, description, type: "article", images: [{ url: content.image.src, width: content.image.width, height: content.image.height, alt: content.image.alt }] },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { group, state } = await params;
  const page = load(group, state);
  if (!page) notFound();
  return <MigrationStatePage data={page.data} content={page.content} />;
}
