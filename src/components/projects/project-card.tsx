import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/lib/content/project-schema";

export function ProjectCard({
  project,
  headingLevel = 2,
  priority = false,
}: {
  project: Project;
  headingLevel?: 2 | 3;
  priority?: boolean;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const caseStudyUrl = `/projects/${project.slug}`;
  const [name, tagline] = project.title.split(" — ");

  return (
    <article
      className={
        project.coverImage
          ? "project-card"
          : "project-card project-card--no-cover"
      }
    >
      {project.coverImage ? (
        <Link
          className="project-card-cover"
          href={caseStudyUrl}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={project.coverImage.src}
            alt=""
            width={project.coverImage.width}
            height={project.coverImage.height}
            priority={priority}
            sizes="(max-width: 52rem) calc(100vw - 2rem), 38rem"
          />
        </Link>
      ) : null}
      <div className="project-card-content">
        <Heading className="project-card-title">
          <Link href={caseStudyUrl}>
            {name}
            {tagline ? (
              <span className="project-card-tagline"> {tagline}</span>
            ) : null}
          </Link>
        </Heading>
        <p className="project-card-description">{project.shortDescription}</p>
        {project.highlights ? (
          <div className="project-card-highlights">
            <p className="project-card-label">What keeps it correct</p>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className="project-card-stack">
          <span className="project-card-label">Built with</span>{" "}
          {project.technologies.join(", ")}
        </p>
        <div className="project-card-links">
          <Link className="text-link" href={caseStudyUrl}>
            Read the case study
          </Link>
          {project.demoUrl ? (
            <a
              className="text-link"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live demo <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {project.repositoryUrl ? (
            <a
              className="text-link"
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              Code on GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
