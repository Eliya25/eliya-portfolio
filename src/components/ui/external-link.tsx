import type { ReactNode } from "react";

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

/**
 * A link that opens in a new tab. The arrow shows sighted users that the link
 * leaves the site; the visually hidden text tells screen reader users that a
 * new tab will open, which they cannot otherwise tell.
 */
export function ExternalLink({ href, className, children }: ExternalLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
