import { describe, expect, it } from "vitest";

import type { Project } from "./content/project-schema";
import {
  createPersonStructuredData,
  createProjectStructuredData,
  createWebsiteStructuredData,
} from "./structured-data";

const project: Project = {
  slug: "example",
  title: "Example",
  shortDescription: "A short description.",
  problemSummary: "A problem summary.",
  publishedAt: "2026-08-27",
  featured: false,
  technologies: ["TypeScript", "PostgreSQL"],
  coverImage: {
    src: "/images/projects/example/cover.jpg",
    alt: "Cover",
    width: 1200,
    height: 630,
  },
  seo: { description: "An example case study." },
};

describe("structured data", () => {
  it("describes the portfolio owner with absolute profile links", () => {
    expect(createPersonStructuredData()).toMatchObject({
      "@type": "Person",
      "@id": "https://eliya-portfolio.vercel.app/#person",
      name: "Eliya Cohen",
      sameAs: ["https://github.com/Eliya25"],
    });
  });

  it("links the website to its author", () => {
    expect(createWebsiteStructuredData()).toMatchObject({
      "@type": "WebSite",
      author: { "@id": "https://eliya-portfolio.vercel.app/#person" },
    });
  });

  it("describes a case study with absolute URLs and dates", () => {
    expect(createProjectStructuredData(project)).toEqual({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Example",
      description: "An example case study.",
      url: "https://eliya-portfolio.vercel.app/projects/example",
      mainEntityOfPage: "https://eliya-portfolio.vercel.app/projects/example",
      datePublished: "2026-08-27",
      dateModified: "2026-08-27",
      author: { "@id": "https://eliya-portfolio.vercel.app/#person" },
      isPartOf: { "@id": "https://eliya-portfolio.vercel.app/#website" },
      keywords: "TypeScript, PostgreSQL",
      image:
        "https://eliya-portfolio.vercel.app/images/projects/example/cover.jpg",
    });
  });
});
