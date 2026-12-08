import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/cv/PrintButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/site/PageHero";
import { PageShell } from "@/components/site/PageShell";
import { education, profile, roles, skills } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  profilePageSchema,
} from "@/lib/structured-data";
import {
  EMAIL,
  EMAIL_URL,
  LINKEDIN_URL,
  LOCATION,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Curriculum Vitae (CV)",
  description:
    "CV of Sajal Bajracharya, Junior SEO Executive in Kathmandu, Nepal. Experience in keyword research, on-page SEO, technical SEO, content optimization and design.",
  path: "/cv",
});

const experience = roles.filter((role) => role.title !== "Web Design Course");
const training = roles.find((role) => role.title === "Web Design Course");

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "CV", path: "/cv" },
];

export default function CvPage() {
  return (
    <PageShell current="cv">
      <PageHero
        eyebrow="Curriculum vitae"
        breadcrumbs={breadcrumbs}
        title={
          <>
            Sajal
            <br />
            Bajracharya.
          </>
        }
        lead="Junior SEO Executive in Kathmandu, Nepal, with experience across keyword research, on-page SEO, technical SEO, content optimization, local SEO and reporting — supported by a graphic design and web background."
        meta={
          <>
            <span>{LOCATION.label}</span>
            <span>Open to SEO opportunities</span>
            <span>English · Nepali</span>
          </>
        }
      >
        <a
          className="button button--light"
          href="/cv/sajal-bajracharya-cv.pdf"
          download
        >
          Download CV (PDF) ↓
        </a>
        <PrintButton />
      </PageHero>

      <section className="page-section cv-page">
        <div className="shell">
          <article className="cv-doc">
            <header className="cv-doc-header">
              <h2 className="cv-doc-name">{profile.name}</h2>
              <p className="cv-doc-role">{profile.role}</p>
              <div className="cv-contact">
                <a href={EMAIL_URL} target="_blank" rel="noreferrer">
                  {EMAIL}
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                  WhatsApp: {WHATSAPP_NUMBER}
                </a>
                <span>{LOCATION.label}</span>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="me noreferrer"
                >
                  LinkedIn profile
                </a>
              </div>
            </header>

            <section>
              <h2>Profile</h2>
              <p>{profile.summary}</p>
            </section>

            <section>
              <h2>Experience</h2>
              {experience.map((role) => (
                <div className="cv-job" key={`${role.title}-${role.period}`}>
                  <div className="cv-job-head">
                    <h3>
                      {role.title} <span>· {role.company}</span>
                    </h3>
                    <span className="cv-date">
                      {role.period} · {role.location}
                    </span>
                  </div>
                  <ul>
                    {role.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section>
              <h2>Education</h2>
              {education.map((item) => (
                <div className="cv-job" key={item.title}>
                  <div className="cv-job-head">
                    <h3>
                      {item.title} <span>· {item.school}</span>
                    </h3>
                    <span className="cv-date">{item.period}</span>
                  </div>
                  <p>{item.copy}</p>
                </div>
              ))}
            </section>

            {training ? (
              <section>
                <h2>Training</h2>
                <div className="cv-job">
                  <div className="cv-job-head">
                    <h3>
                      {training.title} <span>· {training.company}</span>
                    </h3>
                    <span className="cv-date">{training.period}</span>
                  </div>
                  <ul>
                    {training.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </section>
            ) : null}

            <section>
              <h2>Skills</h2>
              {skills.map((group) => (
                <div className="cv-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="cv-skills">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section>
              <h2>Contact</h2>
              <p>
                Email{" "}
                <a href={EMAIL_URL} target="_blank" rel="noreferrer">
                  {EMAIL}
                </a>
                , message on{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer noopener">
                  WhatsApp ({WHATSAPP_NUMBER})
                </a>
                , or connect on{" "}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="me noreferrer"
                >
                  LinkedIn
                </a>
                . Based in {LOCATION.label}; open to on-site, hybrid and remote
                SEO roles.
              </p>
            </section>
          </article>

          <div className="cv-actions">
            <a
              className="button button--light"
              href="/cv/sajal-bajracharya-cv.pdf"
              download
            >
              Download CV (PDF) ↓
            </a>
            <Link className="button" href="/#contact">
              Discuss an opportunity ↗
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            profilePageSchema({
              name: "Curriculum Vitae — Sajal Bajracharya",
              description:
                "CV of Sajal Bajracharya, Junior SEO Executive in Kathmandu, Nepal.",
              path: "/cv",
            }),
            breadcrumbSchema(breadcrumbs),
          ],
        }}
      />
    </PageShell>
  );
}
