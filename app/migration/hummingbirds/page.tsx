import type { Metadata } from "next";
import { ArrivalMap, MigrationHubPage, NationalTable } from "../../components/Migration";
import { hummingbirdHub } from "../../../data/migration-content/hubs";
import { getGroupMigration } from "../../../lib/migration-data";
import { URL_REGISTRY } from "../../../lib/url-registry";

const path = URL_REGISTRY.migration.group("hummingbirds");
const { title, description, image } = hummingbirdHub;
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: path }, robots: { index: true, follow: true }, openGraph: { title, description, type: "article", images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } };

export default function Page() {
  return (
    <MigrationHubPage
      content={hummingbirdHub}
      path={path}
      crumbs={[{ name: "Migration Dates", path: URL_REGISTRY.migration.hub }, { name: "Hummingbirds", path }]}
      modified={getGroupMigration("hummingbirds").map((d) => d.retrievedAt).sort().pop()!}
      slots={{ map: <ArrivalMap group="hummingbirds" />, table: <NationalTable group="hummingbirds" /> }}
      related={[{ label: "Bird migration dates", href: URL_REGISTRY.migration.hub }, { label: "Nectar calculator", href: URL_REGISTRY.tools.nectarCalculator }, { label: "Hummingbird feeders", href: URL_REGISTRY.feeders.detail("hummingbird-feeder") }, { label: "Ruby-throated Hummingbird profile", href: URL_REGISTRY.birds.detail("ruby-throated-hummingbird") }, { label: "How to attract Ruby-throated Hummingbirds", href: URL_REGISTRY.howTo.species("ruby-throated-hummingbird") }, { label: "Nectar plants for birds", href: "/plants/nectar-plants" }]}
    />
  );
}
