import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { guides } from "@/lib/guides";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  collectionPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "SEO Guides | Practical SEO & Design Articles",
  description:
    "Practical guides by Sajal Bajracharya on keyword research, on-page SEO, technical SEO audits, Google Search Console, local SEO, and visual communication for digital content.",
  path: "/guides",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

const seoGuides = guides.filter((guide) => guide.primary);
const designGuides = guides.filter((guide) => !guide.primary);

export default function GuidesPage() {
  return (
    <PageShell current="guides">
      <PageHero
        eyebrow="Guides"
        breadcrumbs={breadcrumbs}
        title={
          <>
            Practical guides
            <br />
            for SEO &amp; content.
          </>
        }
        lead="Original, practical articles on SEO fundamentals, technical checks, local search, and clear visual communication. Written to be useful, accurate, and easy to apply."
        meta={
          <>
            <span>{guides.length} guides</span>
            <span>SEO focus</span>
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
          <div className="section-head">
            <div>
              <p className="eyebrow">SEO guides</p>
              <h2 className="page-heading">
                Learn the
                <br />
                fundamentals.
              </h2>
            </div>
            <p className="page-intro">
              These five guides cover the core areas of practical SEO: keyword
              research, on-page optimization, technical audits, Google Search
              Console, and local SEO with ethical link building.
            </p>
          </div>

          <div className="case-list">
            {seoGuides.map((guide, index) => (
              <Link
                className="case-card"
                href={`/guides/${guide.slug}`}
                key={guide.slug}
              >
                <span className="case-no">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="case-card-head">
                  <h3>{guide.shortTitle}</h3>
                  <p className="case-card-meta">
                    {guide.category} · {guide.readMinutes} min read
                  </p>
                </div>
                <div className="case-card-body">
                  <p>{guide.summary}</p>
                  <div className="tags">
                    <span className="tag">{guide.category}</span>
                    <span className="tag">Practical guide</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Design guide</p>
              <h2 className="page-heading">
                Design that
                <br />
                supports content.
              </h2>
            </div>
            <p className="page-intro">
              A secondary guide on visual communication — how clear design helps
              digital content, branding, and user understanding.
            </p>
          </div>

          <div className="case-list">
            {designGuides.map((guide, index) => (
              <Link
                className="case-card"
                href={`/guides/${guide.slug}`}
                key={guide.slug}
              >
                <span className="case-no">
                  {String(seoGuides.length + index + 1).padStart(2, "0")}
                </span>
                <div className="case-card-head">
                  <h3>{guide.shortTitle}</h3>
                  <p className="case-card-meta">
                    {guide.category} · {guide.readMinutes} min read
                  </p>
                </div>
                <div className="case-card-body">
                  <p>{guide.summary}</p>
                  <div className="tags">
                    <span className="tag">{guide.category}</span>
                    <span className="tag">Visual communication</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="callout">
            <strong>A note on rankings.</strong> Search visibility depends on
            many factors — content quality, technical health, competition,
            location, and how search systems evaluate pages over time. Good SEO
            improves the signals, but no ethical SEO can guarantee a #1 position
            for every query.
          </div>

          <div className="section-links">
            <Link className="button button--light" href="/work">
              SEO case studies ↗
            </Link>
            <Link className="button" href="/design">
              Design portfolio ↗
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            collectionPageSchema({
              name: "SEO Guides | Practical SEO & Design Articles",
              description:
                "Practical guides by Sajal Bajracharya on keyword research, on-page SEO, technical SEO audits, Google Search Console, local SEO, and visual communication.",
              path: "/guides",
              items: guides.map((guide) => ({
                name: guide.shortTitle,
                path: `/guides/${guide.slug}`,
              })),
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
