import Link from "./SafeLink";
import { isLiveHref } from "../../lib/retired-paths";
import type { FoodArticle } from "../../data/articles/types";
import { birdFoodArticles, foodArticles } from "../../data/articles";
import { FOOD_BIRD_PHOTOS } from "../../data/articles/food-birds";
import { getPublishedFoodsForBirds, isBirdProfilePublished, isFoodPublished } from "../../lib/indexing";
import { URL_REGISTRY } from "../../lib/url-registry";
import { ArticlePage } from "./Article";
import { Copy } from "./Migration";

const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

/** The verdict with the strength of its evidence, so nobody mistakes general advice for a study of the species. */
function VerdictTable({ article }: { article: FoodArticle }) {
  const { verdict, sources } = article;
  const cite = verdict.sourceIds.map((id) => `[${id}]`).join("");
  const rows: [string, string][] = [["Answer", `${verdict.summary} ${cite}`], ["How to serve it", verdict.preparation], ["How much", verdict.amount], ["Evidence", verdict.evidence]];
  return (
    <div className="table-scroll">
      <table className="data-table data-table-prose">
        <caption>{capital(article.food)} {article.bird ? `for ${article.bird.plural}` : "for wild birds"}</caption>
        <tbody>{rows.map(([label, text]) => <tr key={label}><th scope="row">{label}</th><td><Copy text={text} sources={sources} /></td></tr>)}</tbody>
      </table>
    </div>
  );
}

/** Body links to the food's bird pages and to related foods (only pages that exist). */
function MoreAnswers({ article }: { article: FoodArticle }) {
  const pairs = getPublishedFoodsForBirds();
  const same = article.bird
    ? pairs.filter((p) => p.bird === article.bird!.slug && p.food !== article.foodSlug)
    : pairs.filter((p) => p.food === article.foodSlug);
  const siblings = article.bird ? pairs.filter((p) => p.food === article.foodSlug && p.bird !== article.bird!.slug) : [];
  const pairLinks = [...same, ...siblings].slice(0, 6).map(({ food, bird }) => ({ href: URL_REGISTRY.foods.forBird(food, bird), label: `Can ${birdFoodArticles[`${food}/${bird}`].bird!.plural} eat ${foodArticles[food].food}?` }));
  const foods = article.relatedFoods.filter((f) => f !== article.foodSlug && isFoodPublished(f)).slice(0, 6).map((f) => ({ href: URL_REGISTRY.foods.detail(f), label: `Can birds eat ${foodArticles[f].food}?` }));
  const links = [...pairLinks, ...foods];
  if (!links.length) return null;
  return (
    <section className="loc-section loc-prose">
      <div className="loc-section-header"><h2>{article.bird ? `Other foods and ${article.bird.plural}` : `${capital(article.food)} and other foods, bird by bird`}</h2></div>
      <div className="prose"><ul className="prose-list">{links.filter((l) => isLiveHref(l.href)).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>
    </section>
  );
}

export function FoodArticlePage({ article }: { article: FoodArticle }) {
  const { food, foodSlug, bird, verdict } = article;
  const foodPath = URL_REGISTRY.foods.detail(foodSlug);
  const path = bird ? URL_REGISTRY.foods.forBird(foodSlug, bird.slug) : foodPath;
  const crumbs = [{ name: "Bird food", path: URL_REGISTRY.birdFood }, { name: capital(food), path: foodPath }, ...(bird ? [{ name: capital(bird.plural), path }] : [])];
  return (
    <ArticlePage
      content={article}
      path={path}
      crumbs={crumbs}
      facts={[{ label: "Short answer", value: verdict.answer }, { label: "Evidence", value: verdict.evidence }]}
      slots={{ verdict: <VerdictTable article={article} /> }}
      secondPhoto={bird ? { ...foodArticles[foodSlug].image, alt: foodArticles[foodSlug].image.caption.replace(/\.$/, "") } : FOOD_BIRD_PHOTOS[foodSlug]}
      related={[{ heading: "Feeding birds well", links: [
        ...(bird && isBirdProfilePublished(bird.slug) ? [{ label: `${capital(bird.plural)}: profile and favorite foods`, href: URL_REGISTRY.birds.detail(bird.slug) }] : []),
        { label: "Bird feed guide", href: URL_REGISTRY.birdFood },
        { label: "Bird feeder calculator", href: URL_REGISTRY.tools.feederCalculator },
        { label: "No birds at your feeder?", href: URL_REGISTRY.birdProblems.noBirdsAtFeeder },
      ] }]}
    >
      <MoreAnswers article={article} />
    </ArticlePage>
  );
}
