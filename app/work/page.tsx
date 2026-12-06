import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { caseStudies } from "@/lib/case-studies";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  collectionPageSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "SEO Projects & Case Studies",
  description:
    "SEO projects and process case studies by Sajal Bajracharya, Junior SEO Executive in Kathmandu, Nepal — keyword research, on-page SEO, technical SEO, local SEO.",
  path: "/work",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "SEO work", path: "/work" },
];

export default function WorkPage() {
  return (
    <PageShell current="work">
      <PageHero
        eyebrow="SEO work"
        breadcrumbs={breadcrumbs}
        title={
          <>
            SEO projects
            <br />
            &amp; case studies.
          </>
        }
        lead="Process case studies from client SEO work in Kathmandu, Nepal — keyword research, on-page optimization, technical checks, local SEO and reporting. Client data is confidential, so the focus is on the work and the decisions behind it."
        meta={
          <>
            <span>Junior SEO Executive</span>
            <span>Arksh Group Pvt. Ltd.</span>
            <span>Kathmandu, Nepal</span>
          </>
        }
      >
        <Link className="button button--light" href="/#contact">
          Discuss an opportunity ↗
        </Link>
        <a className="button" href="/cv/sajal-bajracharya-cv.pdf" download>
          Download my CV ↓
        </a>
      </PageHero>

      <section className="page-section page-section--light">
        <div className="shell">
          <h2 className="page-heading">Process-first case studies</h2>
          <p className="page-intro">
            Each case study covers the objective, context, actions, tools and
            how the work was measured. No traffic, ranking or revenue figures
            are published because the client work is confidential.
          </p>

          <div className="case-list">
            {caseStudies.map((study, index) => (
              <Link
                className="case-card"
                href={`/work/${study.slug}`}
                key={study.slug}
              >
                <span className="case-no">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="case-card-head">
                  <h3>{study.shortTitle}</h3>
                  <p className="case-card-meta">
                    {study.timeframe} · {study.clientType}
                  </p>
                </div>
                <div className="case-card-body">
                  <p>{study.summary}</p>
                  <div className="tags">
                    {study.focus.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="callout">
            <strong>About these case studies.</strong> Client names, URLs and
            performance data are withheld. These pages describe the process,
            tools and decisions behind the work. They do not claim specific
            traffic, ranking or revenue results.
          </div>

          <div className="section-links">
            <Link className="button" href="/design">
              Graphic design portfolio ↗
            </Link>
            <Link className="button" href="/cv">
              View my CV ↗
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
              name: "SEO Projects & Case Studies",
              description:
                "SEO process case studies by Sajal Bajracharya, Junior SEO Executive in Kathmandu, Nepal.",
              path: "/work",
              items: caseStudies.map((study) => ({
                name: study.shortTitle,
                path: `/work/${study.slug}`,
              })),
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
