import type { Metadata } from "next";
import Link from "../components/SafeLink";
import { MigrationHubPage, SeasonCurve } from "../components/Migration";
import { migrationHub } from "../../data/migration-content/hubs";
import { getPublishedMigrationStates } from "../../lib/indexing";
import { MIGRATION_GROUPS, getStateMigration, mainMigrant, migrationGroupInfo } from "../../lib/migration-data";
import { URL_REGISTRY } from "../../lib/url-registry";

const path = URL_REGISTRY.migration.hub;
const { title, description, image } = migrationHub;
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: path }, robots: { index: true, follow: true }, openGraph: { title, description, type: "article", images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] } };

export default function Page() {
  const georgia = getStateMigration("hummingbirds", "georgia")!;
  const michigan = getStateMigration("hummingbirds", "michigan")!;
  const series = [georgia, michigan].map((data) => ({ ...mainMigrant(data)!, slug: data.state, commonName: data.stateName, dates: undefined }));
  return (
    <MigrationHubPage
      content={migrationHub}
      path={path}
      crumbs={[{ name: "Migration Dates", path }]}
      modified={georgia.retrievedAt}
      slots={{
        states: (
          <>
            {MIGRATION_GROUPS.map((group) => (
              <ul className="prose-list city-columns" key={group}>{getPublishedMigrationStates(group).map((slug) => <li key={slug}><Link href={URL_REGISTRY.migration.state(group, slug)}>When {migrationGroupInfo(group).plural} arrive in {getStateMigration(group, slug)!.stateName}</Link></li>)}</ul>
            ))}
          </>
        ),
        curve: <SeasonCurve species={series} title="Ruby-throated Hummingbird in Georgia and Michigan" alt="Two curves comparing bird migration dates: Ruby-throated Hummingbirds rise in mid-March in Georgia and at the end of April in Michigan, and both peak in late August" caption="Ruby-throated Hummingbird records per 1,000 bird records, 7-day mean, 2021–2025." source={georgia.source} />,
      }}
      related={[{ label: "Hummingbird dates by state", href: URL_REGISTRY.migration.group("hummingbirds") }, { label: "Oriole dates by state", href: URL_REGISTRY.migration.group("orioles") }, { label: "Birds by state", href: URL_REGISTRY.locations.hub }, { label: "Birds by season", href: URL_REGISTRY.seasonal.hub }, { label: "Bird encyclopedia", href: URL_REGISTRY.birds.hub }]}
    />
  );
}
