import type { Metadata } from "next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Breadcrumbs } from "../components/Migration";
import { JsonLd } from "../components/Editorial";
import groupImages from "../../data/group-images.json";
import topicImages from "../../data/topic-images.json";
import articleImages from "../../data/article-images.json";
import inatImages from "../../data/inat-images.json";
import { getStateContent } from "../../data/state-content";
import { US_STATES_DATA } from "../../data/us-states-data";
import { SITE, URL_REGISTRY } from "../../lib/url-registry";

const path = URL_REGISTRY.imageCredits;
const title = "Image Credits: Photographers and Licenses on This Site";
const description = "Image credits for every photograph on AttractBirds.app: who took it, the license it is shared under, where the original lives, and which charts are our own work.";
// A legal notice, not a landing page: kept out of the index and the sitemap.
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: path }, robots: { index: false, follow: true }, openGraph: { title, description } };

type Credit = { src: string; subject: string; credit: string; creditUrl: string; license: string; licenseUrl: string };
const readable = (key: string) => { const text = key.replaceAll("-", " "); return text[0].toUpperCase() + text.slice(1); };

const groups: { heading: string; note: string; items: Credit[] }[] = [
  { heading: "Birds photographed in the state they illustrate", note: "From research-grade iNaturalist observations, resized and converted to WebP.", items: Object.values(inatImages).map((i) => ({ ...i, subject: i.title })) },
  { heading: "Foods", note: "From Wikimedia Commons, resized and converted to WebP.", items: Object.values(articleImages).map((i) => ({ ...i, subject: i.title })) },
  { heading: "Bird species photos", note: "From Wikimedia Commons, resized and converted to WebP.", items: Object.values(groupImages).map((i) => ({ ...i, subject: i.species })) },
  { heading: "State guide photos", note: "From Wikimedia Commons, resized and converted to WebP.", items: US_STATES_DATA.flatMap((s) => { const hero = getStateContent(s.slug)?.hero; return hero ? [{ ...hero, subject: `${s.name} guide` }] : []; }) },
  { heading: "Feeders, plants and yard photos", note: "From Wikimedia Commons, resized and converted to WebP.", items: Object.entries(topicImages).map(([key, i]) => ({ ...i, subject: readable(key) })) },
];

export default function ImageCredits() {
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <div className="site-shell">
      <Header />
      <main>
        <JsonLd blocks={[{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.origin }, { "@type": "ListItem", position: 2, name: "Image credits", item: `${SITE.origin}${path}` }] }]} />
        <Breadcrumbs crumbs={[{ name: "Image credits", path }]} />
        <section className="location-hero">
          <h1>Image credits</h1>
          <p className="lede">The {total} photographs on this site were shared by their makers under open licenses that allow commercial use. Each is credited where it appears and again here, with a link to the original and its license. Photos under a ShareAlike license stay under that license in the resized form we use.</p>
          <p className="lede">Season curves, arrival maps and other charts are drawn by {SITE.brand} from open data; the data source is named under each one.</p>
        </section>
        {groups.map((g) => (
          <section className="loc-section" key={g.heading}>
            <div className="loc-section-header"><h2>{g.heading}</h2><p>{g.note}</p></div>
            <ul className="credit-grid">
              {g.items.map((i) => (
                <li key={i.src}><strong>{i.subject}</strong><br /><a href={i.creditUrl} rel="noopener noreferrer" target="_blank">{i.credit}</a>, <a href={i.licenseUrl} rel="noopener noreferrer license" target="_blank">{i.license}</a></li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
