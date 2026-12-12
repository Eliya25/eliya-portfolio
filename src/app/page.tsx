import type { Metadata } from "next";
import Link from "next/link";

import { RequestTrace } from "@/components/home/request-trace";
import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProjects } from "@/lib/content/projects";
import { createPageMetadata } from "@/lib/metadata";
import { profile, profileLinks, skillGroups } from "@/lib/profile";
import {
  createPersonStructuredData,
  createWebsiteStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Eliya Cohen — Backend Engineer",
  description:
    "Portfolio of Eliya Cohen, a Backend Engineer and Development Team Lead focused on maintainable services and reliable systems.",
  path: "/",
});

const principles = [
  {
    title: "Clarify the problem",
    text: "Before choosing tools, I pin down what has to stay true and who depends on it.",
  },
  {
    title: "Find the failure modes",
    text: "Duplicate events, races, slow providers, and partial failures get a deliberate answer.",
  },
  {
    title: "Keep the design small",
    text: "I choose the smallest design that stays understandable as the system grows.",
  },
];

export default async function Home() {
  const featuredProjects = (await getAllProjects()).filter(
    ({ featured }) => featured,
  );

  return (
    <div className="home-page">
      <JsonLd data={createWebsiteStructuredData()} />
      <JsonLd data={createPersonStructuredData()} />

      <section className="hero shell" aria-labelledby="hero-title">
        <h1 id="hero-title">
          I build backend systems that stay correct under pressure.
        </h1>
        <div className="hero-text">
          <p className="hero-copy">
            I&apos;m {profile.name}, a backend engineer and development team
            lead. Each step in a system I build owns one fact, so a race, a
            retry, or a late event changes nothing it shouldn&apos;t.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/projects">
              See my projects
            </Link>
            <a
              className="button button-secondary"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
          </div>
        </div>
        <RequestTrace />
      </section>

      <section className="home-section shell" aria-labelledby="featured-title">
        <div className="section-heading">
          <h2 id="featured-title">Selected work</h2>
          <p className="section-note">
            Two deployed systems, each written up as a case study: the problem,
            the design, and the trade-offs.
          </p>
        </div>
        <div className="project-list">
          {featuredProjects.map((project) => (
            <ProjectCard
              project={project}
              headingLevel={3}
              key={project.slug}
            />
          ))}
        </div>
      </section>

      <section className="home-section shell" aria-labelledby="approach-title">
        <div className="section-heading">
          <h2 id="approach-title">How I work</h2>
          <Link className="text-link" href="/about">
            More about me
          </Link>
        </div>
        <ul className="principles">
          {principles.map((principle) => (
            <li key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section shell" aria-labelledby="skills-title">
        <div className="section-heading">
          <h2 id="skills-title">Tools I&apos;ve shipped with</h2>
          <p className="section-note">
            Taken from the projects in my repositories, not from a wish list.
          </p>
        </div>
        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="contact-band" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <h2 id="contact-title">Hiring for backend work? Let&apos;s talk.</h2>
          <div className="contact-links">
            <a
              className="button button-inverse"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
            {profileLinks.map((link) => (
              <a
                className="text-link"
                href={link.href}
                target="_blank"
                rel="noreferrer"
                key={link.label}
              >
                {link.label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
