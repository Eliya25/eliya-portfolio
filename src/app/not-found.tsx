import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="status-page shell" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="page-title">
        This page does not exist.
      </h1>
      <p className="page-intro">
        Nothing lives at this address. It may have moved, or the link may have a
        typo.
      </p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </section>
  );
}
