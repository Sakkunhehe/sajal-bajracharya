import { EMAIL_URL, WHATSAPP_URL } from "@/lib/site";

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
            <a
              className="button"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              WhatsApp ↗
            </a>
            <a className="button" href="/cv/sajal-bajracharya-cv.pdf" download>
              Download my CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
