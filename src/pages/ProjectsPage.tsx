import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";
import { enhanceProjectShowcase } from "../lib/jquery";
import "./styles/ProjectsPage.css";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const ProjectsPage = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDocumentMeta(
      `Projects — ${profile.fullName}`,
      "Project showcase featuring GymZilla, Prometheum Opus, Ember, LinkedIn Post Automator, and ESP32-CAM Image Capture System."
    );
  }, []);

  // jQuery delegated showcase interaction enhancements
  useEffect(() => {
    return enhanceProjectShowcase(showcaseRef.current, "projects-gallery");
  }, []);

  // GSAP choreographed opening sequence + ScrollTrigger image mask reveals
  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const items = gsap.utils.toArray<HTMLElement>(".showcase-item", root);
      const mediaFrames = gsap.utils.toArray<HTMLElement>(
        ".showcase-media",
        root
      );
      const images = gsap.utils.toArray<HTMLElement>(
        ".showcase-media img",
        root
      );
      const ruleEl = root.querySelector<HTMLElement>(".projects-enter-rule");
      const titleEl = root.querySelector<HTMLElement>(".projects-page-title");

      if (prefersReducedMotion) {
        if (ruleEl) gsap.set(ruleEl, { scaleX: 1, opacity: 1 });
        gsap.set(
          ".projects-page-top, .projects-page-title, .projects-page-subtitle",
          { opacity: 1, y: 0, clearProps: "transform" }
        );
        gsap.set(items, { opacity: 1, y: 0, clearProps: "transform" });
        gsap.set(mediaFrames, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(images, { scale: 1, clearProps: "transform" });
        return;
      }

      const splitTitle = titleEl
        ? new SplitText(titleEl, {
            type: "words,lines",
            linesClass: "split-line",
          })
        : null;

      // 1. Opening sequence for header + first featured project above the fold
      const introTl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      introTl
        .fromTo(
          ".projects-page-top",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: "transform" },
          0.04
        );

      if (splitTitle) {
        gsap.set(titleEl, { opacity: 1 });
        introTl.fromTo(
          splitTitle.words,
          { opacity: 0, yPercent: 105 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.65,
            stagger: 0.055,
            clearProps: "transform",
          },
          0.08
        );
      }

      introTl.fromTo(
        ".projects-page-subtitle",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
        0.22
      );

      if (ruleEl) {
        introTl.fromTo(
          ruleEl,
          { scaleX: 0, opacity: 0.35 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.75,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          0.18
        );
      }

      // Animate first showcase item immediately as part of page opening
      const firstItem = items[0];
      if (firstItem) {
        const firstMedia = firstItem.querySelector<HTMLElement>(".showcase-media");
        const firstImg = firstItem.querySelector<HTMLElement>(".showcase-media img");
        const firstBodyParts = firstItem.querySelectorAll<HTMLElement>(
          ".showcase-meta-row, .showcase-title, .showcase-desc, .showcase-tags, .showcase-actions"
        );

        if (firstMedia) {
          introTl.fromTo(
            firstMedia,
            { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.85,
              ease: "power3.inOut",
              clearProps: "clipPath",
            },
            0.28
          );
        }

        if (firstImg) {
          introTl.fromTo(
            firstImg,
            { scale: 1.09 },
            { scale: 1, duration: 0.95, ease: "power2.out", clearProps: "transform" },
            0.3
          );
        }

        if (firstBodyParts.length > 0) {
          introTl.fromTo(
            firstBodyParts,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform",
            },
            0.4
          );
        }
      }

      // 2. ScrollTrigger reveals for remaining projects
      items.slice(1).forEach((item, offsetIdx) => {
        const index = offsetIdx + 1;
        const media = item.querySelector<HTMLElement>(".showcase-media");
        const img = item.querySelector<HTMLElement>(".showcase-media img");
        const bodyParts = item.querySelectorAll<HTMLElement>(
          ".showcase-meta-row, .showcase-title, .showcase-desc, .showcase-tags, .showcase-actions"
        );

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.8,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: {
                id: `showcase-media-${index}`,
                trigger: item,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 0.9,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                id: `showcase-img-${index}`,
                trigger: item,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (bodyParts.length > 0) {
          gsap.fromTo(
            bodyParts,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.055,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                id: `showcase-body-${index}`,
                trigger: item,
                start: "top 84%",
                once: true,
              },
            }
          );
        }
      });

      return () => {
        introTl.kill();
        splitTitle?.revert();
      };
    },
    { scope: pageRef }
  );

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
    <div className="page-shell projects-page" ref={pageRef}>
      <div className="section-container">
        <header className="projects-page-header">
          <div className="projects-page-top">
            <span className="ui-eyebrow">Projects // Editorial Archive</span>
            <span className="projects-count-tag">
              {String(projects.length).padStart(2, "0")} Approved Builds
            </span>
          </div>
          <h1 className="ui-section-title projects-page-title">
            Selected <span>Projects</span>
          </h1>
          <p className="ui-section-subtitle projects-page-subtitle">
            Full-stack web applications, media intelligence pipelines, AI
            integrations, and embedded IoT systems. Select any entry for a full
            case study.
          </p>
          <div className="projects-enter-rule" aria-hidden="true" />
        </header>

        <div className="showcase-list" ref={showcaseRef}>
          {projects.map((project, idx) => {
            const layoutVariant =
              idx === 0
                ? "showcase-item-feature"
                : idx === 1
                ? "showcase-item-reverse"
                : idx === 2 || idx === 3
                ? "showcase-item-split"
                : "showcase-item-wide";

            return (
              <article
                key={project.id}
                className={`showcase-item ${layoutVariant}`}
                data-project-slug={project.slug}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="showcase-media"
                  aria-label={`View ${project.title} project case study`}
                  data-cursor="disable"
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading={idx === 0 ? "eager" : "lazy"}
                    onError={(e) =>
                      handleImageFallback(e, project.fallbackImage)
                    }
                  />
                  <div className="showcase-media-overlay" aria-hidden="true" />
                  <div className="showcase-media-meta">
                    <span className="showcase-index-pill">{project.index}</span>
                    {project.isPlaceholderImage && (
                      <span className="showcase-placeholder-pill">
                        Placeholder Visual
                      </span>
                    )}
                  </div>
                </Link>

                <div className="showcase-body">
                  <div className="showcase-meta-row">
                    <span className="showcase-category">{project.category}</span>
                    {project.highlightBadge && (
                      <span className="showcase-highlight">
                        {project.highlightBadge}
                      </span>
                    )}
                  </div>

                  <h2 className="showcase-title">
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>

                  <p className="showcase-desc">{project.description}</p>

                  <ul
                    className="showcase-tags"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.tools.map((tool) => (
                      <li
                        className="ui-tag"
                        key={`${project.id}-showcase-${tool}`}
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  <div className="showcase-actions">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="ui-btn ui-btn-primary"
                      data-cursor="disable"
                    >
                      <span>View Project</span>
                      <MdArrowOutward aria-hidden="true" />
                    </Link>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ui-btn ui-btn-ghost"
                        data-cursor="disable"
                      >
                        <span>Repository</span>
                        <MdArrowOutward aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ui-btn ui-btn-ghost"
                        data-cursor="disable"
                      >
                        <span>Live Demo</span>
                        <MdArrowOutward aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
