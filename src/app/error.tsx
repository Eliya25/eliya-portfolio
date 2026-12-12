"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="status-page shell" aria-labelledby="error-title">
      <h1 id="error-title" className="page-title">
        Something went wrong.
      </h1>
      <p className="page-intro">
        The page failed to load. Trying again usually fixes it.
      </p>
      <button className="button" type="button" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
