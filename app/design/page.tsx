import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { designAreas } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  collectionPageSchema,
} from "@/lib/structured-data";
import { EMAIL_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Graphic Design Portfolio",
  description:
    "Graphic design portfolio of Sajal Bajracharya, Junior SEO Executive in Kathmandu with a graphic design background. Banners, social graphics and product visuals.",
  path: "/design",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Design", path: "/design" },
];

export default function DesignPage() {
  return (
    <PageShell current="design">
      <PageHero
        eyebrow="Graphic design"
        breadcrumbs={breadcrumbs}
        title={
          <>
            Graphic design
            <br />
            portfolio.
          </>
        }
        lead="Visual communication for e-commerce, social media and brand touchpoints — designed in Kathmandu, Nepal, with a search-aware approach to titles, alt text and page clarity."
        meta={
          <>
            <span>Graphic design background</span>
            <span>Kathmandu, Nepal</span>
            <span>Canva · Photoshop · PicsArt</span>
          </>
        }
      >
        <a
          className="button button--light"
          href={EMAIL_URL}
          target="_blank"
          rel="noreferrer"
        >
          Request design samples ↗
        </a>
        <Link className="button" href="/work">
          View SEO work ↗
        </Link>
      </PageHero>

      <section className="page-section page-section--light">
        <div className="shell">
          <h2 className="page-heading">Design practice</h2>
          <p className="page-intro">
            My design work focuses on repeatable, brand-consistent visuals for
            e-commerce and social channels. The focus is clarity: readable
            offers, a clear hierarchy and graphics that still work at small
            sizes.
          </p>

          <div className="design-grid">
            {designAreas.map((area) => (
              <article className="design-card" key={area.title}>
                <small>{area.label}</small>
                <h3>{area.title}</h3>
                <p>{area.copy}</p>
                <ul>
                  {area.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="shell design-story">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="page-heading">
              E-commerce
              <br />
              creative design.
            </h2>
            <p className="page-intro">
              During a graphic design internship at HardwarePasal / BikersPasal,
              I produced promotional banners, social media graphics, product
              listing visuals and branding materials for an e-commerce
              environment.
            </p>
            <div className="tags">
              <span className="tag">Promotional banners</span>
              <span className="tag">Social media graphics</span>
              <span className="tag">Product listing visuals</span>
              <span className="tag">Brand consistency</span>
              <span className="tag">Canva</span>
              <span className="tag">Adobe Photoshop</span>
              <span className="tag">PicsArt</span>
            </div>
          </div>
          <div className="design-note">
            <h3>About the gallery</h3>
            <p>
              Client campaign visuals and source files are not published here
              without permission. Selected design samples are available on
              request for hiring or collaboration.
            </p>
            <a
              className="button"
              href={EMAIL_URL}
              target="_blank"
              rel="noreferrer"
            >
              Request samples ↗
            </a>
          </div>
        </div>
      </section>

      <section className="page-section page-section--blue">
        <div className="shell design-seo">
          <div>
            <p className="eyebrow">Design + search</p>
            <h2 className="page-heading">
              Visual work
              <br />
              that supports SEO.
            </h2>
          </div>
          <div>
            <p>
              Design and search are connected. Descriptive image alt text,
              readable headings, clear page structure and consistent branding
              all help people understand a page — and help search engines
              interpret it.
            </p>
            <p>
              My SEO work adds keyword research, on-page optimization, technical
              checks and Search Console reporting to the visual side, so design
              decisions are made with the page&apos;s purpose in mind.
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
            collectionPageSchema({
              name: "Graphic Design Portfolio",
              description:
                "Graphic design portfolio of Sajal Bajracharya, Junior SEO Executive in Kathmandu with a graphic design background. Promotional banners, social media graphics, product listing visuals and brand consistency.",
              path: "/design",
              items: [],
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
