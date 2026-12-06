export type Project = {
  title: string;
  copy: string;
  tags: string[];
};

export type Role = {
  period: string;
  location: string;
  title: string;
  company: string;
  points: string[];
};

export type EducationItem = {
  meta: string;
  period: string;
  title: string;
  school: string;
  copy: string;
  tags: string[];
};

export type SkillGroup = {
  label: string;
  title: string;
  items: string[];
};

export type Principle = {
  title: string;
  copy: string;
};

export type DesignArea = {
  label: string;
  title: string;
  copy: string;
  tools: string[];
};

export const profile = {
  name: "Sajal Bajracharya",
  role: "Junior SEO Executive",
  location: "Kathmandu, Nepal",
  summary:
    "Junior SEO Executive with experience in keyword research, on-page SEO, technical SEO, content optimization, local SEO and reporting. Background in graphic design, web technology and data analysis. Based in Kathmandu, Nepal.",
};

export const projects: Project[] = [
  {
    title: "On-page SEO & content optimization",
    copy: "Improving page titles, meta descriptions, heading structure, internal links and body content so pages match search intent and are easier to crawl and understand.",
    tags: [
      "Keyword research",
      "On-page SEO",
      "Content optimization",
      "Internal linking",
    ],
  },
  {
    title: "Technical SEO checks & search monitoring",
    copy: "Using Google Search Console, Screaming Frog and PageSpeed Insights to review indexing, crawlability, site performance and search visibility.",
    tags: [
      "Technical SEO",
      "Google Search Console",
      "Screaming Frog",
      "PageSpeed Insights",
    ],
  },
  {
    title: "Local SEO & backlink foundations",
    copy: "Building business directory and local listing citations with consistent NAP information, and researching relevant backlink opportunities.",
    tags: [
      "Local SEO",
      "Link building",
      "NAP consistency",
      "Competitor research",
    ],
  },
  {
    title: "E-commerce & social media design",
    copy: "Producing promotional banners, product listing visuals and social media graphics while maintaining consistent branding across platforms.",
    tags: ["Canva", "Adobe Photoshop", "PicsArt", "Brand consistency"],
  },
];

