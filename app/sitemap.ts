import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/case-studies";
import { guides } from "@/lib/guides";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

const changeFrequency = "monthly" as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/guides", priority: 0.8 },
    { path: "/tools", priority: 0.8 },
    { path: "/design", priority: 0.8 },
    { path: "/cv", priority: 0.7 },
  ];

  return [
    ...pages.map((page) => ({
      url: `${SITE_URL}${page.path === "/" ? "" : page.path}`,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency,
      priority: page.priority,
    })),
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/work/${study.slug}`,
      lastModified: new Date(study.updated),
      changeFrequency,
      priority: 0.7,
    })),
    ...guides.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: new Date(guide.updated),
      changeFrequency,
      priority: guide.primary ? 0.8 : 0.7,
    })),
  ];
}
