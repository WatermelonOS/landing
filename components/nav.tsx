import { NAV, REPO } from "@/lib/site";
import { ThemeToggle } from "./effects";
import { Logo } from "./agent-logo";
import { Mark } from "./marks";

export function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#" className="brand" aria-label="Watermelon home">
          <Logo size={30} />
          <span>Watermelon</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-end">
          <a className="icon-btn" href={REPO} target="_blank" rel="noreferrer" aria-label="Watermelon on GitHub">
            <Mark name="github" size={16} />
          </a>
          <ThemeToggle />
          <a className="btn btn-ink btn-sm" href="#download">
            Download
          </a>
        </div>
      </div>
    </header>
  );
}
