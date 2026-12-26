import { SITE } from "../../lib/url-registry";
import { SITE_SECTIONS } from "../../lib/site-structure";
import Link from "./SafeLink";
import { MenuBehavior } from "./MenuBehavior";

const Chevron = () => <svg className="nav-chevron" width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2 3.5 3 3 3-3" /></svg>;

/** One menu section: a plain link, or a native disclosure that works without JavaScript. `name` makes siblings exclusive. */
function Sections({ name }: { name: string }) {
  return SITE_SECTIONS.map((section) => section.groups.length === 0 ? (
    <a href={section.href} className="nav-link" key={section.label}>{section.label}</a>
  ) : (
    <details className="nav-group" name={name} key={section.label}>
      <summary className="nav-link">{section.label}<Chevron /></summary>
      <div className="nav-dropdown">
        {section.groups.map((group) => (
          <div className="nav-column" key={group.heading}>
            <p>{group.heading}</p>
            <ul>{group.links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
        ))}
      </div>
    </details>
  ));
}

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2C6.5 2 3 6 3 10c0 2.5 1.5 4.5 3.5 5.5L4 22l4-2 2 2 2-2 2 2 4-2-2.5-6.5C17.5 14.5 19 12.5 19 10c0-4-3.5-8-7-8z"/><circle cx="9" cy="9" r="1" fill="currentColor" stroke="none"/></svg>
        </span>
        <span>{SITE.brand}</span>
      </Link>

      <nav className="main-nav" aria-label="Primary navigation"><Sections name="main-nav" /></nav>

      <div className="header-right">
        <Link className="header-cta" href="/#planner">Plan My Yard</Link>
        <details className="mobile-nav">
          <summary className="nav-burger" aria-label="Menu"><span /><span /><span /></summary>
          <nav className="mobile-menu" aria-label="Mobile navigation">
            <Sections name="mobile-nav" />
            <Link className="header-cta mobile-cta" href="/#planner">Plan My Yard →</Link>
          </nav>
        </details>
      </div>
      <MenuBehavior />
    </header>
  );
}
