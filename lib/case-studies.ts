export type CaseStudyAction = {
  title: string;
  detail: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  clientType: string;
  timeframe: string;
  role: string;
  focus: string[];
  published: string;
  updated: string;
  objective: string;
  context: string[];
  actions: CaseStudyAction[];
  tools: string[];
  measurement: string[];
  outcome: string[];
  nextSteps: string;
  limitations: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "on-page-seo-content-optimization",
    title: "On-page SEO & content optimization for client websites",
    shortTitle: "On-page SEO & content optimization",
    summary:
      "A process case study of keyword research, search-intent mapping and on-page improvements across client pages, blogs and product listings.",
    metaTitle: "On-Page SEO & Content Optimization",
    metaDescription:
      "How Sajal Bajracharya approaches keyword research, on-page SEO and content optimization for client sites in Kathmandu, Nepal. Client data is confidential.",
    clientType: "Digital agency clients (anonymized)",
    timeframe: "December 2025 — Present",
    role: "SEO Intern → Junior SEO Executive",
    focus: [
      "Keyword research",
      "On-page SEO",
      "Content optimization",
      "Technical SEO",
    ],
    published: "2026-12-06",
    updated: "2026-12-06",
    objective:
      "Improve the relevance, clarity and crawlability of client pages so they better match search intent, and prioritise work using Search Console data.",
    context: [
      "At Arksh Group in Kathmandu, I work across client websites. Content quality and technical setup vary between sites, which affects how quickly changes can be planned and made.",
      "Client names, URLs and performance data are withheld. This page documents the process, tools and decisions behind the work rather than publishing client results.",
    ],
    actions: [
      {
        title: "Keyword and intent research",
        detail:
          "Grouped keywords by topic, intent and funnel stage using Ubersuggest and competitor search results. Prioritised terms the existing pages could realistically compete for instead of chasing only high-volume head terms.",
      },
      {
        title: "Page-level audits",
        detail:
          "Reviewed title tags, meta descriptions, heading structure, body copy, internal links, image alt text and URL structure. Flagged pages with overlapping topics, thin content or missing metadata.",
      },
      {
        title: "Content optimization",
        detail:
          "Rewrote or restructured sections so the primary query is answered earlier, added supporting subtopics, and removed repetition that did not serve the searcher. Kept the brand voice intact.",
      },
      {
        title: "Internal linking",
        detail:
          "Connected related pages with descriptive anchor text to strengthen topical relationships and help crawlers discover deeper content.",
      },
      {
        title: "Technical checks",
        detail:
          "Used Google Search Console and Screaming Frog to review indexing, crawl issues, broken links and duplicate or thin pages. Checked page experience signals in PageSpeed Insights.",
      },
      {
        title: "Reporting and prioritisation",
        detail:
          "Tracked clicks, impressions, CTR, average position and indexing status in Search Console, then summarised open issues and next actions for the team.",
      },
    ],
    tools: [
      "Google Search Console",
      "Screaming Frog",
      "Ubersuggest",
      "PageSpeed Insights",
      "Google Sheets",
      "Excel",
    ],
    measurement: [
      "Leading indicators: indexed pages, crawl errors, title and meta coverage, internal link coverage.",
      "Search indicators: clicks, impressions, CTR and average position in Google Search Console.",
      "Content indicators: pages with a clear primary query, answered intent and a logical heading structure.",
    ],
    outcome: [
      "The work is ongoing as content and client requirements change. Priorities are tracked per page and reviewed against Search Console data.",
      "Because client data is confidential, this page does not publish traffic, ranking, conversion or revenue figures.",
    ],
    nextSteps:
      "Continue tightening keyword-to-page mapping, review declining pages quarterly, and prepare content briefs so new articles start with the right intent and internal links.",
    limitations:
      "SEO outcomes depend on competition, site history, technical constraints and content resources. This page does not claim a specific ranking or traffic improvement.",
  },
  {
    slug: "local-seo-citations-backlinks",
    title: "Local SEO foundations: citations, NAP consistency & backlinks",
    shortTitle: "Local SEO, citations & backlinks",
    summary:
      "A process case study of local listing submissions, NAP consistency checks and backlink research for businesses in Kathmandu.",
    metaTitle: "Local SEO & Backlink Case Study",
    metaDescription:
      "A process case study of local SEO citations, NAP consistency and backlink research in Kathmandu, Nepal, by Junior SEO Executive Sajal Bajracharya.",
    clientType: "Local businesses (anonymized)",
    timeframe: "December 2025 — Present",
    role: "SEO Intern → Junior SEO Executive",
    focus: ["Local SEO", "Link building", "NAP consistency", "Competitor research"],
    published: "2026-12-06",
    updated: "2026-12-06",
    objective:
      "Strengthen the local search foundations for businesses by making their name, address and phone details consistent, and by building relevant backlink opportunities.",
    context: [
      "Local search results depend on clear business information, relevant citations and trustworthy references. For small businesses in Kathmandu, inconsistent listings and thin backlink profiles are common.",
      "Client names and live listing URLs are withheld. This page describes the workflow and the checks used, not specific ranking outcomes.",
    ],
    actions: [
      {
        title: "Citation audit",
        detail:
          "Reviewed existing business listings and checked name, address and phone number consistency across directories, maps and social profiles.",
      },
      {
        title: "Directory and local listing submissions",
        detail:
          "Submitted business listings to relevant directories and local platforms, using consistent categories and descriptions instead of repeating the same keyword-stuffed text everywhere.",
      },
      {
        title: "Backlink research",
        detail:
          "Used Ubersuggest and competitor research to identify relevant, realistic backlink opportunities, and filtered out low-quality directories and unrelated link networks.",
      },
      {
        title: "Outreach tracking",
        detail:
          "Kept target lists, contact status and relevance notes in Google Sheets so follow-up and reporting stayed consistent.",
      },
      {
        title: "Monitoring",
        detail:
          "Checked Search Console performance after listings went live, and used the data to refine the priority list.",
      },
    ],
    tools: [
      "Google Search Console",
      "Ubersuggest",
      "Google Maps",
      "Google Sheets",
      "Excel",
    ],
    measurement: [
      "Citation coverage: number of consistent, live listings for each business.",
      "Backlink pipeline: relevant targets contacted, live links and referral visits.",
      "Search indicators: impressions, clicks and queries in Google Search Console.",
    ],
    outcome: [
      "Citation and backlink work is tracked so consistent business details and source quality can be reviewed.",
      "No ranking, traffic or revenue results are claimed because client data is confidential and local results vary by query and location.",
    ],
    nextSteps:
      "Re-check citations quarterly, replace lost listings, and prioritise local partnerships and editorial mentions over generic directory volume.",
    limitations:
      "Local rankings are influenced by proximity, reviews, competition and business category. This page does not promise a specific map pack or organic position.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
