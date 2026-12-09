export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  example?: {
    title: string;
    text: string;
  };
  subsections?: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    example?: {
      title: string;
      text: string;
    };
  }[];
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  category: string;
  primary: boolean;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string[];
  sections: GuideSection[];
  takeaways: string[];
  relatedGuideSlugs: string[];
  relatedPages: { label: string; href: string }[];
};

export const guides: Guide[] = [
  {
    slug: "keyword-research-search-intent",
    title: "Keyword Research & Search Intent: A Practical Guide",
    shortTitle: "Keyword Research & Search Intent",
    metaTitle: "Keyword Research & Search Intent Guide",
    metaDescription:
      "A practical guide to keyword research and search intent. Learn how to find keywords, map intent, and choose the right pages to create.",
    summary:
      "Learn how to find keywords, understand what searchers actually want, and map topics to the right pages before you write or optimize content.",
    category: "SEO Fundamentals",
    primary: true,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    intro: [
      "Keyword research is not just collecting a long list of phrases. It is the process of understanding what people type into search engines, why they search, and what kind of page would genuinely help them.",
      "When keyword research and search intent work together, content becomes easier to plan. You can decide which page to create, what to include, and how to structure it so it answers the real question behind the query.",
    ],
    sections: [
      {
        heading: "What keyword research is",
        paragraphs: [
          "Keyword research helps you discover the language your audience uses. It shows the topics people care about, the problems they want to solve, and the words they use to describe them.",
          "Good research also helps you prioritize. Instead of trying to target every possible phrase, you can focus on queries that match your page's purpose and your audience's needs.",
        ],
        bullets: [
          "Find topics people are actively searching for.",
          "Understand how broad or specific a query is.",
          "Group related terms into one clear page topic.",
          "Avoid creating multiple pages that compete for the same intent.",
        ],
      },
      {
        heading: "What search intent means",
        paragraphs: [
          "Search intent is the reason behind a query. Two keywords may look similar but need very different pages. For example, someone searching “what is technical SEO” wants an explanation, while someone searching “technical SEO audit service” is closer to hiring help.",
        ],
        subsections: [
          {
            heading: "Common intent types",
            bullets: [
              "Informational: the searcher wants to learn something (e.g., “what is keyword research”).",
              "Navigational: the searcher wants a specific website or brand.",
              "Commercial: the searcher is comparing options (e.g., “best SEO tools for beginners”).",
              "Transactional: the searcher is ready to act (e.g., “hire SEO consultant in Kathmandu”).",
            ],
          },
        ],
        example: {
          title: "Practical example",
          text: "If the query is “SEO checklist for a new website”, the intent is informational. A useful page would be a clear checklist with explanations — not a sales page with little guidance.",
        },
      },
      {
        heading: "A simple keyword research process",
        subsections: [
          {
            heading: "1. Start with a seed topic",
            paragraphs: [
              "Begin with a broad topic related to your business or audience. If you offer SEO services, seed topics might include keyword research, on-page SEO, local SEO, or Google Search Console.",
            ],
          },
          {
            heading: "2. Expand with real queries",
            paragraphs: [
              "Use tools and search results to find related terms. Look at autocomplete suggestions, People Also Ask questions, related searches, and keyword tools such as Google Search Console or Ubersuggest.",
            ],
            bullets: [
              "Google autocomplete and related searches",
              "People Also Ask questions",
              "Google Search Console queries (for existing sites)",
              "Keyword tools for ideas and variations",
            ],
          },
          {
            heading: "3. Group keywords by topic and intent",
            paragraphs: [
              "Don't treat every keyword as a separate page. Group close variations that share the same intent. One strong page can often serve several related queries.",
            ],
            example: {
              title: "Practical example",
              text: "“Keyword research guide”, “how to do keyword research”, and “keyword research for beginners” can usually fit into one helpful guide because the searcher wants the same outcome: learn the process.",
            },
          },
          {
            heading: "4. Check the search results",
            paragraphs: [
              "Before writing, search the keyword yourself. The results show what Google thinks the intent is. If the top results are guides, publish a guide. If they are product pages, a blog post may not be the right format.",
            ],
          },
          {
            heading: "5. Map keywords to pages",
            paragraphs: [
              "Assign one primary topic to one page. Supporting keywords can sit in the same page when they match the same intent. This keeps your site organized and reduces keyword cannibalization.",
            ],
          },
        ],
      },
      {
        heading: "Common mistakes to avoid",
        bullets: [
          "Choosing keywords only by volume and ignoring intent.",
          "Creating separate pages for near-identical queries.",
          "Writing for search engines first and people second.",
          "Using a keyword too many times instead of covering the topic clearly.",
          "Forgetting to update content when the search intent changes.",
        ],
      },
    ],
    takeaways: [
      "Keyword research finds the right topics; search intent decides the right page format.",
      "Group related keywords by intent instead of creating one page per phrase.",
      "Check live search results before creating content.",
      "Use clear structure so both people and search systems understand the page.",
    ],
    relatedGuideSlugs: [
      "on-page-seo-content-optimization",
      "google-search-console-guide",
      "technical-seo-audit",
    ],
    relatedPages: [
      { label: "SEO case studies", href: "/work" },
      { label: "About Sajal Bajracharya", href: "/" },
    ],
  },
  {
    slug: "on-page-seo-content-optimization",
    title: "On-Page SEO & Content Optimization: A Practical Guide",
    shortTitle: "On-Page SEO & Content Optimization",
    metaTitle: "On-Page SEO & Content Optimization Guide",
    metaDescription:
      "Learn on-page SEO and content optimization: titles, headings, internal links, meta descriptions, and how to improve pages for search intent.",
    summary:
      "A practical guide to improving titles, headings, content, internal links, and metadata so pages are clearer for users and easier for search engines to understand.",
    category: "On-Page SEO",
    primary: true,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    intro: [
      "On-page SEO is the work you do on a page to make it clear, relevant, and useful. It includes content quality, headings, title tags, meta descriptions, internal links, images, and how well the page matches search intent.",
      "Content optimization is closely connected. A page can have the right keyword and still perform poorly if the content is hard to read, incomplete, or not aligned with what the searcher expects.",
    ],
    sections: [
      {
        heading: "What on-page SEO covers",
        paragraphs: [
          "On-page SEO helps search engines understand what a page is about. It also helps users quickly confirm they are in the right place and find the answer they need.",
        ],
        bullets: [
          "Title tag and meta description",
          "Heading structure (H1, H2, H3)",
          "Body content and topic coverage",
          "Internal and external links",
          "Image alt text and file context",
          "URL structure and page layout",
        ],
      },
      {
        heading: "Start with the page's main purpose",
        paragraphs: [
          "Every important page should have one clear primary topic. Before editing, define what the page should rank for, who it is for, and what action or answer the visitor needs.",
          "This makes decisions easier. You can remove sections that don't support the purpose and add information that the searcher actually expects.",
        ],
        example: {
          title: "Practical example",
          text: "A service page for “local SEO in Kathmandu” should explain the service, who it helps, what’s included, and how to get in touch. It should not be padded with unrelated keywords or generic marketing copy.",
        },
      },
      {
        heading: "Optimize the key on-page elements",
        subsections: [
          {
            heading: "Title tag",
            paragraphs: [
              "The title tag should describe the page clearly and naturally include the main topic. Keep it specific. Avoid stuffing multiple keywords into one title.",
            ],
          },
          {
            heading: "Meta description",
            paragraphs: [
              "A meta description should summarize the page in a useful way. It is not a direct ranking factor, but it can influence whether someone clicks the result.",
            ],
          },
          {
            heading: "Headings",
            paragraphs: [
              "Use one H1 for the main page topic. Use H2s for major sections and H3s for supporting points. Headings should make the page easy to scan.",
            ],
          },
          {
            heading: "Content body",
            paragraphs: [
              "Answer the main question early. Then cover related subtopics that help the reader make a decision or understand the topic fully. Use plain language and avoid repeating the same phrase.",
            ],
          },
          {
            heading: "Internal links",
            paragraphs: [
              "Internal links connect related pages and help users move deeper into your site. They also help search engines understand relationships between pages.",
            ],
            example: {
              title: "Practical example",
              text: "A guide about keyword research can link to an on-page SEO guide, a Google Search Console guide, and a relevant case study. The anchor text should describe the destination naturally.",
            },
          },
        ],
      },
      {
        heading: "Improve content quality, not just keywords",
        paragraphs: [
          "Content optimization means making the page more helpful. That can include adding missing sections, improving clarity, updating outdated information, tightening introductions, or making examples more concrete.",
        ],
        bullets: [
          "Match the format to intent (guide, checklist, service page, comparison).",
          "Use examples to make abstract advice practical.",
          "Remove fluff that doesn't answer the query.",
          "Keep claims accurate and avoid exaggeration.",
          "Make the page easy to read on mobile.",
        ],
      },
      {
        heading: "On-page SEO checklist",
        bullets: [
          "One clear H1 and logical H2/H3 structure.",
          "Title tag and meta description aligned with the page topic.",
          "Primary topic answered near the top of the page.",
          "Relevant internal links to related pages.",
          "Images with descriptive alt text where appropriate.",
          "Clean URL and no duplicate/conflicting page targets.",
        ],
      },
    ],
    takeaways: [
      "On-page SEO makes a page understandable; content optimization makes it genuinely useful.",
      "Use one primary topic per page and structure content around search intent.",
      "Internal links, headings, and metadata should support clarity, not keyword stuffing.",
      "Small improvements across many pages can create a stronger overall site.",
    ],
    relatedGuideSlugs: [
      "keyword-research-search-intent",
      "technical-seo-audit",
      "google-search-console-guide",
    ],
    relatedPages: [
      { label: "On-page SEO case study", href: "/work/on-page-seo-content-optimization" },
      { label: "SEO work", href: "/work" },
    ],
  },
  {
    slug: "technical-seo-audit",
    title: "Technical SEO Audit: A Practical Guide",
    shortTitle: "Technical SEO Audit",
    metaTitle: "Technical SEO Audit Guide",
    metaDescription:
      "A practical technical SEO audit guide covering crawling, indexing, site speed, mobile usability, and common issues to check first.",
    summary:
      "Learn how to run a practical technical SEO audit by checking crawling, indexing, page speed, mobile usability, and the issues that block search performance.",
    category: "Technical SEO",
    primary: true,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    intro: [
      "A technical SEO audit checks whether search engines can crawl, render, and index your website properly. Even strong content can struggle if important pages are blocked, slow, broken, or confusing to crawl.",
      "A good audit does not need to be complicated. The goal is to find issues that affect visibility and user experience, then prioritize fixes based on impact.",
    ],
    sections: [
      {
        heading: "What a technical SEO audit looks for",
        paragraphs: [
          "Technical SEO focuses on the infrastructure behind your content. It makes sure search engines can access pages and users can load and use them without friction.",
        ],
        bullets: [
          "Crawlability: can search engines access the page?",
          "Indexability: should and can the page appear in search results?",
          "Performance: does the page load quickly and respond well?",
          "Mobile usability: does it work well on small screens?",
          "Site structure: are important pages easy to discover?",
        ],
      },
      {
        heading: "Start with crawling and indexing",
        paragraphs: [
          "If a page cannot be crawled or indexed, it cannot rank. Start by checking whether important URLs return the right status code, are included in the sitemap, and are not blocked by robots rules or accidental noindex tags.",
        ],
        example: {
          title: "Practical example",
          text: "A page may look fine to users but have a `noindex` tag left from staging. A quick crawl or Search Console URL inspection can catch this before it becomes a bigger visibility problem.",
        },
        bullets: [
          "Check status codes (200, 301, 404, 500).",
          "Review robots.txt and meta robots tags.",
          "Confirm canonical URLs point to the preferred version.",
          "Inspect XML sitemap coverage.",
        ],
      },
      {
        heading: "Check site structure and internal links",
        paragraphs: [
          "Important pages should be easy to reach. A flat, logical structure helps users and search engines find content without digging through unnecessary layers.",
        ],
        bullets: [
          "Make sure key pages are linked from navigation or relevant content.",
          "Fix broken internal links and redirect chains.",
          "Avoid orphan pages with no internal links.",
          "Use descriptive anchor text.",
        ],
      },
      {
        heading: "Review speed and page experience",
        paragraphs: [
          "Page speed affects usability. Slow pages can frustrate users, especially on mobile devices. Tools like PageSpeed Insights can highlight issues such as large images, render-blocking resources, or layout shifts.",
        ],
        subsections: [
          {
            heading: "Common performance checks",
            bullets: [
              "Compress and properly size images.",
              "Avoid unnecessary scripts and heavy animations.",
              "Check layout shift and mobile responsiveness.",
              "Test important templates, not just the homepage.",
            ],
          },
        ],
      },
      {
        heading: "Audit mobile and accessibility basics",
        paragraphs: [
          "Most sites need to work well on mobile. A technical audit should include basic accessibility checks too, because clear structure and usable interfaces help everyone.",
        ],
        bullets: [
          "Check tap targets, font size, and horizontal overflow.",
          "Confirm content is readable without zooming.",
          "Verify headings, labels, and alt text are present where needed.",
          "Test keyboard navigation for key actions.",
        ],
      },
      {
        heading: "How to prioritize fixes",
        paragraphs: [
          "Not every issue has the same impact. Fix problems that block crawling/indexing first, then improve important templates, then handle lower-impact optimizations.",
        ],
        example: {
          title: "Practical example",
          text: "A broken canonical or accidental noindex on a key page is usually more urgent than a minor speed suggestion on a low-traffic page.",
        },
      },
    ],
    takeaways: [
      "Technical SEO audits protect your content by making it crawlable, indexable, and usable.",
      "Start with indexing and crawl issues before cosmetic or low-impact fixes.",
      "Check real templates: homepage, listing pages, detail pages, and mobile views.",
      "Prioritize fixes by impact, not by the length of an audit report.",
    ],
    relatedGuideSlugs: [
      "google-search-console-guide",
      "on-page-seo-content-optimization",
      "keyword-research-search-intent",
    ],
    relatedPages: [
      { label: "SEO work", href: "/work" },
      { label: "View CV", href: "/cv" },
    ],
  },
  {
    slug: "google-search-console-guide",
    title: "Google Search Console Guide: A Practical Beginner Walkthrough",
    shortTitle: "Google Search Console Guide",
    metaTitle: "Google Search Console Guide for Beginners",
    metaDescription:
      "A practical Google Search Console guide: learn how to monitor indexing, search performance, sitemaps, and page issues.",
    summary:
      "A beginner-friendly guide to Google Search Console, including performance reports, indexing checks, sitemaps, and how to use the data for better SEO decisions.",
    category: "SEO Tools",
    primary: true,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    intro: [
      "Google Search Console is one of the most useful free SEO tools. It shows how Google sees your site, which queries bring impressions and clicks, and whether important pages have indexing issues.",
      "It does not replace keyword tools or analytics, but it gives direct search data from Google. That makes it valuable for both beginners and working SEO professionals.",
    ],
    sections: [
      {
        heading: "What Google Search Console is used for",
        paragraphs: [
          "Search Console helps you monitor search performance and technical health. It is especially useful for finding pages that are visible in search but need better titles, content, or technical fixes.",
        ],
        bullets: [
          "Track clicks, impressions, CTR, and average position.",
          "See which queries and pages appear in Google Search.",
          "Submit and monitor XML sitemaps.",
          "Inspect individual URLs for indexing status.",
          "Find crawl, indexing, and enhancement issues.",
        ],
      },
      {
        heading: "Key reports to know",
        subsections: [
          {
            heading: "Performance report",
            paragraphs: [
              "The Performance report shows how your pages perform in Google Search. You can review queries, pages, countries, devices, and dates to understand where visibility is growing or dropping.",
            ],
            example: {
              title: "Practical example",
              text: "If a page gets many impressions but a low CTR, the title or meta description may not match what searchers expect. Improving the snippet can make the result more relevant.",
            },
          },
          {
            heading: "URL Inspection tool",
            paragraphs: [
              "URL Inspection shows whether a specific URL is indexed, when it was last crawled, and which canonical Google selected. It is useful after publishing or updating important pages.",
            ],
          },
          {
            heading: "Pages / indexing report",
            paragraphs: [
              "This report shows which pages are indexed and which are not, along with reasons. Not every excluded page is a problem, but important pages should not be accidentally excluded.",
            ],
          },
          {
            heading: "Sitemaps report",
            paragraphs: [
              "You can submit your sitemap here. A sitemap helps Google discover important URLs, especially on new or growing sites.",
            ],
          },
        ],
      },
      {
        heading: "How to use Search Console for decisions",
        paragraphs: [
          "Data is only useful when it leads to action. Search Console can guide content updates, technical fixes, and page prioritization.",
        ],
        bullets: [
          "Find pages with high impressions and low CTR, then improve title/description.",
          "Find queries where a page ranks but doesn't fully answer intent, then improve content.",
          "Check indexing after publishing new pages or guides.",
          "Monitor sudden drops to catch technical or content issues early.",
        ],
      },
      {
        heading: "A simple workflow",
        bullets: [
          "Check Performance weekly or monthly for trends.",
          "Inspect new or updated URLs after publishing.",
          "Review indexing issues and fix important pages first.",
          "Use query data to improve existing content and plan new guides.",
        ],
      },
    ],
    takeaways: [
      "Google Search Console gives direct insight into how Google sees your site.",
      "Use Performance for opportunities and URL Inspection/Pages for technical checks.",
      "A sitemap helps discovery, but it does not guarantee indexing.",
      "The best use of Search Console is turning data into clear next actions.",
    ],
    relatedGuideSlugs: [
      "technical-seo-audit",
      "keyword-research-search-intent",
      "on-page-seo-content-optimization",
    ],
    relatedPages: [
      { label: "SEO case studies", href: "/work" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    slug: "local-seo-link-building",
    title: "Local SEO & Link Building: A Practical Guide",
    shortTitle: "Local SEO & Link Building",
    metaTitle: "Local SEO & Link Building Guide",
    metaDescription:
      "A practical guide to local SEO and link building: NAP consistency, local listings, citations, and how to evaluate relevant backlink opportunities.",
    summary:
      "Learn the basics of local SEO and ethical link building, including NAP consistency, citations, local relevance, and how to evaluate backlink opportunities.",
    category: "Local SEO",
    primary: true,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    intro: [
      "Local SEO helps businesses appear for location-based searches. Link building helps search engines understand trust and relevance through references from other sites. Both work best when they are accurate, relevant, and people-first.",
      "For local businesses, the basics matter: consistent business details, useful local pages, and relevant mentions from trustworthy sources.",
    ],
    sections: [
      {
        heading: "Local SEO basics",
        paragraphs: [
          "Local SEO is about making business information clear and consistent across the web. When people search for a service near them, search engines need confidence in the business name, location, contact details, and relevance.",
        ],
        bullets: [
          "Accurate business name, address, and phone number (NAP).",
          "Relevant local business categories and descriptions.",
          "Location-relevant pages and content.",
          "Consistent listings across directories and profiles.",
        ],
      },
      {
        heading: "Why NAP consistency matters",
        paragraphs: [
          "NAP stands for Name, Address, and Phone number. Inconsistent details can confuse users and weaken local trust signals. Even small differences in formatting should be reviewed and standardized where possible.",
        ],
        example: {
          title: "Practical example",
          text: "If a business uses one phone number on Google Maps and a different number on directories, customers may lose trust and search engines may struggle to connect the listings confidently.",
        },
      },
      {
        heading: "Citations and local listings",
        paragraphs: [
          "A citation is a mention of your business details online. Quality matters more than quantity. A relevant, accurate listing is more useful than dozens of low-quality directory submissions.",
        ],
        bullets: [
          "Choose relevant directories and local platforms.",
          "Keep business details consistent.",
          "Use accurate categories and descriptions.",
          "Avoid keyword-stuffed business names or descriptions.",
        ],
      },
      {
        heading: "Ethical link building",
        paragraphs: [
          "Link building should focus on relevance and trust. A good link comes from a site that makes sense for your topic, audience, or local context. Chasing random links can create risk and little value.",
        ],
        subsections: [
          {
            heading: "How to evaluate a link opportunity",
            bullets: [
              "Is the site relevant to your industry or location?",
              "Would a real person find this link useful?",
              "Is the site trustworthy and maintained?",
              "Is the link earned in a natural context?",
            ],
          },
        ],
        example: {
          title: "Practical example",
          text: "A local business featured by a relevant community website or industry partner is usually more meaningful than a generic directory with no real audience.",
        },
      },
      {
        heading: "What to avoid",
        bullets: [
          "Buying spammy links or joining link schemes.",
          "Submitting the same business to irrelevant directories.",
          "Using inconsistent NAP details across profiles.",
          "Prioritizing link volume over relevance and quality.",
        ],
      },
    ],
    takeaways: [
      "Local SEO starts with consistent, accurate business information.",
      "Relevant citations are better than large volumes of low-quality listings.",
      "Good link building is based on relevance, trust, and real usefulness.",
      "Avoid shortcuts that create noise instead of long-term value.",
    ],
    relatedGuideSlugs: [
      "keyword-research-search-intent",
      "google-search-console-guide",
      "on-page-seo-content-optimization",
    ],
    relatedPages: [
      { label: "Local SEO case study", href: "/work/local-seo-citations-backlinks" },
      { label: "SEO work", href: "/work" },
    ],
  },
  {
    slug: "visual-communication-graphic-design",
    title: "Visual Communication & Graphic Design for Clear Digital Content",
    shortTitle: "Visual Communication & Graphic Design",
    metaTitle: "Visual Communication & Graphic Design Guide",
    metaDescription:
      "A practical guide to visual communication and graphic design for digital content: hierarchy, clarity, branding, and how design supports SEO.",
    summary:
      "A practical guide to visual communication and graphic design for digital content, with a focus on clarity, hierarchy, brand consistency, and SEO support.",
    category: "Design",
    primary: false,
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 7,
    intro: [
      "Graphic design is not only about making content look attractive. In digital work, design helps people understand information quickly. Good visual communication makes a message clearer, more trustworthy, and easier to act on.",
      "For websites and content marketing, design also supports SEO. Clear layouts, readable graphics, and consistent branding can improve how people engage with a page.",
    ],
    sections: [
      {
        heading: "What visual communication means",
        paragraphs: [
          "Visual communication is the use of layout, color, typography, imagery, and hierarchy to communicate a message. The goal is not decoration — it is clarity.",
          "When a design works, people can understand the main point without effort. They know where to look first, what matters most, and what to do next.",
        ],
      },
      {
        heading: "Core principles of clear design",
        subsections: [
          {
            heading: "Hierarchy",
            paragraphs: [
              "Hierarchy shows what is most important. Size, contrast, spacing, and placement guide the eye. A headline should stand out before supporting details.",
            ],
          },
          {
            heading: "Consistency",
            paragraphs: [
              "Consistent fonts, colors, spacing, and image styles build recognition. Consistency is especially important for social media and e-commerce visuals.",
            ],
          },
          {
            heading: "Readability",
            paragraphs: [
              "A design should be easy to read on the screen where it will be used. Small social graphics need strong contrast and limited text.",
            ],
          },
          {
            heading: "Purpose",
            paragraphs: [
              "Every visual should support a goal: explain, promote, inform, or guide. If an element does not support the message, it adds noise.",
            ],
          },
        ],
      },
      {
        heading: "How design supports SEO and content",
        paragraphs: [
          "Design and SEO can work together. Search engines rely on content and structure, while users rely on clarity. A page that is easy to scan and understand can support better engagement.",
        ],
        bullets: [
          "Use clear headings and visual hierarchy that match the content structure.",
          "Add descriptive alt text for meaningful images.",
          "Compress images so pages load faster.",
          "Use graphics to explain ideas, not to replace important text.",
          "Keep branding consistent across landing pages and social content.",
        ],
        example: {
          title: "Practical example",
          text: "A blog graphic with a clear title, readable contrast, and the same brand style as the website can make the content easier to recognize when shared on social platforms.",
        },
      },
      {
        heading: "A simple design workflow",
        bullets: [
          "Define the message and audience first.",
          "Choose one main visual focus.",
          "Use a limited color and type system.",
          "Check readability at the final display size.",
          "Export in the right format and optimize file size.",
        ],
      },
    ],
    takeaways: [
      "Good design communicates clearly before it tries to impress.",
      "Hierarchy, consistency, and readability make digital content easier to use.",
      "Design supports SEO when it improves clarity, accessibility, and performance.",
      "Visuals should always serve the message and the user.",
    ],
    relatedGuideSlugs: [
      "on-page-seo-content-optimization",
      "keyword-research-search-intent",
    ],
    relatedPages: [
      { label: "Design portfolio", href: "/design" },
      { label: "SEO work", href: "/work" },
    ],
  },
  {
    slug: "junior-seo-executive-in-nepal",
    title: "Junior SEO Executive in Nepal: Role, Skills, and Career Path",
    shortTitle: "Junior SEO Executive in Nepal",
    metaTitle: "Junior SEO Executive in Nepal: Role & Skills",
    metaDescription:
      "Learn what a Junior SEO Executive in Nepal does, key SEO skills to build, tools to learn, and a practical career path for beginners in Kathmandu and beyond.",
    summary:
      "A practical guide to the Junior SEO Executive role in Nepal: responsibilities, skills, tools, and how beginners can build a credible SEO career path.",
    category: "SEO Career",
    primary: true,
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 8,
    intro: [
      "A Junior SEO Executive in Nepal usually helps improve a website's visibility in organic search. The role is practical: researching keywords, optimizing pages, checking technical issues, supporting content, and reporting performance.",
      "For beginners in Kathmandu and other cities, SEO can be a strong entry point into digital marketing because it combines content, data, and technical thinking. The key is to build real skills and show clear work, not just collect tool names.",
    ],
    sections: [
      {
        heading: "What a Junior SEO Executive does",
        paragraphs: [
          "The day-to-day work depends on the company, but most junior SEO roles focus on execution and learning. You support SEO strategy by completing tasks that improve how pages are found, understood, and measured.",
        ],
        bullets: [
          "Keyword research and search-intent mapping.",
          "On-page SEO: titles, meta descriptions, headings, internal links, and content updates.",
          "Technical checks: indexing, crawl issues, page speed, and mobile usability.",
          "Local SEO support: business listings, NAP consistency, and citation checks.",
          "Reporting: tracking clicks, impressions, CTR, and average position in Google Search Console.",
        ],
      },
      {
        heading: "Skills to build first",
        subsections: [
          {
            heading: "SEO fundamentals",
            bullets: [
              "How search engines crawl and index pages",
              "Keyword research and intent",
              "On-page optimization basics",
              "Technical SEO basics",
              "Local SEO fundamentals",
            ],
          },
          {
            heading: "Tools and data",
            bullets: [
              "Google Search Console and Google Analytics basics",
              "Keyword tools (e.g., Ubersuggest)",
              "Crawling/audit tools (e.g., Screaming Frog)",
              "PageSpeed Insights",
              "Excel/Google Sheets for reporting",
            ],
          },
          {
            heading: "Communication",
            paragraphs: [
              "SEO work needs clear communication. You should be able to explain what changed, why it changed, and how it will be measured.",
            ],
          },
        ],
        example: {
          title: "Practical example",
          text: "Instead of saying \"I did SEO on a blog\", explain the task: \"I researched search intent for a topic, updated the title/H2 structure, improved internal links to related pages, and monitored clicks/impressions in Search Console.\"",
        },
      },
      {
        heading: "A practical career path",
        paragraphs: [
          "There is no single path, but a practical progression usually looks like this:",
        ],
        bullets: [
          "Learn fundamentals: how search works, keywords, on-page SEO, and technical basics.",
          "Practice on real pages: a blog, portfolio, or demo project where you can document decisions.",
          "Build evidence: case studies, screenshots (anonymized if needed), and before/after task documentation.",
          "Apply for internships/junior roles: show process, not fake results.",
          "Grow into SEO Executive/Specialist by handling strategy, deeper audits, and reporting with confidence.",
        ],
      },
      {
        heading: "How to stand out in Nepal",
        bullets: [
          "Build a portfolio with real process case studies and clear writing.",
          "Learn local SEO and e-commerce SEO basics, which are relevant for many Nepali businesses.",
          "Use Google Search Console data when available and explain what it means.",
          "Keep your LinkedIn, CV, and portfolio consistent (same name, role, location).",
          "Avoid claiming rankings or traffic you cannot prove.",
        ],
      },
    ],
    takeaways: [
      "A Junior SEO Executive role is execution-focused: research, optimize, check, and report.",
      "Strong fundamentals and clear documentation matter more than tool-name lists.",
      "A portfolio with honest process case studies helps recruiters evaluate your skills.",
      "Consistency across your website, CV, and LinkedIn builds trust.",
    ],
    relatedGuideSlugs: [
      "keyword-research-search-intent",
      "on-page-seo-content-optimization",
      "google-search-console-guide",
    ],
    relatedPages: [
      { label: "SEO work & case studies", href: "/work" },
      { label: "About Sajal Bajracharya", href: "/" },
      { label: "View CV", href: "/cv" },
    ],
  },
  {
    slug: "junior-vs-senior-seo-executive-nepal",
    title: "Junior vs Senior SEO Executive in Nepal: Roles, Skills, and Expectations",
    shortTitle: "Junior vs Senior SEO Executive",
    metaTitle: "Junior vs Senior SEO Executive in Nepal",
    metaDescription:
      "Understand the difference between Junior and Senior SEO Executive roles in Nepal, including responsibilities, skills, and how SEO careers typically progress.",
    summary:
      "An informational guide comparing Junior and Senior SEO Executive roles in Nepal: responsibilities, decision-making, skills, and career progression.",
    category: "SEO Career",
    primary: true,
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 7,
    intro: [
      "People often see job titles like Junior SEO Executive, SEO Executive, and Senior SEO Executive in Nepal. The titles can vary by company, but the difference usually comes down to scope, independence, and responsibility.",
      "This guide explains typical differences so beginners know what to learn and businesses can set clearer expectations. It is informational, not a promise that any title guarantees specific results.",
    ],
    sections: [
      {
        heading: "Typical Junior SEO Executive responsibilities",
        paragraphs: [
          "A Junior SEO Executive usually focuses on learning and executing tasks with guidance.",
        ],
        bullets: [
          "Keyword research and content brief support.",
          "On-page updates (titles, meta descriptions, headings, internal links).",
          "Basic technical checks and issue reporting.",
          "Local listing/citation support.",
          "Preparing performance reports from tools like Google Search Console.",
        ],
      },
      {
        heading: "Typical Senior SEO Executive responsibilities",
        paragraphs: [
          "A Senior SEO Executive usually owns strategy and prioritization more independently.",
        ],
        bullets: [
          "Planning SEO strategy based on business goals and constraints.",
          "Leading technical audits and prioritizing fixes by impact.",
          "Designing content/topic clusters and internal linking strategy.",
          "Mentoring junior team members and reviewing work.",
          "Communicating trade-offs, risks, and expected outcomes clearly (without guarantees).",
        ],
      },
      {
        heading: "Skills that usually grow with seniority",
        subsections: [
          {
            heading: "From execution to judgment",
            paragraphs: [
              "Juniors focus on doing tasks correctly. Seniors focus on choosing the right tasks and sequencing them.",
            ],
          },
          {
            heading: "From reporting to insight",
            paragraphs: [
              "Juniors report metrics. Seniors interpret patterns, diagnose causes, and recommend next actions.",
            ],
          },
          {
            heading: "From checklists to strategy",
            paragraphs: [
              "Checklists are useful, but senior roles require adapting to the site type, competition, and available resources.",
            ],
          },
        ],
        example: {
          title: "Practical example",
          text: "A junior may find pages with low CTR in Search Console. A senior decides which pages to prioritize, tests title/meta improvements, and connects the change to intent and business value.",
        },
      },
      {
        heading: "How to move from junior to senior",
        bullets: [
          "Master fundamentals (intent, on-page, technical, reporting).",
          "Document real case studies with clear decisions and limitations.",
          "Learn to prioritize by impact and effort.",
          "Improve communication with developers, writers, and stakeholders.",
          "Keep learning from real data, not only theory.",
        ],
      },
    ],
    takeaways: [
      "Titles vary, but senior roles usually mean more strategy, ownership, and judgment.",
      "Juniors should focus on strong fundamentals and clean execution.",
      "Career growth comes from evidence of good decisions, not inflated claims.",
    ],
    relatedGuideSlugs: [
      "junior-seo-executive-in-nepal",
      "technical-seo-audit",
      "google-search-console-guide",
    ],
    relatedPages: [
      { label: "SEO work & case studies", href: "/work" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    slug: "common-technical-seo-issues-nepali-websites",
    title: "Common Technical SEO Issues on Nepali Websites (and How to Fix Them)",
    shortTitle: "Technical SEO Issues in Nepal",
    metaTitle: "Common Technical SEO Issues on Nepali Websites",
    metaDescription:
      "A practical guide to common technical SEO issues seen on Nepali websites, including indexing, speed, mobile usability, canonicals, and sitemap problems.",
    summary:
      "A practical checklist-style guide to common technical SEO issues on Nepali websites and how to diagnose and fix them safely.",
    category: "Technical SEO",
    primary: true,
    published: "2026-12-09",
    updated: "2026-12-09",
    readMinutes: 8,
    intro: [
      "Many Nepali business websites struggle with technical SEO basics: pages not indexing properly, slow mobile performance, unclear canonicals, or missing metadata. These issues can limit visibility even when the content is useful.",
      "This guide covers common issues and practical fixes. Every website is different, so test changes carefully and prioritize the pages that matter most.",
    ],
    sections: [
      {
        heading: "Indexing and crawl issues",
        paragraphs: [
          "If important pages are not indexed, they cannot appear in search results. Start by checking Google Search Console and the page's technical settings.",
        ],
        bullets: [
          "Accidental noindex tags on important pages.",
          "Blocked pages in robots.txt.",
          "Broken links (404s) or redirect chains.",
          "Missing or outdated XML sitemap.",
          "Wrong canonical pointing to another URL.",
        ],
        example: {
          title: "Practical example",
          text: "A service page may be published but missing from the sitemap and not linked internally. Adding it to the sitemap and linking it from relevant pages can help discovery.",
        },
      },
      {
        heading: "Slow mobile performance",
        paragraphs: [
          "Mobile users are common in Nepal, so speed and usability matter. Slow pages can hurt user experience and make crawling less efficient.",
        ],
        bullets: [
          "Large uncompressed images.",
          "Too many scripts or heavy sliders/animations.",
          "Layout shift from images or embeds without dimensions.",
          "Unoptimized fonts.",
        ],
      },
      {
        heading: "On-page technical basics missing",
        bullets: [
          "Missing or duplicate title tags/meta descriptions.",
          "Multiple H1s or unclear heading structure.",
          "Thin or duplicate pages with little unique value.",
          "Missing alt text for meaningful images.",
          "Broken Open Graph metadata (bad social previews).",
        ],
      },
      {
        heading: "Local SEO consistency issues",
        paragraphs: [
          "For local businesses, technical issues often combine with inconsistent business information.",
        ],
        bullets: [
          "Inconsistent NAP (name, address, phone) across site and listings.",
          "No clear contact/location information on the website.",
          "Separate pages targeting nearly the same local intent with duplicate content.",
        ],
      },
      {
        heading: "A safe fix order",
        bullets: [
          "Fix indexing blockers first (noindex, robots, canonicals, status codes).",
          "Make sure key pages are in the sitemap and internally linked.",
          "Improve mobile speed and layout stability.",
          "Clean up titles/headings/metadata duplicates.",
          "Monitor changes in Search Console before making more changes.",
        ],
      },
    ],
    takeaways: [
      "Most SEO gains start with fixing crawl/index and mobile usability basics.",
      "Prioritize important pages and test changes before scaling.",
      "Search Console is the best place to confirm indexing and performance signals.",
    ],
    relatedGuideSlugs: [
      "technical-seo-audit",
      "google-search-console-guide",
      "local-seo-link-building",
    ],
    relatedPages: [
      { label: "SEO tools", href: "/tools" },
      { label: "SEO work & case studies", href: "/work" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
