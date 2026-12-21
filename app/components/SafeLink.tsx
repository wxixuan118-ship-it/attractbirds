import type { ComponentProps } from "react";
import { isLiveHref } from "../../lib/retired-paths";

type SafeLinkProps = ComponentProps<"a"> & {
  href: string;
  /** What a link to a retired page leaves behind: nothing (cards, chips) or its text (sentences, headings, breadcrumbs). */
  whenRetired?: "hide" | "text";
};

/**
 * The site's internal link; use it instead of next/link.
 *
 * It never renders an anchor to a retired page, so the HTML, the RSC payload and the hydrated page agree. It is a plain
 * anchor on purpose: in the production build of vinext 1.0.0-beta.2, next/link throws on prefetch and on click
 * ("e is not a function"), and the click goes nowhere.
 */
export default function SafeLink({ href, whenRetired = "hide", children, ...rest }: SafeLinkProps) {
  if (!isLiveHref(href)) return whenRetired === "text" ? <>{children}</> : null;
  return <a href={href} {...rest}>{children}</a>;
}
