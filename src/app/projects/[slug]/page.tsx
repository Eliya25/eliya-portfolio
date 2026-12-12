import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseStudyToc } from "@/components/projects/case-study-toc";
import { ProjectMdx } from "@/components/projects/project-mdx";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProjects, getProjectBySlug } from "@/lib/content/projects";
import { extractProjectSections } from "@/lib/content/project-sections";
import { createPageMetadata } from "@/lib/metadata";
import { createProjectStructuredData } from "@/lib/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const document = await getProjectBySlug(slug);

  if (!document) {
    return {};
  }

  const { project } = document;

  return createPageMetadata({
    title: project.seo.title ?? project.title,
    description: project.seo.description,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
    article: {
      publishedTime: project.publishedAt,
      modifiedTime: project.updatedAt,
      tags: project.technologies,
    },
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const document = await getProjectBySlug(slug);

  if (!document) {
    notFound();
  }

  const { project, body } = document;
  const sections = extractProjectSections(body);

  return (
    <article className="content-section shell" id="case-study-top">
      <JsonLd data={createProjectStructuredData(project)} />
      <Link className="text-link back-link" href="/projects">
        ← All projects
      </Link>
      <header className="project-header">
        <h1 className="page-title">{project.title}</h1>
        <p className="page-intro">{project.shortDescription}</p>
        <div className="project-actions">
          {project.repositoryUrl ? (
            <a
              className="button"
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              Code on GitHub <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              className={
                project.repositoryUrl ? "button button-secondary" : "button"
              }
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live demo <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </header>
      {project.coverImage ? (
        <Image
          className="project-cover"
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          sizes="(max-width: 72rem) calc(100vw - 2rem), 72rem"
          priority
        />
      ) : null}
      <dl className="project-facts">
        <div>
          <dt>The problem</dt>
          <dd>{project.problemSummary}</dd>
        </div>
        {project.highlights ? (
          <div>
            <dt>What keeps it correct</dt>
            <dd>
              <ul>
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </dd>
          </div>
        ) : null}
        <div>
          <dt>Built with</dt>
          <dd>{project.technologies.join(", ")}</dd>
        </div>
      </dl>
      <div className="case-study-layout">
        <CaseStudyToc sections={sections} />
        <div className="prose case-study-content">
          <ProjectMdx source={body} />
          <a className="text-link back-to-top" href="#case-study-top">
            Back to top
          </a>
        </div>
      </div>
    </article>
  );
}
