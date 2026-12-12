import type { Metadata } from "next";

import { absoluteUrl, siteConfig } from "@/lib/site";

export type SocialImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const defaultSocialImage: SocialImage = {
  src: "/opengraph-image",
  alt: "Eliya Cohen, backend engineer: I build backend systems that stay correct under pressure",
  width: 1200,
  height: 630,
};

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    tags?: string[];
  };
};

export function createPageMetadata({
  title,
  description,
  path,
  image = defaultSocialImage,
  article,
}: PageMetadata): Metadata {
  const canonical = absoluteUrl(path);
  const socialImage = {
    url: absoluteUrl(image.src),
    alt: image.alt,
    width: image.width,
    height: image.height,
  };
  const shared = {
    locale: "en_US",
    url: canonical,
    siteName: siteConfig.name,
    title,
    description,
    images: [socialImage],
  };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime,
          authors: [siteConfig.url],
          tags: article.tags,
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
