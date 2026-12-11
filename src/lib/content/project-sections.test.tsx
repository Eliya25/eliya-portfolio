import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  addSectionIds,
  extractProjectSections,
  slugifySectionTitle,
} from "./project-sections";

describe("project sections", () => {
  it("extracts level-two headings in source order", () => {
    expect(
      extractProjectSections(
        "## Overview\n\nBody\n\n### Detail\n\n## Testing and CI\n",
      ),
    ).toEqual([
      { id: "overview", title: "Overview" },
      { id: "testing-and-ci", title: "Testing and CI" },
    ]);
  });

  it("creates stable anchor ids", () => {
    expect(slugifySectionTitle("TMDB enrichment & fault isolation")).toBe(
      "tmdb-enrichment-fault-isolation",
    );
  });

  it("drops diacritics instead of splitting words on them", () => {
    expect(slugifySectionTitle("Lumière overview")).toBe("lumiere-overview");
  });

  it("reduces inline formatting to its text", () => {
    expect(
      extractProjectSections("## The `X-Cache` header and **caching**\n"),
    ).toEqual([
      {
        id: "the-x-cache-header-and-caching",
        title: "The X-Cache header and caching",
      },
    ]);
  });

  it("ignores heading syntax inside code blocks", () => {
    expect(
      extractProjectSections("## Overview\n\n```md\n## Not a section\n```\n"),
    ).toEqual([{ id: "overview", title: "Overview" }]);
  });

  it("rejects headings that would create duplicate ids", () => {
    expect(() =>
      extractProjectSections("## Request flow\n\n## Request-flow\n"),
    ).toThrow(/unique, non-empty IDs/);
  });

  it("renders the same heading ids that the table of contents links to", async () => {
    const source = "## The `X-Cache` header\n\nBody\n\n## Lumière overview\n";
    const { default: Content } = await evaluate(source, {
      ...runtime,
      remarkPlugins: [addSectionIds],
    });
    const html = renderToStaticMarkup(<Content />);

    for (const { id } of extractProjectSections(source)) {
      expect(html).toContain(`<h2 id="${id}">`);
    }
  });
});
