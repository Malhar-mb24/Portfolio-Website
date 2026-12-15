import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  MdArrowBack,
  MdArrowForward,
  MdArrowOutward,
  MdChevronLeft,
  MdChevronRight,
  MdCode,
} from "react-icons/md";
import { getProjectBySlug, projects } from "../data/projects";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";
import {
  bindScrollJumpLinks,
  enhanceProjectGallery,
} from "../lib/jquery";
import NotFoundPage from "./NotFoundPage";
import "./styles/ProjectDetailPage.css";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  const [activeFrame, setActiveFrame] = useState(0);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveFrame(0);
    if (project) {
      setDocumentMeta(
        `${project.title} — ${profile.fullName}`,
        project.description
      );
    }
  }, [project]);

  // jQuery delegated gallery selection & smooth section jump links
  useEffect(() => {
    if (!project) return;
    const cleanupGallery = enhanceProjectGallery(
      galleryRef.current,
      "project-detail-gallery",
      (index) => setActiveFrame(index)
    );
    const cleanupJump = bindScrollJumpLinks(
      pageRef.current,
      "[data-scroll-target]",
      "project-detail-jump",
      104
    );

    return () => {
      cleanupGallery();
      cleanupJump();
    };
  }, [project]);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root || !project) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const veilEl = root.querySelector<HTMLElement>(".detail-transition-veil");
      const titleEl = root.querySelector<HTMLElement>(".detail-title");
      const heroMedia = root.querySelector<HTMLElement>(".detail-hero-media");
      const heroImg = root.querySelector<HTMLElement>(".detail-hero-media img");
      const blocks = gsap.utils.toArray<HTMLElement>(".detail-reveal", root);
      const overviewBlocks = gsap.utils.toArray<HTMLElement>(
        ".detail-overview-block",
        root
      );
      const stackItems = gsap.utils.toArray<HTMLElement>(
        ".detail-stack-item",
        root
      );

      if (prefersReducedMotion) {
        if (veilEl) gsap.set(veilEl, { display: "none" });
        gsap.set([...blocks, ...overviewBlocks, ...stackItems], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        if (heroMedia) gsap.set(heroMedia, { clipPath: "inset(0% 0% 0% 0%)" });
        if (heroImg) gsap.set(heroImg, { scale: 1 });
        return;
      }

      const splitTitle = titleEl
        ? new SplitText(titleEl, {
            type: "words,lines",
            linesClass: "split-line",
          })
        : null;

      // Choreographed slower Tron-inspired opening sequence
      const openTl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (veilEl) {
        const barFill = veilEl.querySelector<HTMLElement>(
          ".detail-tron-bar-fill"
        );
        const scanLine = veilEl.querySelector<HTMLElement>(
          ".detail-tron-scanline"
        );
        const hudEl = veilEl.querySelector<HTMLElement>(".detail-tron-hud");
        const gridEl = veilEl.querySelector<HTMLElement>(".detail-tron-grid");

        gsap.set(veilEl, { yPercent: 0, autoAlpha: 1 });

        if (gridEl) {
          openTl.fromTo(
            gridEl,
            { opacity: 0, scale: 1.06 },
            { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" },
            0
          );
        }

        if (hudEl) {
          openTl.fromTo(
            hudEl,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
            0.08
          );
        }

        if (scanLine) {
          openTl.fromTo(
            scanLine,
            { yPercent: 0, opacity: 0.9 },
            {
              yPercent: 1000,
              opacity: 0.25,
              duration: 1.0,
              ease: "power1.inOut",
            },
            0.05
          );
        }

        if (barFill) {
          openTl.fromTo(
            barFill,
            { scaleX: 0 },
            { scaleX: 1, duration: 1.05, ease: "power2.inOut" },
            0.12
          );
        }

        openTl.to(
          veilEl,
          {
            yPercent: -102,
            duration: 0.85,
            ease: "power3.inOut",
          },
          1.15
        );
        openTl.set(veilEl, { autoAlpha: 0 }, 2.02);
      }

      openTl.fromTo(
        ".detail-breadcrumb",
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
        1.4
      );

      openTl.fromTo(
        ".detail-hero-badges",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.65, clearProps: "transform" },
        1.48
      );

      if (splitTitle) {
        gsap.set(titleEl, { opacity: 1 });
        openTl.fromTo(
          splitTitle.words,
          { opacity: 0, yPercent: 108 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.85,
            stagger: 0.085,
            clearProps: "transform",
          },
          1.54
        );
      }

      openTl.fromTo(
        ".detail-intro, .detail-jump-links, .detail-external-actions",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.09,
          clearProps: "transform",
        },
        1.72
      );

      if (heroMedia) {
        openTl.fromTo(
          heroMedia,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.3 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.1,
            ease: "power3.inOut",
            clearProps: "clipPath",
          },
          1.52
        );
      }

      if (heroImg) {
        openTl.fromTo(
          heroImg,
          { scale: 1.12 },
          { scale: 1, duration: 1.25, ease: "power2.out", clearProps: "transform" },
          1.56
        );
      }

      blocks.forEach((block, index) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: `detail-block-${project.slug}-${index}`,
              trigger: block,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      if (overviewBlocks.length > 0) {
        gsap.fromTo(
          overviewBlocks,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: `detail-overview-${project.slug}`,
              trigger: ".detail-overview-grid",
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (stackItems.length > 0) {
        gsap.fromTo(
          stackItems,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: `detail-stack-${project.slug}`,
              trigger: ".detail-stack-list",
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      return () => {
        openTl.kill();
        splitTitle?.revert();
      };
    },
    { scope: pageRef, dependencies: [slug] }
  );

  // Smooth fade/scale transition when switching showcase gallery frames
  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root || !project) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const frameImg = root.querySelector<HTMLElement>(
        ".detail-gallery-frame img"
      );
      if (!frameImg) return;

      gsap.fromTo(
        frameImg,
        { opacity: 0.45, scale: 1.02 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { scope: pageRef, dependencies: [activeFrame, slug] }
  );

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const currentGalleryItem = project.gallery[activeFrame] ?? project.gallery[0];

  const handleImageFallback = (
    event: React.SyntheticEvent<HTMLImageElement>,
    fallbackSrc: string
  ) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = fallbackSrc;
  };

  return (
    <div className="page-shell project-detail-page" ref={pageRef}>
      <div className="detail-transition-veil" aria-hidden="true">
        <div className="detail-tron-grid" />
        <div className="detail-tron-scanline" />
        <div className="detail-tron-hud">
          <div className="detail-tron-hud-top">
            <span className="detail-tron-status">
              SYS.LOAD // CASE STUDY {project.index}
            </span>
            <span className="detail-tron-category">{project.category}</span>
          </div>
          <p className="detail-tron-title">{project.title}</p>
          <div className="detail-tron-bar">
            <div className="detail-tron-bar-fill" />
          </div>
          <div className="detail-tron-hud-bottom">
            <span>INITIALIZING ARCHIVE MODULE</span>
            <span>{project.tools.slice(0, 3).join(" · ")}</span>
          </div>
        </div>
      </div>
      <div className="section-container">
        <nav className="detail-breadcrumb detail-hero-enter" aria-label="Breadcrumb">
          <Link to="/projects" className="ui-link detail-back-link">
            <MdArrowBack aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <span className="detail-crumb-meta">
            {project.index} // {project.category}
          </span>
        </nav>

        {/* A. Project Hero */}
        <header className="detail-hero">
          <div className="detail-hero-copy detail-hero-enter">
            <div className="detail-hero-badges">
              <span className="ui-eyebrow">
                PROJECT {project.index} // CASE STUDY
              </span>
              {project.highlightBadge && (
                <span className="detail-highlight-badge">
                  {project.highlightBadge}
                </span>
              )}
            </div>

            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-intro">{project.description}</p>

            <div className="detail-jump-links" aria-label="Section links">
              <a
                href="#overview"
                data-scroll-target="#overview"
                className="detail-jump-pill"
              >
                01 Overview
              </a>
              <a
                href="#showcase"
                data-scroll-target="#showcase"
                className="detail-jump-pill"
              >
                02 Visual Showcase
              </a>
              <a
                href="#stack"
                data-scroll-target="#stack"
                className="detail-jump-pill"
              >
                03 Technology Stack
              </a>
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="detail-external-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn ui-btn-primary"
                  >
                    <span>Live Demo</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn ui-btn-ghost"
                  >
                    <MdCode aria-hidden="true" />
                    <span>Repository</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="detail-hero-media detail-hero-enter">
            <img
              src={project.image}
              alt={project.alt}
              onError={(e) => handleImageFallback(e, project.fallbackImage)}
            />
            {project.isPlaceholderImage && (
              <span className="detail-placeholder-tag">
                Placeholder Asset — Replace With Project Screenshot
              </span>
            )}
          </div>
        </header>

        {/* B. Overview */}
        <section
          className="detail-section detail-reveal"
          id="overview"
          aria-labelledby="overview-heading"
        >
          <div className="detail-section-head">
            <span className="ui-eyebrow">01 // Project Overview</span>
            <h2 id="overview-heading">Motivation, Objective &amp; Solution</h2>
          </div>

          <div className="detail-overview-grid">
            <article className="detail-overview-block">
              <span className="detail-block-num">01</span>
              <h3>Problem / Motivation</h3>
              <p>{project.overview.motivation}</p>
            </article>
            <article className="detail-overview-block">
              <span className="detail-block-num">02</span>
              <h3>Project Objective</h3>
              <p>{project.overview.objective}</p>
            </article>
            <article className="detail-overview-block">
              <span className="detail-block-num">03</span>
              <h3>Solution Overview</h3>
              <p>{project.overview.solution}</p>
            </article>
          </div>

          <div className="detail-pending-note">
            <span className="detail-pending-label">Content Input Note:</span>{" "}
            <span>{project.overview.pendingNote}</span>
          </div>
        </section>

        {/* C. Visual Showcase */}
        <section
          className="detail-section detail-reveal"
          id="showcase"
          aria-labelledby="showcase-heading"
          ref={galleryRef}
        >
          <div className="detail-section-head detail-section-head-row">
            <div>
              <span className="ui-eyebrow">02 // Visual Showcase</span>
              <h2 id="showcase-heading">Screens &amp; System Frames</h2>
            </div>

            <div className="detail-gallery-controls">
              <button
                type="button"
                className="detail-gallery-arrow"
                aria-label="Previous showcase image"
                onClick={() =>
                  setActiveFrame(
                    (prev) =>
                      (prev - 1 + project.gallery.length) %
                      project.gallery.length
                  )
                }
              >
                <MdChevronLeft aria-hidden="true" />
              </button>
              <span className="detail-gallery-counter">
                {String(activeFrame + 1).padStart(2, "0")} /{" "}
                {String(project.gallery.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="detail-gallery-arrow"
                aria-label="Next showcase image"
                onClick={() =>
                  setActiveFrame((prev) => (prev + 1) % project.gallery.length)
                }
              >
                <MdChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          {currentGalleryItem && (
            <figure className="detail-gallery-stage">
              <div className="detail-gallery-frame">
                <img
                  src={currentGalleryItem.src}
                  alt={currentGalleryItem.alt}
                  loading="lazy"
                  onError={(e) =>
                    handleImageFallback(e, currentGalleryItem.fallbackSrc)
                  }
                />
                {currentGalleryItem.isPlaceholder && (
                  <span className="detail-placeholder-tag">
                    Placeholder Frame
                  </span>
                )}
              </div>
              <figcaption className="detail-gallery-caption">
                {currentGalleryItem.caption}
              </figcaption>
            </figure>
          )}

          <div
            className="detail-gallery-thumbs"
            role="tablist"
            aria-label="Project visual frames"
          >
            {project.gallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeFrame === idx}
                data-gallery-index={idx}
                className={`detail-gallery-thumb${
                  activeFrame === idx ? " is-active" : ""
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  onError={(e) => handleImageFallback(e, item.fallbackSrc)}
                />
                <span className="detail-thumb-index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* D. Technology Stack */}
        <section
          className="detail-section detail-reveal"
          id="stack"
          aria-labelledby="stack-heading"
        >
          <div className="detail-section-head">
            <span className="ui-eyebrow">03 // Technology Stack</span>
            <h2 id="stack-heading">Technologies Used</h2>
          </div>

          <ul className="detail-stack-list" aria-label="Technologies used">
            {project.tools.map((tool, idx) => (
              <li className="detail-stack-item" key={`${project.id}-${tool}`}>
                <span className="detail-stack-idx">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="detail-stack-name">{tool}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* E. Project Pagination */}
        <nav
          className="detail-pagination detail-reveal"
          aria-label="Project navigation"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="detail-page-link"
          >
            <span className="detail-page-dir">
              <MdArrowBack aria-hidden="true" />
              <span>Previous Project</span>
            </span>
            <strong>{prevProject.title}</strong>
          </Link>

          <Link to="/projects" className="ui-btn ui-btn-ghost detail-all-btn">
            All Projects
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="detail-page-link detail-page-link-next"
          >
            <span className="detail-page-dir">
              <span>Next Project</span>
              <MdArrowForward aria-hidden="true" />
            </span>
            <strong>{nextProject.title}</strong>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
