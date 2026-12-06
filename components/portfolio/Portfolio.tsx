"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import portrait from "@/assets/sajal-bajracharya.jpeg";
import { LinkedInIcon, MailIcon, ShareIcon } from "@/components/site/icons";
import {
  education,
  principles,
  projects,
  roles,
  skills,
} from "@/lib/content";
import { EMAIL, EMAIL_URL, LINKEDIN_URL } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger);

function TickerGroup() {
  return (
    <div className="ticker-group">
      {Array.from({ length: 2 }, (_, cycle) => (
        <div className="ticker-cycle" key={cycle}>
          <span>SEO strategy</span><b>✦</b><span>Web design</span><b>✦</b><span>Data analysis</span><b>✦</b><span>Graphic design</span><b>✦</b>
        </div>
      ))}
    </div>
  );
}

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);

  useEffect(() => {
    const closeOverlays = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof MouseEvent && socialRef.current?.contains(event.target as Node)) return;
      setSocialOpen(false);
      if (event instanceof KeyboardEvent) setMenuOpen(false);
    };
    document.addEventListener("click", closeOverlays);
    document.addEventListener("keydown", closeOverlays);
    return () => {
      document.removeEventListener("click", closeOverlays);
      document.removeEventListener("keydown", closeOverlays);
    };
  }, []);

  useEffect(() => {
    const fallback = window.setTimeout(() => {
      const loader =
        rootRef.current?.querySelector<HTMLElement>(".site-loader");
      if (loader) loader.style.display = "none";
      document.body.classList.remove("is-loading");
    }, 4500);
    return () => window.clearTimeout(fallback);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const loader = root.querySelector<HTMLElement>(".site-loader");
      const loaderMark = root.querySelector<HTMLElement>(".loader-mark");
      const brandMark = root.querySelector<HTMLElement>(".brand-mark");
      const header = root.querySelector<HTMLElement>(".site-header");

      gsap.set(".progress", { scaleX: 0, transformOrigin: "left center" });
      gsap.to(".progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.15 },
      });

      if (reducedMotion) {
        gsap.set(loader, { display: "none" });
        document.body.classList.remove("is-loading");
      } else if (loader && loaderMark && brandMark && header) {
        document.body.classList.add("is-loading");
        gsap.set(header, { autoAlpha: 0, yPercent: -100 });
        gsap.set(brandMark, { autoAlpha: 0 });
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .fromTo(loaderMark, { clipPath: "inset(100% 0 0)", rotate: -12, scale: 0.82 }, { clipPath: "inset(0% 0 0)", rotate: -5, scale: 1, duration: 0.7 })
          .from(".loader-name", { autoAlpha: 0, y: 12, duration: 0.45 }, 0.35)
          .fromTo(".loader-line-fill", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", duration: 0.85, ease: "power2.inOut" }, 0.45)
          .to(header, { autoAlpha: 1, yPercent: 0, duration: 0.55 }, 1.1)
          .add(() => {
            const source = loaderMark.getBoundingClientRect();
            const target = brandMark.getBoundingClientRect();
            gsap.to(loader, { backgroundColor: "rgba(16,16,16,0)", duration: 0.55 });
            gsap.to(loaderMark, {
              x: target.left - source.left,
              y: target.top - source.top,
              scale: target.width / source.width,
              duration: 0.85,
              ease: "power4.inOut",
              onComplete: () => {
                gsap.set(brandMark, { autoAlpha: 1 });
                gsap.set(loader, { display: "none" });
                document.body.classList.remove("is-loading");
              },
            });
          }, 1.15)
          .from(".hero-copy > *", { autoAlpha: 0, y: 28, stagger: 0.09, duration: 0.7 }, 1.35)
          .from(".portrait-frame", { autoAlpha: 0, y: 36, rotate: 2, scale: 0.96, duration: 0.9 }, 1.45)
          .from(".portrait-label", { autoAlpha: 0, y: 18, rotate: -7, duration: 0.55 }, 1.85)
          .from(".portrait-ring", { autoAlpha: 0, rotate: -25, scale: 0.65, duration: 0.8 }, 1.65);
      }

      const motionMedia = gsap.matchMedia();

      if (!reducedMotion) {
        motionMedia.add(
          {
            isDesktop: "(min-width: 901px)",
            isTablet: "(min-width: 701px) and (max-width: 900px)",
            isMobile: "(max-width: 700px)",
            canHover: "(hover: hover) and (pointer: fine)",
          },
          (context) => {
            const { isDesktop, isTablet, isMobile, canHover } = context.conditions as {
              isDesktop: boolean;
              isTablet: boolean;
              isMobile: boolean;
              canHover: boolean;
            };
            const xDistance = isDesktop ? 92 : isTablet ? 42 : 0;
            const yDistance = isDesktop ? 42 : isTablet ? 30 : 22;
            const duration = isDesktop ? 0.92 : isTablet ? 0.78 : 0.64;
            const stagger = isDesktop ? 0.12 : isTablet ? 0.09 : 0.06;
            const sectionStart = isMobile ? "top 92%" : isTablet ? "top 88%" : "top 84%";
            const cardStart = isMobile ? "top 94%" : "top 90%";
            const blur = isDesktop ? "blur(10px)" : isTablet ? "blur(5px)" : "blur(0px)";
            const tickerGroup = root.querySelector<HTMLElement>(".ticker-group");
            const tickerDuration = Math.max(18, (tickerGroup?.offsetWidth ?? window.innerWidth) / 68);
            const tickerAnimation = gsap.to(".ticker-track", {
              xPercent: -50,
              duration: tickerDuration,
              ease: "none",
              repeat: -1,
            });

            gsap.to(".portrait-ring", {
              x: isMobile ? -3 : -6,
              y: isMobile ? 3 : 6,
              rotate: isMobile ? 3 : 6,
              duration: isMobile ? 5 : 4,
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
            });

            gsap.to(".hero-copy", {
              yPercent: isMobile ? -2 : -7,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: isMobile ? 0.4 : 0.8 },
            });
            gsap.to(".portrait-wrap", {
              yPercent: isMobile ? -3 : -9,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: isMobile ? 0.4 : 0.8 },
            });

            gsap.utils.toArray<HTMLElement>(".motion-section").forEach((section) => {
              const sweep = section.querySelector<HTMLElement>(".section-sweep");
              if (sweep) {
                gsap.fromTo(sweep, { xPercent: -115, autoAlpha: 0 }, {
                  xPercent: 115,
                  autoAlpha: isMobile ? 0.42 : 0.75,
                  duration: isMobile ? 0.75 : 1.15,
                  ease: "power4.out",
                  scrollTrigger: { trigger: section, start: sectionStart, once: true },
                });
              }
            });

            gsap.utils.toArray<HTMLElement>(".motion-section .section-head").forEach((heading) => {
              gsap.from(heading.children, {
                y: yDistance,
                autoAlpha: 0,
                rotate: isDesktop ? 1.5 : 0,
                filter: blur,
                stagger,
                duration,
                ease: "power4.out",
                scrollTrigger: { trigger: heading, start: sectionStart, once: true },
              });
            });

            gsap.from("#about .about-aside", { x: -xDistance, y: isMobile ? yDistance : 0, autoAlpha: 0, rotate: isDesktop ? -2 : 0, filter: blur, duration, ease: "power4.out", scrollTrigger: { trigger: "#about", start: sectionStart, once: true } });
            gsap.from("#about .about-copy", { x: xDistance, y: yDistance, autoAlpha: 0, rotate: isDesktop ? 1.5 : 0, filter: blur, duration: duration + 0.05, ease: "power4.out", scrollTrigger: { trigger: "#about", start: sectionStart, once: true } });
            gsap.from("#about .principle", { y: yDistance, autoAlpha: 0, rotate: isDesktop ? 3 : 0, scale: isMobile ? 0.96 : 0.9, stagger, duration: duration * 0.75, ease: "back.out(1.6)", scrollTrigger: { trigger: "#about .principles", start: cardStart, once: true } });

            gsap.utils.toArray<HTMLElement>("#work .project").forEach((project, index) => {
              gsap.from(project, { x: xDistance ? (index % 2 ? xDistance : -xDistance) : 0, y: yDistance, autoAlpha: 0, rotate: isDesktop ? (index % 2 ? 2.5 : -2.5) : 0, filter: blur, duration, ease: "power4.out", scrollTrigger: { trigger: project, start: cardStart, once: true } });
              gsap.from(project.querySelectorAll(".tag"), { y: isMobile ? 8 : 12, autoAlpha: 0, scale: isMobile ? 0.92 : 0.75, stagger: stagger * 0.6, duration: duration * 0.5, ease: "back.out(1.6)", scrollTrigger: { trigger: project, start: cardStart, once: true } });
            });

            gsap.utils.toArray<HTMLElement>("#experience .role").forEach((role, index) => {
              gsap.from(role, { x: xDistance ? (index % 2 ? xDistance * 0.85 : -xDistance * 0.85) : 0, y: yDistance, autoAlpha: 0, skewX: isDesktop ? (index % 2 ? 3 : -3) : 0, filter: blur, duration, ease: "power4.out", scrollTrigger: { trigger: role, start: cardStart, once: true } });
              gsap.from(role.querySelectorAll("li"), { y: isMobile ? 8 : 14, autoAlpha: 0, stagger: stagger * 0.65, duration: duration * 0.55, scrollTrigger: { trigger: role, start: cardStart, once: true } });
            });

            gsap.from("#education .education-intro", { x: -xDistance, y: yDistance, autoAlpha: 0, rotate: isDesktop ? -2 : 0, filter: blur, duration, ease: "power4.out", scrollTrigger: { trigger: "#education", start: sectionStart, once: true } });
            gsap.utils.toArray<HTMLElement>("#education .education-card").forEach((card, index) => {
              gsap.from(card, { x: xDistance * 0.7, y: yDistance, autoAlpha: 0, rotateY: isDesktop ? -18 : isTablet ? -8 : 0, rotateZ: isDesktop ? (index % 2 ? -4 : 5) : 0, scale: isMobile ? 0.97 : 0.92, transformPerspective: 1100, duration: duration + 0.05, ease: "power4.out", scrollTrigger: { trigger: card, start: cardStart, once: true } });
            });

            gsap.from("#skills .skills-grid", { clipPath: isMobile ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)", duration, ease: "power3.inOut", scrollTrigger: { trigger: "#skills .skills-grid", start: cardStart, once: true } });
            gsap.from("#skills .skill-card", { y: yDistance * 1.35, autoAlpha: 0, rotateX: isDesktop ? -24 : isTablet ? -10 : 0, scale: isMobile ? 0.97 : 0.9, transformPerspective: 1000, stagger, duration, ease: "power4.out", scrollTrigger: { trigger: "#skills .skills-grid", start: cardStart, once: true } });

            gsap.from("#contact .contact-grid", { y: isMobile ? yDistance : 0, autoAlpha: 0, scale: isMobile ? 0.97 : 0.88, rotate: isDesktop ? -2 : 0, filter: blur, duration: duration + 0.05, ease: "power4.out", scrollTrigger: { trigger: "#contact", start: sectionStart, once: true } });
            gsap.from("#contact .button", { y: isMobile ? 10 : 20, autoAlpha: 0, scale: isMobile ? 0.94 : 0.78, rotate: isDesktop ? -5 : 0, stagger, duration: duration * 0.65, ease: "back.out(1.6)", scrollTrigger: { trigger: "#contact .contact-actions", start: cardStart, once: true } });
            gsap.from(".footer-inner > *", { y: 18, autoAlpha: 0, stagger: stagger, duration: duration * 0.7, ease: "power3.out", scrollTrigger: { trigger: "footer", start: "top 96%", once: true } });

            const portrait = root.querySelector<HTMLElement>(".portrait-wrap");
            const portraitFrame = portrait?.querySelector<HTMLElement>(".portrait-frame");
            const portraitImage = portrait?.querySelector<HTMLElement>("img");
            const portraitLabel = portrait?.querySelector<HTMLElement>(".portrait-label");
            const portraitShine = portrait?.querySelector<HTMLElement>(".portrait-shine");

            if (canHover && portrait && portraitFrame && portraitImage && portraitLabel && portraitShine) {
              gsap.set(portraitFrame, { transformPerspective: 1000, transformOrigin: "center center" });
              const frameX = gsap.quickTo(portraitFrame, "rotationX", { duration: 0.55, ease: "power3.out" });
              const frameY = gsap.quickTo(portraitFrame, "rotationY", { duration: 0.55, ease: "power3.out" });
              const imageX = gsap.quickTo(portraitImage, "xPercent", { duration: 0.75, ease: "power3.out" });
              const imageY = gsap.quickTo(portraitImage, "yPercent", { duration: 0.75, ease: "power3.out" });
              const imageScale = gsap.quickTo(portraitImage, "scale", { duration: 0.75, ease: "power3.out" });
              const labelX = gsap.quickTo(portraitLabel, "x", { duration: 0.6, ease: "power3.out" });
              const labelY = gsap.quickTo(portraitLabel, "y", { duration: 0.6, ease: "power3.out" });
              const shineX = gsap.quickTo(portraitShine, "xPercent", { duration: 0.35, ease: "power2.out" });
              const shineY = gsap.quickTo(portraitShine, "yPercent", { duration: 0.35, ease: "power2.out" });
              const shineOpacity = gsap.quickTo(portraitShine, "opacity", { duration: 0.25, ease: "power2.out" });

              const movePortrait = (event: PointerEvent) => {
                const bounds = portrait.getBoundingClientRect();
                const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
                const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
                frameX(vertical * -9);
                frameY(horizontal * 11);
                imageX(horizontal * -3.5);
                imageY(vertical * -3.5);
                imageScale(1.34);
                labelX(horizontal * 14);
                labelY(vertical * 9);
                shineX(horizontal * 34);
                shineY(vertical * 34);
                shineOpacity(0.7);
              };
              const resetPortrait = () => {
                frameX(0);
                frameY(0);
                imageX(0);
                imageY(0);
                imageScale(1.3);
                labelX(0);
                labelY(0);
                shineOpacity(0);
              };

              portrait.addEventListener("pointermove", movePortrait);
              portrait.addEventListener("pointerleave", resetPortrait);

              return () => {
                tickerAnimation.kill();
                portrait.removeEventListener("pointermove", movePortrait);
                portrait.removeEventListener("pointerleave", resetPortrait);
              };
            }

            return () => tickerAnimation.kill();
          },
        );
      }

      ScrollTrigger.refresh();
      return () => {
        motionMedia.revert();
        document.body.classList.remove("is-loading");
      };
    },
    { scope: rootRef },
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <div ref={rootRef}>
      <div className="site-loader" role="status" aria-label="Loading Sajal Bajracharya's portfolio">
        <div className="loader-stage">
          <div className="loader-mark" aria-hidden="true">SB</div>
          <p className="loader-name">Sajal Bajracharya</p>
          <div className="loader-line" aria-hidden="true"><span className="loader-line-fill" /></div>
        </div>
      </div>

      <div className="progress" aria-hidden="true" />

      <header className="site-header">
        <div className="shell nav">
          <a className="brand" href="#top" aria-label="Sajal Bajracharya, back to top" onClick={closeMenu}>
            <span className="brand-mark">SB</span><span>Sajal Bajracharya</span>
          </a>
          <button className="nav-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="nav-links" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-links" aria-label="Main navigation">
            <Link href="/work" onClick={closeMenu}>Case studies</Link>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <Link href="/design" onClick={closeMenu}>Design</Link>
            <Link href="/cv" onClick={closeMenu}>CV</Link>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk ↗</a>
          </nav>
        </div>
      </header>

      <main id="top" className="min-w-0 overflow-x-clip">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <div className="availability">Kathmandu, Nepal · Open to SEO opportunities</div>
              <h1 id="hero-title">Sajal <span>Bajracharya</span></h1>
              <p className="hero-lead">I&apos;m a <strong>Junior SEO Executive in Kathmandu, Nepal</strong>, working across keyword research, on-page SEO, technical SEO and content optimization — with a graphic design background for visual communication.</p>
              <div className="hero-actions">
                <Link className="button button--light" href="/work">View SEO work ↗</Link>
                <a className="button" href="/cv/sajal-bajracharya-cv.pdf" download>Download my CV ↓</a>
              </div>
              <div className="hero-note" aria-label="Primary disciplines"><span>01 / SEO</span><span>02 / Design</span><span>03 / Data</span></div>
            </div>
            <div className="portrait-wrap" aria-label="Portrait of Sajal Bajracharya">
              <span className="portrait-ring" aria-hidden="true" />
              <div className="portrait-frame">
                <Image src={portrait} alt="Sajal Bajracharya seated beside a window" fill loading="eager" fetchPriority="high" placeholder="blur" sizes="(max-width: 1072px) 100vw, 32rem" />
                <span className="portrait-shine" aria-hidden="true" />
              </div>
              <span className="portrait-label">SEO × Data × Design</span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track"><TickerGroup /><TickerGroup /></div></div>

        <section className="motion-section section-pad" id="about" aria-labelledby="about-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell about-grid">
            <div className="about-aside"><p className="eyebrow">Profile</p><h2 className="section-title" id="about-title">Search-first.<br />Design-aware.</h2><p>I&apos;m a Junior SEO Executive in Kathmandu, Nepal, combining keyword research, technical checks and content optimization with a graphic design background.</p></div>
            <div className="about-copy">
              <p className="manifesto">I turn search data into clear priorities, then improve the pages, content and visuals that <em>people actually use.</em></p>
              <div className="principles">
                {principles.map((principle) => <div className="principle" key={principle.title}><b>{principle.title}</b><span>{principle.copy}</span></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="motion-section work-section section-pad" id="work" aria-labelledby="work-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell">
            <div className="section-head"><div><p className="eyebrow">Selected work</p><h2 className="section-title" id="work-title">Skills<br />in practice.</h2></div><p className="section-intro">SEO projects and case studies across on-page optimization, technical checks, local SEO and e-commerce design. Client performance data is confidential; process notes are shared where possible.</p></div>
            <div className="projects">
              {projects.map((project, index) => (
                <article className="project" key={project.title}>
                  <span className="project-no">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{project.title}</h3>
                  <div className="project-copy"><p>{project.copy}</p><div className="tags">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
                </article>
              ))}
            </div>
            <div className="section-links">
              <Link className="button" href="/work">View SEO case studies ↗</Link>
              <Link className="button" href="/design">Graphic design portfolio ↗</Link>
            </div>
          </div>
        </section>

        <section className="motion-section resume-section section-pad" id="experience" aria-labelledby="experience-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell">
            <div className="section-head"><div><p className="eyebrow">Experience</p><h2 className="section-title" id="experience-title">Learning<br />by doing.</h2></div><p className="section-intro">Hands-on SEO experience in Kathmandu — keyword research, on-page optimization, technical checks, local SEO and reporting, supported by graphic design and web work.</p></div>
            <div className="timeline">
              {roles.map((role) => (
                <article className="role" key={`${role.period}-${role.title}`}>
                  <div className="role-meta">{role.period}<br />{role.location}</div>
                  <div className="role-main"><h3>{role.title}<span>{role.company}</span></h3><ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
                </article>
              ))}
            </div>
            <div className="section-links">
              <Link className="button" href="/cv">View full CV ↗</Link>
            </div>
          </div>
        </section>

        <section className="motion-section section-pad" id="education" aria-labelledby="education-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell education-grid">
            <div className="education-intro"><p className="eyebrow">Education</p><h2 className="section-title" id="education-title">Technical<br />foundation.</h2><p className="education-copy">My studies in computer science and computer applications support my work across web development, data and visual communication.</p></div>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-card" key={item.title}><small>{item.meta}</small><h3>{item.title}</h3><p>{item.copy}</p><div className="coursework">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></article>
              ))}
            </div>
          </div>
        </section>

        <section className="motion-section skills-section section-pad" id="skills" aria-labelledby="skills-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell">
            <div className="section-head"><div><p className="eyebrow">Skills</p><h2 className="section-title" id="skills-title">A connected<br />toolkit.</h2></div><p className="section-intro">The tools and methods I use for keyword research, on-page SEO, technical SEO, content optimization, local SEO and reporting — plus the design tools behind the visual work.</p></div>
            <div className="skills-grid">
              {skills.map((skill) => <article className="skill-card" key={skill.title}><small>{skill.label}</small><h3>{skill.title}</h3><ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section className="motion-section contact-section section-pad" id="contact" aria-labelledby="contact-title">
          <span className="section-sweep" aria-hidden="true" />
          <div className="shell contact-grid">
            <div><p className="eyebrow">Contact</p><h2 id="contact-title">Let&apos;s build something <span>useful.</span></h2></div>
            <div><p className="contact-copy">I&apos;m open to Junior SEO Executive, SEO Executive and SEO analyst opportunities in Kathmandu, Nepal — on-site, hybrid or remote. I&apos;m also open to roles that combine SEO with graphic design.</p><div className="contact-actions"><a className="button button--light" href={EMAIL_URL} target="_blank" rel="noreferrer">Discuss an opportunity ↗</a><a className="button" href="/cv/sajal-bajracharya-cv.pdf" download>Download my CV ↓</a><a className="button" href={LINKEDIN_URL} target="_blank" rel="me noreferrer">LinkedIn ↗</a></div><div className="contact-details"><a href={EMAIL_URL} target="_blank" rel="noreferrer">{EMAIL}</a><span>Kathmandu, Nepal</span><Link href="/work">SEO case studies</Link></div></div>
          </div>
        </section>
      </main>

      <footer><div className="shell footer-inner"><span>© 2026 Sajal Bajracharya</span><nav className="footer-links" aria-label="Footer"><Link href="/work">SEO work</Link><Link href="/design">Design</Link><Link href="/cv">CV</Link><a href="#contact">Contact</a></nav><a href="#top">Back to top ↑</a></div></footer>

      <aside className={`social-dock ${socialOpen ? "open" : ""}`} aria-label="Social links" ref={socialRef}>
        <div className="social-links" id="social-links">
          <a className="social-link" href={LINKEDIN_URL} target="_blank" rel="me noreferrer" aria-label="Open Sajal's LinkedIn profile"><span>LinkedIn</span><LinkedInIcon /></a>
          <a className="social-link" href={EMAIL_URL} target="_blank" rel="noreferrer" aria-label="Compose an email to Sajal Bajracharya in Gmail"><span>Email</span><MailIcon /></a>
        </div>
        <button className="social-toggle" type="button" aria-label={socialOpen ? "Hide social links" : "Show social links"} aria-controls="social-links" aria-expanded={socialOpen} onClick={() => setSocialOpen((open) => !open)}><ShareIcon /></button>
      </aside>
    </div>
  );
}
