import Link from "./SafeLink";
import type { ReactNode } from "react";
import type { MigrationContent, MigrationSection, MigrationTable } from "../../data/migration-content/types";
import type { MigrationHubContent } from "../../data/migration-content/hubs";
import { US_STATES_DATA } from "../../data/us-states-data";
import { MIGRATION_GROUPS, dayOfYear, fillMigrationTokens, formatMonthDay, getGroupMigration, mainMigrant, migrationDate, migrationGroupInfo, type MigrationGroup, type MigrationSpecies, type StateMigration } from "../../lib/migration-data";
import { SITE, URL_REGISTRY } from "../../lib/url-registry";
import { getPublishedMigrationStates, isBirdProfilePublished, isMigrationStatePublished } from "../../lib/indexing";
import { isRetiredPath } from "../../lib/retired-paths";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "./Editorial";
import { TILES } from "./StateTileMap";

type Source = MigrationContent["sources"][number];
type Photo = MigrationContent["image"];

/** "2026-12-12" → "December 12, 2026". */
export function longDate(iso: string): string {
  return `${formatMonthDay(iso.slice(5))}, ${iso.slice(0, 4)}`;
}

/** Renders [n] citations and [text](/path) links; date tokens must already be filled. */
export function Copy({ text, sources }: { text: string; sources: Source[] }): ReactNode {
  return text.split(/(\[\d+\]|\[[^\]]+\]\(\/[^)]*\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    // The worker deletes links to retired pages together with their text, which would leave a hole in the sentence.
    if (link && isRetiredPath(link[2])) throw new Error(`copy links to retired page ${link[2]}`);
    if (link) return <Link key={i} href={link[2]}>{link[1]}</Link>;
    const cite = part.match(/^\[(\d+)\]$/);
    if (!cite) return part;
    const source = sources.find((s) => s.id === Number(cite[1]));
    if (!source) throw new Error(`citation [${cite[1]}] has no source`);
    return <sup key={i} className="cite"><a href={source.url} rel="noopener noreferrer" target="_blank" title={source.label} aria-label={`Source ${source.id}: ${source.label}`}>{source.id}</a></sup>;
  });
}

/** Copy as plain text, for JSON-LD that has to match what the page shows. */
export function plainCopy(text: string): string {
  return text.replace(/\s*\[\d+\]/g, "").replace(/\[([^\]]+)\]\(\/[^)]*\)/g, "$1");
}

