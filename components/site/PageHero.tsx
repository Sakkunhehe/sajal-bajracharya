import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  meta?: ReactNode;
  breadcrumbs?: { name: string; path: string }[];
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  meta,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="shell">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title" id="page-title">
          {title}
        </h1>
        <p className="page-lead">{lead}</p>
        {meta ? <div className="page-meta">{meta}</div> : null}
        {children ? <div className="page-hero-actions">{children}</div> : null}
      </div>
    </section>
  );
}
