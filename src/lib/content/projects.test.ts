import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { getAllProjects, getProjectBySlug } from "./projects";

const contentSlugs = readdirSync(
  path.join(process.cwd(), "src", "content", "projects"),
)
  .filter((fileName) => fileName.endsWith(".mdx"))
  .map((fileName) => fileName.slice(0, -".mdx".length));

describe("project content loader", () => {
  it("loads and validates the repository-backed project collection", async () => {
    const projects = await getAllProjects();

    expect(projects.map(({ slug }) => slug).toSorted()).toEqual(
      contentSlugs.toSorted(),
    );
    expect(projects.find(({ slug }) => slug === "lumiere")).toMatchObject({
      title: "Lumière — AI Movie Concierge",
      featured: true,
    });
  });

  it("lists the newest project first", async () => {
    const dates = (await getAllProjects()).map(
      ({ publishedAt }) => publishedAt,
    );

    expect(dates).toEqual(dates.toSorted().toReversed());
  });

  it("returns the MDX body for a known slug", async () => {
    const document = await getProjectBySlug("lumiere");

    expect(document?.body).toContain("## Overview");
  });

  it("does not construct a file path from an unknown slug", async () => {
    await expect(getProjectBySlug("../../package")).resolves.toBeNull();
  });
});