export const roles: Role[] = [
  {
    period: "Mar 2026 — Present",
    location: "Kathmandu, Nepal",
    title: "Junior SEO Executive",
    company: "Arksh Group Pvt. Ltd.",
    points: [
      "Execute SEO strategies across client websites to improve organic search visibility and website performance.",
      "Conduct keyword research and implement on-page optimization across pages, blogs and product listings.",
      "Manage meta information, heading structures, internal links and keyword placement.",
      "Monitor indexing, search performance and technical issues using Google Search Console.",
      "Run competitor research, technical SEO checks and backlink-building activities.",
      "Analyze SEO performance data and prepare reports on clicks, impressions, CTR and average position.",
    ],
  },
  {
    period: "Dec 2025 — Mar 2026",
    location: "Kathmandu, Nepal",
    title: "SEO Intern",
    company: "Arksh Group Pvt. Ltd.",
    points: [
      "Conducted keyword research in Ubersuggest to identify search terms and content opportunities.",
      "Optimized meta titles, meta descriptions, headings, URLs, image alt text and internal links.",
      "Created and updated SEO-friendly blog articles, product descriptions and website content based on search intent.",
      "Performed technical checks with Google Search Console, Screaming Frog and PageSpeed Insights.",
      "Built backlinks through business directories and local listings with consistent NAP information.",
      "Prepared SEO reports covering clicks, impressions, CTR, average position and keyword performance.",
    ],
  },
  {
    period: "Sep 2025 — Dec 2025",
    location: "Kathmandu, Nepal",
    title: "Graphic Design Intern",
    company: "HardwarePasal / BikersPasal",
    points: [
      "Designed promotional banners, social media graphics, product listing visuals and branding materials.",
      "Used Canva, Adobe Photoshop and PicsArt to produce e-commerce and campaign creatives.",
      "Maintained consistent visual branding across product and social media touchpoints.",
    ],
  },
  {
    period: "2022 — Present",
    location: "Academic projects",
    title: "Data Analysis Coursework",
    company: "BCA, Trinity International College",
    points: [
      "Use SQL and Excel for data cleaning, analysis and reporting.",
      "Complete academic projects involving visualization and database management.",
      "Apply data-analysis skills to practical reporting scenarios.",
    ],
  },
  {
    period: "May 2019 — Sep 2019",
    location: "Training",
    title: "Web Design Course",
    company: "IT Training Nepal",
    points: [
      "Learned HTML, CSS, JavaScript and responsive web design.",
      "Built and deployed training websites with attention to UI/UX and cross-browser compatibility.",
      "Applied basic website optimization principles.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    meta: "Jan 2022 — Present · Trinity International College",
    period: "Jan 2022 — Present",
    title: "Bachelor in Computer Application",
    school: "Trinity International College",
    copy: "Building practical knowledge across programming, web technologies, data analysis and database management through coursework and academic projects.",
    tags: [
      "Programming",
      "Web development",
      "SQL",
      "Data analysis",
      "Databases",
    ],
  },
  {
    meta: "Oct 2019 — Feb 2021 · Trinity International College",
    period: "Oct 2019 — Feb 2021",
    title: "+2 Science",
    school: "Trinity International College",
    copy: "Completed higher-secondary science studies with a major in Computer Science.",
    tags: ["Computer Science", "Science"],
  },
];

export const skills: SkillGroup[] = [
  {
    label: "01 / Search",
    title: "SEO & content",
    items: [
      "Keyword research",
      "Search intent",
      "On-page SEO",
      "Technical SEO",
      "Content optimization",
      "Internal linking",
      "Meta titles & descriptions",
      "Competitor analysis",
    ],
  },
  {
    label: "02 / Tools",
    title: "SEO tools & reporting",
    items: [
      "Google Search Console",
      "Screaming Frog",
      "Ubersuggest",
      "PageSpeed Insights",
      "Local SEO",
      "Link building",
      "SEO reporting",
      "Excel & Google Sheets",
    ],
  },
  {
    label: "03 / Visual & web",
    title: "Design, web & data",
    items: [
      "Canva",
      "Adobe Photoshop",
      "PicsArt",
      "Social media graphics",
      "HTML & CSS",
      "JavaScript basics",
      "SQL & Excel",
      "Visual communication",
    ],
  },
];

export const principles: Principle[] = [
  {
    title: "Search intent",
    copy: "Start with what people are looking for, not just the keyword.",
  },
  {
    title: "Technical clarity",
    copy: "Check indexing, crawlability and page experience before scaling content.",
  },
  {
    title: "Continuous learning",
    copy: "Use Search Console data and testing to refine priorities over time.",
  },
];

export const designAreas: DesignArea[] = [
  {
    label: "01 / Campaigns",
    title: "Promotional banners",
    copy: "E-commerce and social campaign banners built for clear hierarchy, readable offers and consistent brand colour.",
    tools: ["Canva", "Adobe Photoshop", "PicsArt"],
  },
  {
    label: "02 / Social",
    title: "Social media graphics",
    copy: "Post and story graphics adapted to each platform while keeping the same visual language across a campaign.",
    tools: ["Canva", "Photoshop", "PicsArt"],
  },
  {
    label: "03 / Product",
    title: "Product listing visuals",
    copy: "Product images and listing graphics designed to make specifications, offers and categories easier to scan.",
    tools: ["Photoshop", "Canva"],
  },
  {
    label: "04 / Systems",
    title: "Brand consistency",
    copy: "Reusable templates, colour and type choices, and naming conventions that keep repeated design work coherent.",
    tools: ["Canva", "Photoshop"],
  },
];
