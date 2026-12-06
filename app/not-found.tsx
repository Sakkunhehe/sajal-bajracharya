import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found (404)",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main id="top" className="not-found">
      <div className="shell">
        <p className="eyebrow">404 / Page not found</p>
        <h1>
          This page
          <br />
          isn&apos;t here.
        </h1>
        <p>
          The link may be outdated, or the page may have moved. Use the links
          below to find the SEO work, design portfolio or contact details.
        </p>
        <div className="section-links">
          <Link className="button button--light" href="/">
            Back home
          </Link>
          <Link className="button" href="/work">
            SEO work
          </Link>
          <Link className="button" href="/design">
            Design
          </Link>
          <Link className="button" href="/cv">
            CV
          </Link>
        </div>
      </div>
    </main>
  );
}
