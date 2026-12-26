import type { Metadata } from "next";
import Link from "../components/SafeLink";
import { EditorialPage, editorialMetadata } from "../components/Editorial";
import { FeederLinks } from "../components/FeederLinks";
import { miscEditorial } from "../../data/editorial/misc";
import { feederFoods } from "../../data/pilot-feeders";
import { pilotBirds } from "../../data/pilot-birds";
import { birdFoodArticles, foodArticles } from "../../data/articles";
import { getPublishedFoods, getPublishedFoodsForBirds } from "../../lib/indexing";
import { URL_REGISTRY } from "../../lib/url-registry";

const content = miscEditorial["/bird-food"];
export const metadata: Metadata = editorialMetadata(content);

export default function BirdFood() {
  const foods = getPublishedFoods(), pairs = getPublishedFoodsForBirds();
  return (
    <EditorialPage content={content} eyebrow="Food and feeder matching guide" breadcrumbs={[{ name: "Bird feed", path: content.path }]}>
      <section className="loc-section">
        <div className="loc-section-header"><h2>Bird feed guides by food</h2></div>
        <div className="chip-list">
          {Object.entries(feederFoods).map(([slug, x]) => <Link href={`/feeders/for/${slug}`} key={slug}>{x.name} →</Link>)}
        </div>
      </section>
      <section className="loc-section">
        <div className="loc-section-header"><h2>Bird feed by bird</h2></div>
        <div className="chip-list">
          {pilotBirds.map((b) => <Link href={`/feeders/for/${b.slug}`} key={b.slug}>{b.commonName} →</Link>)}
        </div>
      </section>
      {foods.length > 0 && (
        <section className="loc-section loc-prose">
          <div className="loc-section-header"><h2>Can birds eat it? Foods from your kitchen</h2></div>
          <div className="prose prose-wide">
            <div className="table-scroll">
              <table className="data-table data-table-prose">
                <caption>Each answer links to its page, with sources and how to serve the food</caption>
                <thead><tr><th scope="col">Food</th><th scope="col">Answer</th><th scope="col">In a sentence</th><th scope="col">Bird by bird</th></tr></thead>
                <tbody>
                  {foods.map((food) => {
                    const a = foodArticles[food];
                    return (
                      <tr key={food}>
                        <th scope="row"><Link href={URL_REGISTRY.foods.detail(food)}>{`Can birds eat ${a.food}?`}</Link></th>
                        <td>{a.verdict.answer}</td><td>{a.verdict.summary}</td>
                        <td>{pairs.filter((p) => p.food === food).map((p, i) => <span key={p.bird}>{i > 0 && ", "}<Link href={URL_REGISTRY.foods.forBird(food, p.bird)}>{`${a.food} for ${birdFoodArticles[`${food}/${p.bird}`].bird!.plural}`}</Link></span>)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <FeederLinks exclude={[content.path, "/feeders/for/black-oil-sunflower"]} />
    </EditorialPage>
  );
}
