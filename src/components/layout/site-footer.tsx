import { ExternalLink } from "@/components/ui/external-link";
import { profile, profileLinks } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner shell">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <div className="site-footer-links">
          {profileLinks.map((link) => (
            <ExternalLink href={link.href} key={link.label}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
