import type { CaseStudy } from "./case-studies";
import type { Guide } from "./guides";
import {
  COLLEGE,
  CONTENT_UPDATED,
  CURRENT_EMPLOYER,
  EMAIL,
  JOB_TITLE,
  LOCATION,
  PROFILE_URLS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  absoluteUrl,
} from "./site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  mainEntityOfPage: { "@id": `${SITE_URL}/#webpage` },
  image: {
    "@type": "ImageObject",
    url: absoluteUrl("/sajal-bajracharya.jpeg"),
    width: 960,
    height: 1280,
    caption: `${SITE_NAME}, ${JOB_TITLE} in ${LOCATION.label}`,
  },
  jobTitle: JOB_TITLE,
  email: EMAIL,
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: LOCATION.city,
    addressCountry: LOCATION.countryCode,
  },
  worksFor: {
    "@type": "Organization",
    name: CURRENT_EMPLOYER,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: COLLEGE,
  },
  hasOccupation: {
    "@type": "Occupation",
    name: JOB_TITLE,
    occupationLocation: {
      "@type": "City",
      name: LOCATION.city,
    },
  },
  knowsLanguage: ["English", "Nepali"],
  sameAs: [...PROFILE_URLS],
  knowsAbout: [
    "SEO",
    "Search engine optimization",
    "Keyword research",
    "On-page SEO",
    "Technical SEO",
    "Content optimization",
    "Google Search Console",
    "Screaming Frog",
    "Ubersuggest",
    "Local SEO",
    "Link building",
    "Graphic design",
    "Canva",
    "Adobe Photoshop",
    "Web development",
    "Data analysis",
  ],
  nationality: {
    "@type": "Country",
    name: LOCATION.country,
  },
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: `${SITE_NAME} — SEO Portfolio`,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export function profilePageSchema({
  path = "/",
  name = SITE_TITLE,
  description = SITE_DESCRIPTION,
}: {
  path?: string;
  name?: string;
  description?: string;
} = {}) {
  return {
    "@type": "ProfilePage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    dateModified: CONTENT_UPDATED,
    inLanguage: "en",
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(study: CaseStudy) {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(`/work/${study.slug}`)}#article`,
    headline: study.title,
    description: study.summary,
    datePublished: study.published,
    dateModified: study.updated,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    mainEntityOfPage: absoluteUrl(`/work/${study.slug}`),
    image: absoluteUrl("/opengraph-image"),
    articleSection: "SEO",
    keywords: study.focus.join(", "),
    inLanguage: "en",
  };
}

export function guideArticleSchema(guide: Guide) {
  const url = absoluteUrl(`/guides/${guide.slug}`);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${absoluteUrl("/guides")}#webpage` },
    image: absoluteUrl("/opengraph-image"),
    articleSection: guide.category,
    keywords: ["SEO", guide.category, "guide", guide.shortTitle].join(", "),
    inLanguage: "en",
  };
}

export function collectionPageSchema({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity:
      items.length > 0
        ? {
            "@type": "ItemList",
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: absoluteUrl(item.path),
            })),
          }
        : undefined,
    inLanguage: "en",
  };
}

export function webPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    dateModified: CONTENT_UPDATED,
    inLanguage: "en",
  };
}
