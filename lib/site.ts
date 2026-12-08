export const SITE_URL = "https://www.sajalbajracharya.com.np";

export const SITE_NAME = "Sajal Bajracharya";

export const SITE_TITLE = "Sajal Bajracharya — Junior SEO Executive, Kathmandu";

export const SITE_DESCRIPTION =
  "Junior SEO Executive in Kathmandu, Nepal. SEO portfolio across keyword research, on-page and technical SEO, content optimization, Search Console and design.";

export const OG_IMAGE_ALT =
  "Sajal Bajracharya — Junior SEO Executive in Kathmandu, Nepal";

export const JOB_TITLE = "Junior SEO Executive";

export const LOCATION = {
  city: "Kathmandu",
  country: "Nepal",
  countryCode: "NP",
  label: "Kathmandu, Nepal",
};

export const EMAIL = "bajracharyasajal@gmail.com";
export const EMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/sajal-bajracharya-0099492b3/";
export const WHATSAPP_NUMBER = "+977 9808115031";
export const WHATSAPP_URL = "https://wa.me/9779808115031";

/**
 * External profiles that identify the same person.
 * Add every profile you own (GitHub, Instagram, Facebook, X, etc.) here so the
 * Person structured data can connect them to this site. Only add profiles that
 * link back to this site or use the same name, photo and job title.
 */
export const PROFILE_URLS = [LINKEDIN_URL];

export const CURRENT_EMPLOYER = "Arksh Group Pvt. Ltd.";
export const COLLEGE = "Trinity International College";

/** Single source of truth for content freshness. Update when page copy or case studies change. */
export const CONTENT_UPDATED = "2026-12-08";

export function absoluteUrl(path = "/") {
  return new URL(path, `${SITE_URL}/`).toString();
}

export const navLinks = [
  { label: "Case studies", href: "/work" },
  { label: "Experience", href: "/#experience" },
  { label: "Guides", href: "/guides" },
  { label: "Design", href: "/design" },
  { label: "CV", href: "/cv" },
] as const;
