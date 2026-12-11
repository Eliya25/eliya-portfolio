import { evaluate } from "@mdx-js/mdx";
import type { ReactNode } from "react";
import * as runtime from "react/jsx-runtime";

import { ArchitectureFlow } from "@/components/projects/architecture-flow";
import {
  ProjectFigure,
  ProjectVideo,
} from "@/components/projects/project-media";
import { addSectionIds } from "@/lib/content/project-sections";
import { rejectUnsafeMdx } from "@/lib/content/safe-mdx";

function SectionHeading({
  id,
  children,
}: {
  id?: string;
  children?: ReactNode;
}) {
  if (!id) return <h2>{children}</h2>;

  return (
    <h2 id={id}>
      <a className="case-study-heading-link" href={`#${id}`}>
        {children}
      </a>
    </h2>
  );
}

export async function ProjectMdx({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [rejectUnsafeMdx, addSectionIds],
  });

  return (
    <Content
      components={{
        ArchitectureFlow,
        ProjectFigure,
        ProjectVideo,
        h2: SectionHeading,
      }}
    />
  );
}
