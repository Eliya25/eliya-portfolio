import Image from "next/image";
import Link from "next/link";

import { ExternalLink } from "@/components/ui/external-link";
import { TechIcon } from "@/components/ui/tech-icon";
import type { Project } from "@/lib/content/project-schema";

export function ProjectCard({
  project,
  headingLevel = 2,
  priority = false,
  variant = "full",
  number,
}: {
  project: Project;
  headingLevel?: 2 | 3;
  priority?: boolean;
  /** "compact" is the home page grid: cover on top, no highlights. */
  variant?: "full" | "compact";
  number?: number;
}) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const caseStudyUrl = `/projects/${project.slug}`;
  const [name, tagline] = project.title.split(" — ");
  const compact = variant === "compact";
  const technologies = compact
    ? project.technologies.slice(0, 5)
    : project.technologies;

  const classNames = ["project-card", "reveal"];
  if (compact) classNames.push("project-card--compact");
  if (!project.coverImage) classNames.push("project-card--no-cover");

  return (
    <article className={classNames.join(" ")}>
      {project.coverImage ? (
        <Link
          className="project-card-cover"
          href={caseStudyUrl}
          tabIndex={-1}
          aria-hidden="true"
        >
          {number ? (
            <span className="project-card-number">
              {String(number).padStart(2, "0")}
            </span>
          ) : null}
          <Image
            src={project.coverImage.src}
            alt=""
            width={project.coverImage.width}
            height={project.coverImage.height}
            priority={priority}
            sizes={
              compact
                ? "(max-width: 52rem) calc(100vw - 2rem), 24rem"
                : "(max-width: 52rem) calc(100vw - 2rem), 38rem"
            }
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
        {!compact && project.highlights ? (
          <div className="project-card-highlights">
            <p className="project-card-label">What keeps it correct</p>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="project-card-stack">
          <p className="project-card-label" id={`${project.slug}-stack`}>
            Built with
          </p>
          <ul className="chip-list" aria-labelledby={`${project.slug}-stack`}>
            {technologies.map((technology) => (
              <li className="chip" key={technology}>
                <TechIcon name={technology} />
                {technology}
              </li>
            ))}
            {technologies.length < project.technologies.length ? (
              <li className="chip chip--more">
                +{project.technologies.length - technologies.length} more
              </li>
            ) : null}
          </ul>
        </div>
        <div className="project-card-links">
          <Link className="text-link" href={caseStudyUrl}>
            Read the case study
          </Link>
          {project.demoUrl ? (
            <ExternalLink className="text-link" href={project.demoUrl}>
              Live demo
            </ExternalLink>
          ) : null}
          {project.repositoryUrl ? (
            <ExternalLink className="text-link" href={project.repositoryUrl}>
              Code on GitHub
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
