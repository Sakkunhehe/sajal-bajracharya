"use client";

import { useMemo, useState } from "react";

type ChecklistItem = { id: string; label: string; note: string };

const checklistItems: ChecklistItem[] = [
  { id: "index", label: "Important page is indexable", note: "No accidental noindex and page returns 200." },
  { id: "canonical", label: "Canonical URL is correct", note: "Self-referencing canonical points to the preferred URL." },
  { id: "title", label: "Title tag is unique and clear", note: "Describes the page and matches search intent." },
  { id: "meta", label: "Meta description is useful", note: "Summarizes the page and encourages a relevant click." },
  { id: "h1", label: "One clear H1 is present", note: "Page has a single primary topic heading." },
  { id: "headings", label: "Headings follow a logical structure", note: "H2/H3 sections are easy to scan." },
  { id: "links", label: "Internal links are relevant", note: "Links help users and search engines find related pages." },
  { id: "images", label: "Images have useful alt text", note: "Meaningful images are described; decorative images use empty alt." },
  { id: "speed", label: "Page loads well on mobile", note: "Check image size, scripts, and layout stability." },
  { id: "schema", label: "Structured data matches visible content", note: "Only use schema types that reflect the page." },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function lengthTone(length: number, min: number, max: number) {
  if (length === 0) return "Neutral";
  if (length < min) return "Too short";
  if (length > max) return "Too long";
  return "Good range";
}

export function SeoTools() {
  const [title, setTitle] = useState("Sajal Bajracharya | Junior SEO Executive in Nepal");
  const [description, setDescription] = useState(
    "Sajal Bajracharya is a Junior SEO Executive in Nepal specializing in technical SEO, keyword research, on-page SEO and organic search optimization.",
  );
  const [url, setUrl] = useState("https://www.sajalbajracharya.com.np/");
  const [slugInput, setSlugInput] = useState("Technical SEO Audit Checklist for Nepali Websites");
  const [clicks, setClicks] = useState("120");
  const [impressions, setImpressions] = useState("4000");
  const [schemaType, setSchemaType] = useState("Person");
  const [schemaName, setSchemaName] = useState("Sajal Bajracharya");
  const [schemaUrl, setSchemaUrl] = useState("https://www.sajalbajracharya.com.np/");
  const [schemaDescription, setSchemaDescription] = useState(
    "Junior SEO Executive in Kathmandu, Nepal specializing in technical SEO, keyword research, and on-page SEO.",
  );
  const [robots, setRobots] = useState({ allowAll: true, disallowAdmin: true, sitemap: true });
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const ctr = useMemo(() => {
    const c = Number(clicks);
    const i = Number(impressions);
    if (!Number.isFinite(c) || !Number.isFinite(i) || i <= 0) return null;
    return (c / i) * 100;
  }, [clicks, impressions]);

  const slug = useMemo(() => slugify(slugInput), [slugInput]);

  const schema = useMemo(() => {
    const base: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": schemaType,
      name: schemaName,
      url: schemaUrl,
      description: schemaDescription,
    };
    if (schemaType === "Person") {
      base.jobTitle = "Junior SEO Executive";
      base.address = { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" };
    }
    return JSON.stringify(base, null, 2);
  }, [schemaType, schemaName, schemaUrl, schemaDescription]);

  const robotsText = useMemo(() => {
    const lines = ["User-agent: *", robots.allowAll ? "Allow: /" : "Disallow: /"];
    if (robots.disallowAdmin) lines.push("Disallow: /admin");
    if (robots.sitemap) lines.push("", "Sitemap: https://www.sajalbajracharya.com.np/sitemap.xml");
    return lines.join("\n");
  }, [robots]);

  const checkedCount = checklistItems.filter((item) => checked[item.id]).length;

  return (
    <div className="tool-grid">
      <section className="tool-card" aria-labelledby="meta-tool">
        <p className="eyebrow">Tool 01</p>
        <h2 id="meta-tool">Meta title &amp; description checker</h2>
        <p className="tool-copy">Check length and preview how your title and description may look in search results.</p>
        <label className="tool-label" htmlFor="meta-title">Title tag</label>
        <input id="meta-title" className="tool-input" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="tool-meta">
          <span>{title.length} characters</span>
          <span>{lengthTone(title.length, 50, 60)} (common range: 50–60)</span>
        </div>
        <label className="tool-label" htmlFor="meta-desc">Meta description</label>
        <textarea id="meta-desc" className="tool-input tool-input--area" value={description} onChange={(e) => setDescription(e.target.value)} />
        <div className="tool-meta">
          <span>{description.length} characters</span>
          <span>{lengthTone(description.length, 120, 160)} (common range: 120–160)</span>
        </div>
        <label className="tool-label" htmlFor="meta-url">URL</label>
        <input id="meta-url" className="tool-input" value={url} onChange={(e) => setUrl(e.target.value)} />
        <div className="serp-preview" aria-label="SERP snippet preview">
          <p className="serp-url">{url || "https://example.com/page"}</p>
          <p className="serp-title">{title || "Page title preview"}</p>
          <p className="serp-desc">{description || "Meta description preview will appear here."}</p>
        </div>
      </section>

      <section className="tool-card" aria-labelledby="slug-tool">
        <p className="eyebrow">Tool 02</p>
        <h2 id="slug-tool">URL slug generator</h2>
        <p className="tool-copy">Turn a page title into a clean, readable URL slug.</p>
        <label className="tool-label" htmlFor="slug-input">Page title / phrase</label>
        <input id="slug-input" className="tool-input" value={slugInput} onChange={(e) => setSlugInput(e.target.value)} />
        <div className="tool-result" aria-live="polite">
          <span className="tool-result-label">Slug</span>
          <code>/{slug || "your-slug"}</code>
        </div>
        <p className="tool-note">Tip: keep slugs short, descriptive, and easy to read.</p>
      </section>

      <section className="tool-card" aria-labelledby="ctr-tool">
        <p className="eyebrow">Tool 03</p>
        <h2 id="ctr-tool">CTR calculator</h2>
        <p className="tool-copy">Calculate click-through rate from clicks and impressions.</p>
        <div className="tool-split">
          <div>
            <label className="tool-label" htmlFor="ctr-clicks">Clicks</label>
            <input id="ctr-clicks" className="tool-input" inputMode="numeric" value={clicks} onChange={(e) => setClicks(e.target.value)} />
          </div>
          <div>
            <label className="tool-label" htmlFor="ctr-impressions">Impressions</label>
            <input id="ctr-impressions" className="tool-input" inputMode="numeric" value={impressions} onChange={(e) => setImpressions(e.target.value)} />
          </div>
        </div>
        <div className="tool-result" aria-live="polite">
          <span className="tool-result-label">CTR</span>
          <strong>{ctr === null ? "—" : `${ctr.toFixed(2)}%`}</strong>
        </div>
        <p className="tool-note">Formula: (Clicks ÷ Impressions) × 100.</p>
      </section>

      <section className="tool-card" aria-labelledby="checklist-tool">
        <p className="eyebrow">Tool 04</p>
        <h2 id="checklist-tool">Technical SEO checklist</h2>
        <p className="tool-copy">A practical checklist for quick page reviews. Use it as a starting point, not a full audit.</p>
        <div className="tool-progress" aria-live="polite">
          <strong>{checkedCount}/{checklistItems.length}</strong> checks completed
        </div>
        <ul className="tool-checklist">
          {checklistItems.map((item) => (
            <li key={item.id}>
              <label className="tool-check">
                <input
                  type="checkbox"
                  checked={Boolean(checked[item.id])}
                  onChange={(e) => setChecked((prev) => ({ ...prev, [item.id]: e.target.checked }))}
                />
                <span>
                  <span className="tool-check-label">{item.label}</span>
                  <span className="tool-check-note">{item.note}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="tool-card" aria-labelledby="schema-tool">
        <p className="eyebrow">Tool 05</p>
        <h2 id="schema-tool">Basic JSON-LD generator</h2>
        <p className="tool-copy">Generate a simple JSON-LD starter. Only use schema that matches visible page content.</p>
        <label className="tool-label" htmlFor="schema-type">Schema type</label>
        <select id="schema-type" className="tool-input" value={schemaType} onChange={(e) => setSchemaType(e.target.value)}>
          <option value="Person">Person</option>
          <option value="Article">Article</option>
          <option value="WebPage">WebPage</option>
          <option value="Service">Service</option>
        </select>
        <label className="tool-label" htmlFor="schema-name">Name / headline</label>
        <input id="schema-name" className="tool-input" value={schemaName} onChange={(e) => setSchemaName(e.target.value)} />
        <label className="tool-label" htmlFor="schema-url">URL</label>
        <input id="schema-url" className="tool-input" value={schemaUrl} onChange={(e) => setSchemaUrl(e.target.value)} />
        <label className="tool-label" htmlFor="schema-desc">Description</label>
        <textarea id="schema-desc" className="tool-input tool-input--area" value={schemaDescription} onChange={(e) => setSchemaDescription(e.target.value)} />
        <pre className="tool-code"><code>{schema}</code></pre>
      </section>

      <section className="tool-card" aria-labelledby="robots-tool">
        <p className="eyebrow">Tool 06</p>
        <h2 id="robots-tool">Robots.txt generator</h2>
        <p className="tool-copy">Create a simple robots.txt starter. Review before publishing.</p>
        <div className="tool-checklist">
          <label className="tool-check"><input type="checkbox" checked={robots.allowAll} onChange={(e) => setRobots((p) => ({ ...p, allowAll: e.target.checked }))} /><span><span className="tool-check-label">Allow all crawling</span><span className="tool-check-note">Uncheck to disallow all.</span></span></label>
          <label className="tool-check"><input type="checkbox" checked={robots.disallowAdmin} onChange={(e) => setRobots((p) => ({ ...p, disallowAdmin: e.target.checked }))} /><span><span className="tool-check-label">Disallow /admin</span><span className="tool-check-note">Example private path.</span></span></label>
          <label className="tool-check"><input type="checkbox" checked={robots.sitemap} onChange={(e) => setRobots((p) => ({ ...p, sitemap: e.target.checked }))} /><span><span className="tool-check-label">Include sitemap URL</span><span className="tool-check-note">Helps crawlers discover your sitemap.</span></span></label>
        </div>
        <pre className="tool-code"><code>{robotsText}</code></pre>
      </section>
    </div>
  );
}
