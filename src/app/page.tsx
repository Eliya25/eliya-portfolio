import type { Metadata } from "next";
import Link from "next/link";

import { HeroPortrait } from "@/components/home/hero-portrait";
import { RequestTrace } from "@/components/home/request-trace";
import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ExternalLink } from "@/components/ui/external-link";
import { hasTechIcon, TechIcon } from "@/components/ui/tech-icon";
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
  const projects = await getAllProjects();
  const featuredProjects = projects.filter(({ featured }) => featured);
  const allSkills = skillGroups.flatMap((group) => group.skills);
  const heroTools = allSkills.filter(hasTechIcon).slice(0, 8);

  const stats = [
    {
      value: String(projects.filter(({ demoUrl }) => demoUrl).length),
      label: "Live projects, each with a case study",
    },
    { value: "Team lead", label: "Of a newly formed development team" },
    { value: String(allSkills.length), label: "Tools used in shipped work" },
    {
      value: "B.Sc.",
      label: `${profile.education.degree.replace("B.Sc. in ", "")}, ${profile.education.period.slice(-4)}`,
    },
  ];

  return (
    <div className="home-page">
      <JsonLd data={createWebsiteStructuredData()} />
      <JsonLd data={createPersonStructuredData()} />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true">
          <span className="hero-glow hero-glow--one" />
          <span className="hero-glow hero-glow--two" />
        </div>
        <div className="shell hero-inner">
          <div className="hero-text">
            <p className="hero-hello">
              <span className="status-dot" aria-hidden="true" />
              Hi, I&apos;m {profile.name} · {profile.status}
            </p>
            <h1 id="hero-title">
              I build backend systems that stay{" "}
              <span className="hero-mark">correct</span> under pressure.
            </h1>
            <p className="hero-copy">
              I&apos;m a backend engineer and development team lead. Each step
              in a system I build owns one fact, so a race, a retry, or a late
              event changes nothing it shouldn&apos;t.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/projects">
                See my projects
                <span className="button-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <a
                className="button button-secondary"
                href={`mailto:${profile.email}`}
              >
                Email me
              </a>
            </div>
            <div className="hero-tools">
              <p className="eyebrow" id="hero-tools-title">
                Tools I work with
              </p>
              <ul className="tool-row" aria-labelledby="hero-tools-title">
                {heroTools.map((tool) => (
                  <li key={tool} title={tool}>
                    <TechIcon name={tool} />
                    <span className="sr-only">{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <HeroPortrait />
        </div>
      </section>

      <section className="stats-band" aria-label="At a glance">
        <ul className="shell stats">
          {stats.map((stat) => (
            <li className="stat reveal" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section shell" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 · Selected work</p>
            <h2 id="featured-title">Things I&apos;ve built and shipped</h2>
          </div>
          <p className="section-note">
            Deployed systems, each written up as a case study: the problem, the
            design, and the trade-offs.
          </p>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              project={project}
              headingLevel={3}
              variant="compact"
              number={index + 1}
              key={project.slug}
            />
          ))}
        </div>
      </section>

      <section
        className="home-section home-section--trace"
        aria-labelledby="trace-title"
      >
        <div className="shell trace-section">
          <div className="trace-intro reveal">
            <p className="eyebrow">02 · Inside a checkout</p>
            <h2 id="trace-title">What &ldquo;correct&rdquo; looks like</h2>
            <p>
              A store checkout touches the database, a payment provider, and a
              customer who may take half an hour to pay. Each step below owns
              one fact, so a repeated webhook or a second buyer can&apos;t
              oversell the last item.
            </p>
            <Link className="text-link" href="/projects/atelier">
              Read the full case study
            </Link>
          </div>
          <RequestTrace />
        </div>
      </section>

      <section className="home-section shell" aria-labelledby="approach-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 · Approach</p>
            <h2 id="approach-title">How I work</h2>
          </div>
          <Link className="text-link" href="/about">
            More about me
          </Link>
        </div>
        <ul className="principles">
          {principles.map((principle, index) => (
            <li className="principle reveal" key={principle.title}>
              <span className="principle-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section shell" aria-labelledby="skills-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 · Toolbox</p>
            <h2 id="skills-title">Tools I&apos;ve shipped with</h2>
          </div>
          <p className="section-note">
            Taken from the projects in my repositories, not from a wish list.
          </p>
        </div>
        <dl className="skills-list">
          {skillGroups.map((group) => (
            <div className="skill-group reveal" key={group.title}>
              <dt>{group.title}</dt>
              <dd>
                <ul className="chip-list">
                  {group.skills.map((skill) => (
                    <li className="chip" key={skill}>
                      <TechIcon name={skill} />
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="contact-band" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <div className="shell contact-inner reveal">
          <div>
            <p className="eyebrow eyebrow--inverse">Let&apos;s work together</p>
            <h2 id="contact-title">
              Hiring for backend work? Let&apos;s talk.
            </h2>
          </div>
          <div className="contact-links">
            <a
              className="button button-inverse"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
            {profileLinks.map((link) => (
              <ExternalLink
                className="text-link"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
