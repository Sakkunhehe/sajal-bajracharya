import Link from "next/link";
import { EMAIL_URL } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="shell cta-grid">
        <div>
          <p className="eyebrow">Next step</p>
          <h2 id="cta-title">
            Discuss an
            <br />
            opportunity.
          </h2>
        </div>
        <div>
          <p>
            I&apos;m open to Junior SEO Executive, SEO Executive and SEO
            analyst opportunities in Kathmandu, Nepal. Send a short note about
            the role, team or project.
          </p>
          <div className="contact-actions">
            <a
              className="button button--light"
              href={EMAIL_URL}
              target="_blank"
              rel="noreferrer"
            >
              Email me ↗
            </a>
            <Link className="button" href="/cv">
              Download my CV ↓
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
