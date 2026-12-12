import type { Metadata } from "next";
import { ArrivalMap, MigrationHubPage, NationalTable } from "../../components/Migration";
import { oriolesHub } from "../../../data/migration-content/oriole-hub";
import { getGroupMigration } from "../../../lib/migration-data";
import { URL_REGISTRY } from "../../../lib/url-registry";

const path = URL_REGISTRY.migration.group("orioles");
const { title, description, image } = oriolesHub;
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: path }, robots: { index: true, follow: true }, openGraph: { title, description, type: "article", images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } };

export default function Page() {
  return (
    <MigrationHubPage
      content={oriolesHub}
      path={path}
      crumbs={[{ name: "Migration Dates", path: URL_REGISTRY.migration.hub }, { name: "Orioles", path }]}
      modified={getGroupMigration("orioles").map((d) => d.retrievedAt).sort().pop()!}
      slots={{ map: <ArrivalMap group="orioles" />, table: <NationalTable group="orioles" /> }}
      related={[{ label: "Baltimore Oriole profile", href: URL_REGISTRY.birds.detail("baltimore-oriole") }, { label: "Orchard Oriole profile", href: URL_REGISTRY.birds.detail("orchard-oriole") }, { label: "How to attract Baltimore Orioles", href: URL_REGISTRY.howTo.species("baltimore-oriole") }, { label: "Hummingbird arrival dates", href: URL_REGISTRY.migration.group("hummingbirds") }, { label: "Berry plants for birds", href: "/plants/berry-producing-plants" }]}
    />
  );
}
