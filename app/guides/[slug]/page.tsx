import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { getGuide, guides } from "@/lib/guides";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  guideArticleSchema,
  webPageSchema,
} from "@/lib/structured-data";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    return buildMetadata({
      title: "Guide not found",
      description: "This guide could not be found.",
      path: `/guides/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    type: "article",
    publishedTime: guide.published,
    modifiedTime: guide.updated,
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.shortTitle, path: `/guides/${guide.slug}` },
  ];

  const relatedGuides = guide.relatedGuideSlugs
    .map((relatedSlug) => guides.find((item) => item.slug === relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <PageShell current="guides">
      <PageHero
        eyebrow="Guide"
        breadcrumbs={breadcrumbs}
        title={guide.title}
        lead={guide.summary}
        meta={
          <>
            <span>{guide.category}</span>
            <span>{guide.primary ? "SEO focus" : "Design"}</span>
            <span>{guide.readMinutes} min read</span>
          </>
        }
      >
        <Link className="button button--light" href="/guides">
          ← All guides
        </Link>
        <Link className="button" href="/work">
          SEO work ↗
        </Link>
      </PageHero>

      <article className="page-section page-section--white">
        <div className="shell case-study-grid">
          <aside className="case-aside" aria-label="Guide details">
            <dl>
              <div>
                <dt>Topic</dt>
                <dd>{guide.category}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{guide.primary ? "Primary SEO guide" : "Secondary design guide"}</dd>
              </div>
              <div>
                <dt>Updated</dt>
                <dd>
                  {new Date(guide.updated).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </dd>
              </div>
              <div>
                <dt>Related pages</dt>
                <dd>
                  <ul className="case-list">
                    {guide.relatedPages.map((page) => (
                      <li key={page.href}>
                        <Link className="text-link" href={page.href}>
                          {page.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="prose">
            <h2 id="introduction">Introduction</h2>
            {guide.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {guide.sections.map((section) => (
              <section key={section.heading} aria-labelledby={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
                <h2 id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul className="case-list">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.example ? (
                  <div className="callout">
                    <strong>{section.example.title}.</strong> {section.example.text}
                  </div>
                ) : null}
                {section.subsections?.map((subsection) => (
                  <div key={subsection.heading}>
                    <h3>{subsection.heading}</h3>
                    {subsection.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {subsection.bullets ? (
                      <ul className="case-list">
                        {subsection.bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {subsection.example ? (
                      <div className="callout">
                        <strong>{subsection.example.title}.</strong> {subsection.example.text}
                      </div>
                    ) : null}
                  </div>
                ))}
              </section>
            ))}

            <h2 id="conclusion">Conclusion</h2>
            <p>
              {guide.primary
                ? "Good SEO is practical: understand the searcher, make the page clear, and fix the issues that matter most. Use this guide as a checklist you can apply to real pages, then measure what changes over time."
                : "Good design makes information easier to understand and act on. When visuals support the message, they also support the performance of the content around them."}
            </p>
            <ul className="case-list">
              {guide.takeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="callout">
              <strong>Note.</strong> This guide is for general learning. Search
              visibility depends on many factors, including content quality,
              competition, technical health, and changes in search systems. No
              ethical SEO practice can guarantee a specific ranking.
            </div>

            {relatedGuides.length > 0 ? (
              <>
                <h2 id="related-guides">Related guides</h2>
                <p>Continue with a related topic:</p>
                <ul className="case-list">
                  {relatedGuides.map((item) => (
                    <li key={item.slug}>
                      <Link className="text-link" href={`/guides/${item.slug}`}>
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <p>
              <Link className="button button--light" href="/guides">
                ← Back to all guides
              </Link>
            </p>
          </div>
        </div>
      </article>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({
              name: `${guide.metaTitle} | ${guide.category}`,
              description: guide.metaDescription,
              path: `/guides/${guide.slug}`,
            }),
            breadcrumbSchema(breadcrumbs),
            guideArticleSchema(guide),
          ],
        }}
      />
    </PageShell>
  );
}