export function References({ sources }: { sources: Source[] }) {
  return (
    <section className="loc-section loc-prose references" id="references" style={{ paddingBottom: "40px" }}>
      <div className="loc-section-header"><h2>References</h2></div>
      <div className="prose">
        <ol className="source-list">
          {sources.map((s) => (
            <li key={s.id} id={`source-${s.id}`}><a href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a>. Retrieved {longDate(s.accessed)}.</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CreditedPhoto({ image, priority = false }: { image: Photo; priority?: boolean }) {
  return (
    <figure className="state-hero-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />
      <figcaption>
        {image.caption} Photo: <a href={image.creditUrl} rel="noopener noreferrer" target="_blank">{image.credit}</a>,{" "}
        <a href={image.licenseUrl} rel="noopener noreferrer license" target="_blank">{image.license}</a>, via {image.provider}.
      </figcaption>
    </figure>
  );
}

// ─── Season curve ──────────────────────────────────────────────

const MONTH_LETTERS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_LENGTHS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
/** Categorical order; the first two pass the colour-blind separation check on white. */
const SERIES = ["#2e7d46", "#7a4fb5"];

/** Share of all bird records per day of the year, one line per species (two at most). */
export function SeasonCurve({ species, title, alt, caption, source }: { species: MigrationSpecies[]; title: string; alt: string; caption: string; source: StateMigration["source"] }) {
  const W = 760, H = 320, left = 46, right = 16, top = 46, bottom = 34;
  const shown = species.slice(0, SERIES.length);
  const peak = Math.max(...shown.flatMap((s) => s.daily ?? [])) * 1000;
  const step = [0.5, 1, 2, 5, 10, 20].find((s) => peak / s <= 5) ?? 50;
  const max = Math.ceil(peak / step) * step;
  const x = (day: number) => left + ((day - 1) / 364) * (W - left - right);
  const y = (perThousand: number) => H - bottom - (perThousand / max) * (H - top - bottom);
  const line = (s: MigrationSpecies) => (s.daily ?? []).map((v, i) => `${i ? "L" : "M"}${x(i + 1).toFixed(1)} ${y(v * 1000).toFixed(1)}`).join("");
  const months = MONTH_LENGTHS.map((length, m) => ({ length, start: MONTH_LENGTHS.slice(0, m).reduce((a, b) => a + b, 1) }));
  const main = shown[0];
  const marks = main.dates ? [
    { day: dayOfYear(main.dates.typicalArrival.median), text: `Arrive ${formatMonthDay(main.dates.typicalArrival.median, "short")}`, anchor: "end" as const },
    { day: dayOfYear(main.dates.nearlyGone.median), text: `Gone ${formatMonthDay(main.dates.nearlyGone.median, "short")}`, anchor: "start" as const },
  ] : [];
  return (
    <figure className="season-curve">
      <svg role="img" aria-label={alt} width={W} height={H} viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg">
        <title>{title}</title>
        {Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step).map((v) => (
          <g key={v}>
            <line x1={left} x2={W - right} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#9db3a3" : "#e3ece5"} strokeWidth="1" />
            <text x={left - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#5e7a65">{v}</text>
          </g>
        ))}
        {months.map(({ start, length }, m) => (
          <text key={m} x={x(start + length / 2)} y={H - 12} textAnchor="middle" fontSize="11" fill="#5e7a65">{MONTH_LETTERS[m]}</text>
        ))}
        {shown.length === 1 && <path d={`${line(main)}L${x(365)} ${y(0)}L${x(1)} ${y(0)}Z`} fill={SERIES[0]} fillOpacity="0.12" />}
        {marks.map((m) => (
          <g key={m.text}>
            <line x1={x(m.day)} x2={x(m.day)} y1={top - 12} y2={y(0)} stroke="#5e7a65" strokeWidth="1" strokeDasharray="3 3" />
            <text x={x(m.day) + (m.anchor === "end" ? -6 : 6)} y={top - 4} textAnchor={m.anchor} fontSize="12" fontWeight="600" fill="#1a2e1f">{m.text}</text>
          </g>
        ))}
        {shown.map((s, i) => <path key={s.slug} d={line(s)} fill="none" stroke={SERIES[i]} strokeWidth="2" strokeLinejoin="round" />)}
        {shown.length > 1 && shown.map((s, i) => (
          <g key={s.slug} transform={`translate(${left + i * 230} 14)`}>
            <line x1="0" x2="18" y1="0" y2="0" stroke={SERIES[i]} strokeWidth="3" />
            <text x="24" y="4" fontSize="12" fill="#1a2e1f">{s.commonName}</text>
          </g>
        ))}
        {/* Month-wide hover targets: the native tooltip gives the mean for the month. */}
        {months.map(({ start, length }, m) => (
          <rect key={m} x={x(start)} y={top} width={x(start + length) - x(start)} height={H - top - bottom} fill="transparent">
            <title>{`${MONTH_LETTERS[m]}: ${shown.map((s) => `${s.commonName} ${((s.daily ?? []).slice(start - 1, start - 1 + length).reduce((a, b) => a + b, 0) / length * 1000).toFixed(2)} per 1,000 bird records`).join("; ")}`}</title>
          </rect>
        ))}
      </svg>
      <figcaption>
        {caption} Chart: {SITE.brand}, from <a href={source.url} rel="noopener noreferrer" target="_blank">{source.name}</a> via GBIF,{" "}
        <a href={source.licenseUrl} rel="noopener noreferrer license" target="_blank">{source.license}</a>.
      </figcaption>
    </figure>
  );
}

// ─── Tables ────────────────────────────────────────────────────

/** Short dates for tables; "–" where the data gives no date for that cell. */
function cell(data: StateMigration, scope: string, field: string): string {
  const expression = [scope, field].filter(Boolean).join(".");
  if (field === "records") return fillMigrationTokens(data, `{${expression}}`);
  try { return formatMonthDay(migrationDate(data, expression), "short"); } catch { return "–"; }
}

function DateTable({ data, table, sources }: { data: StateMigration; table: MigrationTable; sources: Source[] }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption>{table.caption}</caption>
        <thead><tr><th scope="col">{table.rowHeader}</th>{table.columns.map(([label]) => <th scope="col" key={label}>{label}</th>)}<th scope="col">{table.noteHeader}</th></tr></thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.href ? <Link href={row.href} whenRetired="text">{row.label}</Link> : row.label}</th>
              {table.columns.map(([label, field]) => <td key={label}>{cell(data, row.scope, field)}</td>)}
              <td><Copy text={fillMigrationTokens(data, row.note)} sources={sources} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── State page ────────────────────────────────────────────────

function Section({ data, section, sources }: { data: StateMigration; section: MigrationSection; sources: Source[] }) {
  const fill = (text: string) => fillMigrationTokens(data, text);
  // A neighbour is only linked when its page exists (lib/indexing.ts).
  const table = section.table && { ...section.table, rows: section.table.rows.map((row) => {
    const slug = row.scope.startsWith("@") ? row.scope.slice(1) : null;
    return slug && isMigrationStatePublished(data.group as MigrationGroup, slug) ? { ...row, href: URL_REGISTRY.migration.state(data.group, slug) } : row;
  }) };
  return (
    <section className="loc-section loc-prose">
      <div className="loc-section-header"><h2>{fill(section.heading)}</h2></div>
      <div className="prose">
        {section.paragraphs.map((p, i) => <p key={i}><Copy text={fill(p)} sources={sources} /></p>)}
        {section.list && <ul className="prose-list">{section.list.map((item, i) => <li key={i}><Copy text={fill(item)} sources={sources} /></li>)}</ul>}
        {section.curve && <SeasonCurve species={section.curve.species.map((slug) => data.species.find((s) => s.slug === slug)!)} title={fill(section.curve.title)} alt={fill(section.curve.alt)} caption={fill(section.curve.caption)} source={data.source} />}
        {table && <DateTable data={data} table={table} sources={sources} />}
        {section.after?.map((p, i) => <p key={i}><Copy text={fill(p)} sources={sources} /></p>)}
      </div>
    </section>
  );
}

export function migrationJsonLd({ path, title, description, image, modified, crumbs, faq, sources, dataset }: { path: string; title: string; description: string; image: string; modified: string; crumbs: { name: string; path: string }[]; faq: { question: string; answer: string }[]; sources: Source[]; dataset?: { name: string; url: string; license: string } }): Record<string, unknown>[] {
  const organization = { "@type": "Organization", name: SITE.brand, url: SITE.origin };
  return [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE.origin}${c.path}` })),
    },
    {
      "@context": "https://schema.org", "@type": "Article", headline: title, description, mainEntityOfPage: `${SITE.origin}${path}`, image: `${SITE.origin}${image}`,
      dateModified: modified, author: organization, publisher: organization,
      citation: sources.map((s) => ({ "@type": "CreativeWork", name: s.label, url: s.url })),
      ...(dataset ? { isBasedOn: { "@type": "Dataset", name: dataset.name, url: dataset.url, license: dataset.license } } : {}),
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: plainCopy(f.answer) } })),
    },
  ];
}

export function Breadcrumbs({ crumbs }: { crumbs: { name: string; path: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {crumbs.slice(0, -1).map((c) => <span key={c.path}> › <Link href={c.path} whenRetired="text">{c.name}</Link></span>)}
      <span> › {crumbs[crumbs.length - 1].name}</span>
    </nav>
  );
}

export function FaqSection({ heading, faq, sources }: { heading: string; faq: { question: string; answer: string }[]; sources: Source[] }) {
  return (
    <section className="loc-section loc-prose" style={{ background: "var(--card)" }}>
      <div className="loc-section-header"><h2>{heading}</h2></div>
      <div className="prose">
        {faq.map((f) => (
          <div key={f.question} className="faq-item"><h3>{f.question}</h3><p><Copy text={f.answer} sources={sources} /></p></div>
        ))}
      </div>
    </section>
  );
}

const MAX_RELATED = 6;

/** Groups of site links under an article, six at most in each. A <nav>, so it is chrome rather than body copy. */
export function RelatedLinks({ groups }: { groups: { heading: string; links: { label: string; href: string }[] }[] }) {
  // Retired pages are left out here, before the limit, so they cannot use up a place.
  const shown = groups.map((g) => ({ ...g, links: g.links.filter((l) => !isRetiredPath(l.href)).slice(0, MAX_RELATED) })).filter((g) => g.links.length);
  return (
    <>
      {shown.map((g) => (
        <nav key={g.heading} className="loc-section related-links" aria-label={g.heading}>
          <p className="city-pills-label">{g.heading}</p>
          <div className="city-pills">{g.links.map((l) => <Link key={l.href} href={l.href} className="city-pill" style={{ textDecoration: "none" }}>{l.label}</Link>)}</div>
        </nav>
      ))}
    </>
  );
}

/** The published states closest to this one, by distance between state centers. Few published states share a border yet. */
function nearestPublished(group: MigrationGroup, stateSlug: string, count = 3) {
  const here = US_STATES_DATA.find((s) => s.slug === stateSlug)!;
  const distance = (s: { lat: number; lng: number }) => Math.hypot(s.lat - here.lat, (s.lng - here.lng) * Math.cos((here.lat * Math.PI) / 180));
  return getPublishedMigrationStates(group).filter((slug) => slug !== stateSlug).map((slug) => US_STATES_DATA.find((s) => s.slug === slug)!).sort((x, y) => distance(x) - distance(y)).slice(0, count);
}

export function MigrationStatePage({ data, content }: { data: StateMigration; content: MigrationContent }) {
  const group = data.group as MigrationGroup;
  const info = migrationGroupInfo(group);
  const fill = (text: string) => fillMigrationTokens(data, text);
  const path = URL_REGISTRY.migration.state(group, data.state);
  const crumbs = [{ name: "Migration Dates", path: URL_REGISTRY.migration.hub }, { name: info.label, path: URL_REGISTRY.migration.group(group) }, { name: data.stateName, path }];
  const faq = content.faq.map((f) => ({ question: fill(f.question), answer: fill(f.answer) }));
  const others = MIGRATION_GROUPS.filter((g) => g !== group && isMigrationStatePublished(g, data.state));
  return (
    <div className="site-shell">
      <Header />
      <main>
        <JsonLd blocks={migrationJsonLd({ path, title: content.title, description: fill(content.description), image: content.image.src, modified: data.retrievedAt, crumbs, faq, sources: content.sources, dataset: { name: data.source.name, url: data.source.url, license: data.source.licenseUrl } })} />
        <Breadcrumbs crumbs={crumbs} />
        <section className="location-hero">
          <h1>{content.h1}</h1>
          {content.intro.map((p, i) => <p key={i} className="lede"><Copy text={fill(p)} sources={content.sources} /></p>)}
          <dl className="location-stats migration-facts">
            {content.facts.map((f) => <div key={f.label} className="location-stat"><dt>{f.label}</dt><dd>{fill(f.value)}</dd></div>)}
          </dl>
          <CreditedPhoto image={content.image} priority />
          {others.length > 0 && <p className="lede">Also dated for {data.stateName}: {others.map((g, i) => <span key={g}>{i > 0 && ", "}<Link href={URL_REGISTRY.migration.state(g, data.state)}>{`${migrationGroupInfo(g).singular} arrival in ${data.stateName}`}</Link></span>)}.</p>}
        </section>
        {content.sections.map((section, i) => <Section key={i} data={data} section={section} sources={content.sources} />)}
        <FaqSection heading={content.faqHeading} faq={faq} sources={content.sources} />
        <References sources={content.sources} />
<RelatedLinks groups={[
          { heading: `Nearest states with ${info.singular} dates`, links: nearestPublished(group, data.state).map((s) => ({ label: `When ${info.plural} arrive in ${s.name}`, href: URL_REGISTRY.migration.state(group, s.slug) })) },
          { heading: `More for ${data.stateName} ${info.singular} watchers`, links: [
            { label: `${info.singular[0].toUpperCase()}${info.singular.slice(1)} arrival dates by state`, href: URL_REGISTRY.migration.group(group) },
            { label: "Bird migration dates", href: URL_REGISTRY.migration.hub },
            { label: `Birds in ${data.stateName}`, href: URL_REGISTRY.locations.state(data.state) },
            ...data.species.filter((s) => s.status === "migratory" && s.pattern === "spring" && isBirdProfilePublished(s.slug)).slice(0, 1).map((s) => ({ label: s.commonName, href: URL_REGISTRY.birds.detail(s.slug) })),
            ...info.crossLinks,
          ] },
        ]} />
      </main>
      <Footer />
    </div>
  );
}

// ─── National map and table ────────────────────────────────────

/** Sequential green, light (first to arrive) to dark (last). */
const ARRIVAL_STEPS = [
  { before: "03-16", label: "before March 16", fill: "#d3ecd9", ink: "#1a2e1f" },
  { before: "04-01", label: "March 16–31", fill: "#a9d6b5", ink: "#1a2e1f" },
  { before: "04-16", label: "April 1–15", fill: "#6fb583", ink: "#10241a" },
  { before: "05-01", label: "April 16–30", fill: "#2e7d46", ink: "#ffffff" },
  { before: "12-31", label: "May 1 or later", fill: "#174a29", ink: "#ffffff" },
];

export function ArrivalMap({ group }: { group: MigrationGroup }) {
  const info = migrationGroupInfo(group);
  const bySlug = new Map(getGroupMigration(group).map((d) => [d.state, d]));
  return (
    <figure className="arrival-map">
      <svg role="img" aria-label={info.mapAlt} width={760} height={520} viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg">
        <title>{`Typical ${info.singular} arrival date by state`}</title>
        {US_STATES_DATA.map((state) => {
          const [col, row] = TILES[state.abbr];
          const data = bySlug.get(state.slug);
          const main = data && mainMigrant(data);
          const step = main && ARRIVAL_STEPS.find((s) => main.dates.typicalArrival.median < s.before);
          const tx = (col - 1) * 63 + 2, ty = (row - 1) * 58 + 2;
          return (
            <g key={state.abbr} transform={`translate(${tx} ${ty})`}>
              <title>{main ? `${state.name}: ${main.commonName}, ${formatMonthDay(main.dates.typicalArrival.median)}` : `${state.name}: ${data?.species.length ? `${info.plural} present all year` : `no ${info.singular} records`}`}</title>
              <rect width="59" height="54" rx="6" fill={step?.fill ?? "#eef1ee"} stroke={step ? "none" : "#c3cdc5"} />
              <text x="29.5" y="23" textAnchor="middle" fontSize="13" fontWeight="700" fill={step?.ink ?? "#5e7a65"}>{state.abbr}</text>
              <text x="29.5" y="41" textAnchor="middle" fontSize="11" fill={step?.ink ?? "#5e7a65"}>{main ? formatMonthDay(main.dates.typicalArrival.median, "short") : data?.species.length ? "all year" : "none"}</text>
            </g>
          );
        })}
        {ARRIVAL_STEPS.map((s, i) => (
          <g key={s.label} transform={`translate(${2 + i * 150} 486)`}>
            <rect width="16" height="16" rx="3" fill={s.fill} />
            <text x="22" y="13" fontSize="12" fill="#1a2e1f">{s.label}</text>
          </g>
        ))}
      </svg>
      <figcaption>
        Median typical arrival, 2021–2025; grey states have {info.plural} through the winter or no records. Map: {SITE.brand}, from <a href="https://www.gbif.org/dataset/4fa7b334-ce0d-4e88-aaae-2e0c138d049e" rel="noopener noreferrer" target="_blank">EOD – eBird Observation Dataset</a> via GBIF,{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer license" target="_blank">CC BY 4.0</a>.
      </figcaption>
    </figure>
  );
}

/** Arrival and departure for every state. Hummingbird feeders have their own two columns; orioles, which often come as a pair of species, have the second one. */
export function NationalTable({ group }: { group: MigrationGroup }) {
  const info = migrationGroupInfo(group);
  const names = (data: StateMigration) => data.species.filter((s) => s.status === "year-round").slice(0, 2).map((s) => s.commonName).join(", ");
  const rows = [...getGroupMigration(group)].sort((a, b) => a.stateName.localeCompare(b.stateName));
  const feeders = group === "hummingbirds";
  const short = (name: string) => name.replace(info.nameSuffix, "");
  const columns = feeders ? ["State", "Main migrant", "Typical arrival", "Range", "Nearly gone", "Feeder out", "Feeder in"] : ["State", "Main oriole", "Arrives", "Nearly gone", "Second oriole, arrival"];
  return (
    <div className="table-scroll">
      <table className="data-table">
        <caption>{feeders ? "Median dates over 2021–2025, with the five-year range of arrival dates" : "Orioles by state: five-year median dates for the most reported species, then the runner-up"}</caption>
        <thead><tr>{columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((data) => {
            const main = mainMigrant(data);
            const name = isMigrationStatePublished(group, data.state) ? <Link href={URL_REGISTRY.migration.state(group, data.state)}>{data.stateName}</Link> : data.stateName;
            if (!main) return <tr key={data.state}><th scope="row">{name}</th><td colSpan={columns.length - 1}>{data.species.length ? `Year-round: ${names(data)}` : `Too few ${info.singular} records`}</td></tr>;
            const d = main.dates;
            const second = data.species.find((s) => s.status === "migratory" && s.slug !== main.slug && s.dates?.typicalArrival);
            return (
              <tr key={data.state}>
                <th scope="row">{name}</th><td>{short(main.commonName)}</td>
                <td>{formatMonthDay(d.typicalArrival.median, "short")}</td>
                {feeders && <td>{formatMonthDay(d.typicalArrival.earliest, "short")}–{formatMonthDay(d.typicalArrival.latest, "short")}</td>}
                <td>{formatMonthDay(d.nearlyGone.median, "short")}</td>
                {feeders ? <><td>{formatMonthDay(main.feeder.putOut, "short")}</td><td>{formatMonthDay(main.feeder.takeDown, "short")}</td></> : <td>{second ? `${short(second.commonName)}, ${formatMonthDay(second.dates!.typicalArrival.median, "short")}` : "–"}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Shared layout of /migration and /migration/[group]; `slots` fills the figures and tables. */
export function MigrationHubPage({ content, path, crumbs, modified, slots, related }: { content: MigrationHubContent; path: string; crumbs: { name: string; path: string }[]; modified: string; slots: Record<string, ReactNode>; related: { label: string; href: string }[] }) {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <JsonLd blocks={migrationJsonLd({ path, title: content.title, description: content.description, image: content.image.src, modified, crumbs, faq: content.faq, sources: content.sources, dataset: { name: "EOD – eBird Observation Dataset", url: "https://www.gbif.org/dataset/4fa7b334-ce0d-4e88-aaae-2e0c138d049e", license: "https://creativecommons.org/licenses/by/4.0/" } })} />
        <Breadcrumbs crumbs={crumbs} />
        <section className="location-hero">
          <h1>{content.h1}</h1>
          {content.intro.map((p, i) => <p key={i} className="lede"><Copy text={p} sources={content.sources} /></p>)}
          <CreditedPhoto image={content.image} priority />
        </section>
        {content.sections.map((section) => {
          const List = section.ordered ? "ol" : "ul";
          return (
            <section key={section.heading} className="loc-section loc-prose">
              <div className="loc-section-header"><h2>{section.heading}</h2></div>
              <div className="prose prose-wide">
                {section.paragraphs.map((p, i) => <p key={i}><Copy text={p} sources={content.sources} /></p>)}
                {section.list && <List className="prose-list">{section.list.map((item, i) => <li key={i}><Copy text={item} sources={content.sources} /></li>)}</List>}
                {section.slot && slots[section.slot]}
                {section.after?.map((p, i) => <p key={i}><Copy text={p} sources={content.sources} /></p>)}
              </div>
            </section>
          );
        })}
        <FaqSection heading={content.faqHeading} faq={content.faq} sources={content.sources} />
        <References sources={content.sources} />
        <RelatedLinks groups={[{ heading: "Related guides", links: related }]} />
      </main>
      <Footer />
    </div>
  );
}
