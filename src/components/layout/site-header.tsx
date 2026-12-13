import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ExternalLink } from "@/components/ui/external-link";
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
          <ExternalLink
            className="site-nav-link header-github"
            href={profile.githubUrl}
          >
            GitHub
          </ExternalLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
