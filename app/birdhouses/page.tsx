import type { Metadata } from "next";
import { ArticlePage, articleMetadata } from "../components/Article";
import { HoleSizes, SizeChart } from "../components/BirdhousePlan";
import { birdhouseHub } from "../../data/articles/birdhouse-hub";
import { URL_REGISTRY } from "../../lib/url-registry";

const path = URL_REGISTRY.birdhouses.hub;
export const metadata: Metadata = articleMetadata(birdhouseHub, path);

export default function Page() {
  return (
    <ArticlePage
      content={birdhouseHub}
      path={path}
      crumbs={[{ name: "Birdhouses", path }]}
      slots={{ chart: <SizeChart />, holes: <HoleSizes keyword={birdhouseHub.keyword} /> }}
      related={[{ heading: "Nesting birds in your yard", links: [
        { label: "Attract birds to a birdhouse", href: URL_REGISTRY.howTo.guide("birds-to-a-birdhouse") },
        { label: "How to attract bluebirds", href: "/how-to-attract/bluebirds" },
        { label: "Plants birds nest in", href: "/plants/nesting-plants" },
        { label: "Bird profiles", href: URL_REGISTRY.birds.hub },
      ] }]}
    />
  );
}
