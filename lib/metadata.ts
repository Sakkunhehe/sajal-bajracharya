import type { Metadata } from "next";
import { OG_IMAGE_ALT, SITE_NAME, absoluteUrl } from "./site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const canonical = absoluteUrl(path);
  const image = {
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  };

  const base = {
    url: canonical,
    siteName: `${SITE_NAME} — SEO Portfolio`,
    title,
    description,
    locale: "en_NP",
    images: [image],
  };

  const openGraph =
    type === "article"
      ? {
          ...base,
          type: "article" as const,
          publishedTime,
          modifiedTime,
          authors: [SITE_NAME],
        }
      : { ...base, type: "website" as const };

  return {
    title,
    description,
    alternates: { canonical },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
