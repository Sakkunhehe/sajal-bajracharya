import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { buildMetadata } from "@/lib/metadata";
import {
  articleSchema,
  breadcrumbSchema,
} from "@/lib/structured-data";
import { EMAIL_URL } from "@/lib/site";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return buildMetadata({
      title: "Case study not found",
      description: "This SEO case study could not be found.",
      path: `/work/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/work/${study.slug}`,
    type: "article",
    publishedTime: study.published,
    modifiedTime: study.updated,
  });
}

export default async function CaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "SEO work", path: "/work" },
    { name: study.shortTitle, path: `/work/${study.slug}` },
  ];

  return (
    <PageShell current="work">
      <PageHero
        eyebrow="Case study"
        title={study.title}
        lead={study.summary}
        breadcrumbs={breadcrumbs}
        meta={
          <>
            <span>{study.timeframe}</span>
            <span>{study.role}</span>
            <span>{study.clientType}</span>
          </>
        }
      />

      <section className="page-section">
        <div className="shell case-study-grid">
          <aside className="case-aside" aria-label="Case study summary">
            <dl>
              <div>
                <dt>Objective</dt>
                <dd>{study.objective}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{study.focus.join(", ")}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>{study.tools.join(", ")}</dd>
              </div>
            </dl>
          </aside>

          <article className="prose">
            <h2>Context</h2>
            {study.context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <div className="callout">
              <strong>About the data.</strong> {study.limitations}
            </div>

            <h2>What I did</h2>
            {study.actions.map((action) => (
              <section key={action.title}>
                <h3>{action.title}</h3>
                <p>{action.detail}</p>
              </section>
            ))}

            <h2>How I measured the work</h2>
            <ul>
              {study.measurement.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>Outcome</h2>
            {study.outcome.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>Tools used</h2>
            <div className="tags">
              {study.tools.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>

            <h2>What I&apos;d do next</h2>
            <p>{study.nextSteps}</p>

            <div className="section-links">
              <Link className="button" href="/work">
                ← All case studies
              </Link>
              <a
                className="button button--light"
                href={EMAIL_URL}
                target="_blank"
                rel="noreferrer"
              >
                Discuss an opportunity ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            articleSchema(study),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
