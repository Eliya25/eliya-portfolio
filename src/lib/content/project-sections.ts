import { createProcessor } from "@mdx-js/mdx";
import type { Heading, Root, RootContent } from "mdast";
import { visit } from "unist-util-visit";

export type ProjectSection = {
  id: string;
  title: string;
};

const SECTION_DEPTH = 2;

export function slugifySectionTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toPlainText(node: Root | RootContent): string {
  if ("value" in node && typeof node.value === "string") {
    return node.type === "text" || node.type === "inlineCode" ? node.value : "";
  }

  return "children" in node ? node.children.map(toPlainText).join("") : "";
}

function getSectionHeadings(tree: Root): Heading[] {
  const headings: Heading[] = [];

  visit(tree, "heading", (heading) => {
    if (heading.depth === SECTION_DEPTH) headings.push(heading);
  });

  return headings;
}

function toSection(heading: Heading): ProjectSection {
  const title = toPlainText(heading).trim();

  return { id: slugifySectionTitle(title), title };
}

/**
 * Lists the case study's level-two sections from the parsed MDX tree, so
 * headings inside code blocks are ignored and inline formatting is reduced to
 * its text. `addSectionIds` derives the rendered heading IDs the same way.
 */
export function extractProjectSections(source: string): ProjectSection[] {
  const tree = createProcessor().parse(source) as Root;
  const sections = getSectionHeadings(tree).map(toSection);
  const ids = new Set<string>();

  for (const section of sections) {
    if (!section.id || ids.has(section.id)) {
      throw new Error(
        `Project section headings must create unique, non-empty IDs. Invalid heading: "${section.title}".`,
      );
    }

    ids.add(section.id);
  }

  return sections;
}

/** Remark plugin that gives each level-two heading its section anchor ID. */
export const addSectionIds = () => (tree: Root) => {
  for (const heading of getSectionHeadings(tree)) {
    heading.data = {
      ...heading.data,
      hProperties: { ...heading.data?.hProperties, id: toSection(heading).id },
    };
  }
};
