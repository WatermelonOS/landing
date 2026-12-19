import { allPosts, groupPosts } from "@/lib/posts";
import { NAV, REPO } from "@/lib/site";
import { ThemeToggle } from "./effects";
import { Logo } from "./agent-logo";
import { HowMenu } from "./how-menu";
import { Mark } from "./marks";

/** `solid` keeps the floating glass bar on pages with no hero behind it. */
export async function Nav({ solid = false }: { solid?: boolean }) {
  const groups = groupPosts(await allPosts()).map((g) => ({
    group: g.group,
    posts: g.posts.map(({ slug, title, summary }) => ({ slug, title, summary })),
  }));
  return (
    <header className={solid ? "nav solid" : "nav"}>
      <div className="nav-in">
        <a href="/" className="brand" aria-label="Watermelon home">
          <Logo size={30} />
          <span>Watermelon</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {NAV.map(([href, label]) =>
            href === "#how" ? (
              <HowMenu key={href} groups={groups} />
            ) : (
              <a key={href} href={`/${href}`}>
                {label}
              </a>
            ),
          )}
        </nav>
        <div className="nav-end">
          <a className="how-mobile" href="/how-it-works">
            How it works
          </a>
          <a className="icon-btn" href={REPO} target="_blank" rel="noreferrer" aria-label="Watermelon on GitHub">
            <Mark name="github" size={16} />
          </a>
          <ThemeToggle />
          <a className="btn btn-ink btn-sm" href="/#download">
            Download
          </a>
        </div>
      </div>
    </header>
  );
}
