"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  EMAIL_URL,
  LINKEDIN_URL,
  navLinks,
} from "@/lib/site";
import { LinkedInIcon, MailIcon, ShareIcon } from "./icons";

type PageShellProps = {
  children: ReactNode;
  current?: "work" | "design" | "cv" | "guides" | "tools";
};

export function PageShell({ children, current }: PageShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const socialRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOverlays = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (
        event instanceof MouseEvent &&
        socialRef.current?.contains(event.target as Node)
      ) {
        return;
      }
      if (
        event instanceof MouseEvent &&
        headerRef.current?.contains(event.target as Node)
      ) {
        return;
      }
      setSocialOpen(false);
      setMenuOpen(false);
    };
    document.addEventListener("click", closeOverlays);
    document.addEventListener("keydown", closeOverlays);
    return () => {
      document.removeEventListener("click", closeOverlays);
      document.removeEventListener("keydown", closeOverlays);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const isCurrent = (href: string) =>
    (current === "work" && href === "/work") ||
    (current === "guides" && href === "/guides") ||
    (current === "tools" && href === "/tools") ||
    (current === "design" && href === "/design") ||
    (current === "cv" && href === "/cv");

  return (
    <div>
      <header className="site-header" ref={headerRef}>
        <div className="shell nav">
          <Link
            className="brand"
            href="/"
            aria-label="Sajal Bajracharya, back to homepage"
            onClick={closeMenu}
          >
            <span className="brand-mark">SB</span>
            <span>Sajal Bajracharya</span>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="page-nav-links"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            className={`nav-links ${menuOpen ? "open" : ""}`}
            id="page-nav-links"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={isCurrent(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="nav-cta"
              href="/#contact"
              onClick={closeMenu}
            >
              Let&apos;s talk ↗
            </Link>
          </nav>
        </div>
      </header>

      <main id="top" className="page-main">
        {children}
      </main>

      <footer>
        <div className="shell footer-inner">
          <span>© 2026 Sajal Bajracharya</span>
          <nav className="footer-links" aria-label="Footer">
            <Link href="/work">SEO work</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/tools">Tools</Link>
            <Link href="/design">Design</Link>
            <Link href="/cv">CV</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <aside
        className={`social-dock ${socialOpen ? "open" : ""}`}
        aria-label="Social links"
        ref={socialRef}
      >
        <div className="social-links" id="page-social-links">
          <a
            className="social-link"
            href={LINKEDIN_URL}
            target="_blank"
            rel="me noreferrer"
            aria-label="Open Sajal's LinkedIn profile"
          >
            <span>LinkedIn</span>
            <LinkedInIcon />
          </a>
          <a
            className="social-link"
            href={EMAIL_URL}
            aria-label="Email Sajal Bajracharya"
          >
            <span>Email</span>
            <MailIcon />
          </a>
        </div>
        <button
          className="social-toggle"
          type="button"
          aria-label={socialOpen ? "Hide social links" : "Show social links"}
          aria-controls="page-social-links"
          aria-expanded={socialOpen}
          onClick={() => setSocialOpen((open) => !open)}
        >
          <ShareIcon />
        </button>
      </aside>
    </div>
  );
}
