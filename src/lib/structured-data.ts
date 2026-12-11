import type { Project } from "@/lib/content/project-schema";
import { profile, profileLinks } from "@/lib/profile";
import { absoluteUrl, siteConfig } from "@/lib/site";

const personId = absoluteUrl("/#person");
const websiteId = absoluteUrl("/#website");

function personReference() {
  return { "@id": personId };
}

export function createPersonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    jobTitle: profile.role,
    url: siteConfig.url,
    sameAs: profileLinks.map(({ href }) => href),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: profile.education.institution,
    },
  };
}

export function createWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: `${siteConfig.name} — Portfolio`,
    url: siteConfig.url,
    author: personReference(),
  };
}

export function createProjectStructuredData(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: project.seo.title ?? project.title,
    description: project.seo.description,
    url,
    mainEntityOfPage: url,
    datePublished: project.publishedAt,
    dateModified: project.updatedAt ?? project.publishedAt,
    author: personReference(),
    isPartOf: { "@id": websiteId },
    keywords: project.technologies.join(", "),
    ...(project.coverImage
      ? { image: absoluteUrl(project.coverImage.src) }
      : {}),
  };
}
