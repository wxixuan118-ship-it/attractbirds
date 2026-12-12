import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleMetadata } from "../../components/Article";
import { FoodArticlePage } from "../../components/FoodArticle";
import { foodArticles } from "../../../data/articles";
import { getPublishedFoods, isFoodPublished } from "../../../lib/indexing";
import { URL_REGISTRY } from "../../../lib/url-registry";

type Params = Promise<{ food: string }>;

export function generateStaticParams() { return getPublishedFoods().map((food) => ({ food })); }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { food } = await params;
  return isFoodPublished(food) ? articleMetadata(foodArticles[food], URL_REGISTRY.foods.detail(food)) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { food } = await params;
  if (!isFoodPublished(food)) notFound();
  return <FoodArticlePage article={foodArticles[food]} />;
}
