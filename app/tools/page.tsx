import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { SeoTools } from "@/components/tools/SeoTools";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, webPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "Free SEO Tools",
  description:
    "Free SEO tools by Sajal Bajracharya: meta title checker, SERP preview, slug generator, CTR calculator, technical SEO checklist, JSON-LD and robots.txt generators.",
  path: "/tools",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Tools", path: "/tools" },
];

export default function ToolsPage() {
  return (
    <PageShell current="tools">
      <PageHero
        eyebrow="SEO tools"
        breadcrumbs={breadcrumbs}
        title={
          <>
            Practical SEO
            <br />
            tools.
          </>
        }
        lead="Simple browser-based SEO tools for quick checks: titles, snippets, slugs, CTR, technical SEO reviews, JSON-LD, and robots.txt. Built to be useful, not to replace a full audit."
        meta={
          <>
            <span>Free to use</span>
            <span>No sign-up</span>
            <span>Browser-based</span>
          </>
        }
      >
        <Link className="button button--light" href="/guides">
          Read SEO guides ↗
        </Link>
        <Link className="button" href="/work">
          View SEO work ↗
        </Link>
      </PageHero>

      <section className="page-section page-section--light">
        <div className="shell">
          <h2 className="page-heading">Use the tools</h2>
          <p className="page-intro">
            These tools are made for quick SEO checks and learning. They run in
            your browser and do not send your input to a server.
          </p>
          <SeoTools />
          <div className="callout">
            <strong>Note.</strong> These tools provide quick guidance. Real SEO
            decisions should also consider search intent, competition, content
            quality, technical context, and Search Console data.
          </div>
          <div className="section-links">
            <Link className="button button--light" href="/guides/technical-seo-audit">
              Technical SEO audit guide ↗
            </Link>
            <Link className="button" href="/guides/on-page-seo-content-optimization">
              On-page SEO guide ↗
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            webPageSchema({
              name: "Free SEO Tools",
              description:
                "Free browser-based SEO tools by Sajal Bajracharya for meta tags, snippets, slugs, CTR, technical checks, JSON-LD and robots.txt.",
              path: "/tools",
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
