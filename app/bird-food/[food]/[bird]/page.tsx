import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleMetadata } from "../../../components/Article";
import { FoodArticlePage } from "../../../components/FoodArticle";
import { birdFoodArticles } from "../../../../data/articles";
import { getPublishedFoodsForBirds, isFoodForBirdPublished } from "../../../../lib/indexing";
import { URL_REGISTRY } from "../../../../lib/url-registry";

type Params = Promise<{ food: string; bird: string }>;

export function generateStaticParams() { return getPublishedFoodsForBirds(); }

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { food, bird } = await params;
  return isFoodForBirdPublished(food, bird) ? articleMetadata(birdFoodArticles[`${food}/${bird}`], URL_REGISTRY.foods.forBird(food, bird)) : {};
}

export default async function Page({ params }: { params: Params }) {
  const { food, bird } = await params;
  if (!isFoodForBirdPublished(food, bird)) notFound();
  return <FoodArticlePage article={birdFoodArticles[`${food}/${bird}`]} />;
}
