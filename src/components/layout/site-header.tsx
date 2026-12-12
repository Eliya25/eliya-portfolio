import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { profile } from "@/lib/profile";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner shell">
        <div className="site-identity">
          <Link className="site-name" href="/">
            {profile.name}
          </Link>
          <span className="site-role">{profile.role}</span>
        </div>
        <nav className="header-actions" aria-label="Primary navigation">
          <Link className="site-nav-link" href="/projects">
            Projects
          </Link>
          <Link className="site-nav-link" href="/about">
            About
          </Link>
          <a
            className="site-nav-link header-github"
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
