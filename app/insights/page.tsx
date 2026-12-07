import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  webPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "SEO, GEO & AEO Insights",
  description:
    "Practical insights on SEO, GEO and AEO by Sajal Bajracharya, a Junior SEO Executive in Kathmandu, Nepal — covering search intent, technical SEO, content quality, and visibility in AI answers.",
  path: "/insights",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Insights", path: "/insights" },
];

const topics = [
  {
    label: "01 / SEO",
    title: "Search Engine Optimization",
    copy: "SEO helps the right pages appear when people search. It starts with intent and keyword research, then connects content, on-page structure, technical health and internal links so search engines can understand a page and people can use it.",
    points: [
      "Keyword & intent research",
      "On-page optimization",
      "Technical SEO checks",
      "Internal linking",
      "Search Console monitoring",
    ],
  },
  {
    label: "02 / AEO",
    title: "Answer Engine Optimization",
    copy: "AEO focuses on making content easy to extract as a direct answer. Clear questions, concise definitions, structured headings and factual copy help search features and answer surfaces understand what a page is saying.",
    points: [
      "Clear question-led structure",
      "Concise, factual answers",
      "Useful headings & lists",
      "Schema where it matches content",
      "People-first clarity",
    ],
  },
  {
    label: "03 / GEO",
    title: "Generative Engine Optimization",
    copy: "GEO is about being understandable and credible in AI-generated answers. It builds on good SEO: accurate information, clear entity signals, helpful content, and pages that demonstrate real experience and context.",
    points: [
      "Entity & brand clarity",
      "Accurate, sourced claims",
      "Topical depth",
      "Helpful original context",
      "Trust and consistency",
    ],
  },
] as const;

const principles = [
  {
    title: "Start with intent",
    copy: "A keyword matters because of the problem behind it. The page should answer that need clearly.",
  },
  {
    title: "Make pages easy to read",
    copy: "Good structure helps users first: descriptive titles, logical headings, useful links and fast, accessible layouts.",
  },
  {
    title: "Fix the technical basics",
    copy: "Crawlability, indexing, metadata, performance and mobile usability decide whether good content can be found.",
  },
  {
    title: "Measure and improve",
    copy: "Search Console data, audits and content reviews show what to improve next. SEO is ongoing, not a one-time task.",
  },
] as const;

export default function InsightsPage() {
  return (
    <PageShell current="insights">
      <PageHero
        eyebrow="Insights"
        breadcrumbs={breadcrumbs}
        title={
          <>
            SEO, GEO
            <br />
            &amp; AEO.
          </>
        }
        lead="Practical notes on how search visibility works today — from classic SEO to answer engines and AI-generated results. Written from the perspective of a Junior SEO Executive in Kathmandu, Nepal."
        meta={
          <>
            <span>SEO</span>
            <span>AEO</span>
            <span>GEO</span>
            <span>Kathmandu, Nepal</span>
          </>
        }
      >
        <Link className="button button--light" href="/work">
          View SEO work ↗
        </Link>
        <Link className="button" href="/#contact">
          Contact me ↗
        </Link>
      </PageHero>

      <section className="page-section page-section--light">
        <div className="shell">
          <h2 className="page-heading">How search visibility is changing</h2>
          <p className="page-intro">
            People still use search engines, but they also get answers through
            featured snippets, voice results and AI-generated summaries. The
            foundation stays the same: useful, trustworthy, well-structured
            content backed by solid technical SEO.
          </p>

          <div className="design-grid">
            {topics.map((topic) => (
              <article className="design-card" key={topic.title}>
                <small>{topic.label}</small>
                <h3>{topic.title}</h3>
                <p>{topic.copy}</p>
                <ul>
                  {topic.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Practical principles</p>
              <h2 className="page-heading">
                What good
                <br />
                SEO looks like.
              </h2>
            </div>
            <p className="page-intro">
              No shortcuts — just clear priorities. These are the principles I
              use when working on keyword research, on-page SEO, technical
              checks, content optimization and reporting.
            </p>
          </div>

          <div className="design-grid">
            {principles.map((item) => (
              <article className="design-card" key={item.title}>
                <small>Practice</small>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>

          <div className="callout">
            <strong>A note on rankings.</strong> Search visibility depends on
            many factors — content quality, technical health, competition,
            location, and how search systems crawl and evaluate pages over time.
            Good SEO improves the signals, but no ethical SEO can guarantee a
            #1 position for every query.
          </div>
        </div>
      </section>

      <section className="page-section page-section--blue">
        <div className="shell design-seo">
          <div>
            <p className="eyebrow">Local context</p>
            <h2 className="page-heading">
              Junior SEO
              <br />
              Executive in Nepal.
            </h2>
          </div>
          <div>
            <p>
              I&apos;m Sajal Bajracharya, a Junior SEO Executive based in
              Kathmandu, Nepal. My work focuses on practical SEO: keyword
              research, on-page and technical SEO, content optimization, local
              SEO and Search Console reporting.
            </p>
            <p>
              This portfolio documents that process through real work areas and
              case studies. If you&apos;re looking for an SEO professional in
              Nepal who cares about clear structure, useful content and
              measurable improvement, you can view my work or get in touch.
            </p>
            <div className="section-links">
              <Link className="button button--light" href="/work">
                SEO case studies ↗
              </Link>
              <a className="button" href="/cv/sajal-bajracharya-cv.pdf" download>
                Download my CV ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({
              name: "SEO, GEO & AEO Insights",
              description:
                "Practical insights on SEO, GEO and AEO by Sajal Bajracharya, a Junior SEO Executive in Kathmandu, Nepal.",
              path: "/insights",
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
