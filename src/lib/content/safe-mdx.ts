import type { Root } from "mdast";
import { visit } from "unist-util-visit";

const executableNodeTypes = new Set([
  "mdxjsEsm",
  "mdxFlowExpression",
  "mdxTextExpression",
]);
const allowedComponentNames = new Set([
  "ArchitectureFlow",
  "ProjectFigure",
  "ProjectVideo",
]);

export const rejectUnsafeMdx = () => (tree: Root) => {
  visit(tree, (node) => {
    if (executableNodeTypes.has(node.type)) {
      throw new Error(
        `Unsafe MDX node "${node.type}" is not allowed in project content.`,
      );
    }

    if (
      node.type === "mdxJsxFlowElement" ||
      node.type === "mdxJsxTextElement"
    ) {
      const componentName = node.name;

      if (!componentName || !allowedComponentNames.has(componentName)) {
        throw new Error(
          `MDX component "${componentName ?? "anonymous"}" is not allowed.`,
        );
      }

      // Attribute values are not child nodes, so `visit` never reaches them:
      // reject spreads and `{expression}` values here explicitly.
      for (const attribute of node.attributes) {
        if (attribute.type === "mdxJsxExpressionAttribute") {
          throw new Error(
            `Unsafe MDX attribute spread on "${componentName}" is not allowed in project content.`,
          );
        }

        if (attribute.value !== null && typeof attribute.value === "object") {
          throw new Error(
            `Unsafe MDX attribute expression "${attribute.name}" on "${componentName}" is not allowed in project content.`,
          );
        }
      }
    }
  });
};
