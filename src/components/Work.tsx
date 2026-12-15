import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward, MdCode } from "react-icons/md";
import WorkImage from "./WorkImage";
import { projects } from "../data/projects";
import "./styles/Work.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Work = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const headerEl = sectionEl.querySelector(".work-header");
      const cards = gsap.utils.toArray<HTMLElement>(".work-card", sectionEl);

      if (prefersReducedMotion) {
        if (headerEl) gsap.set(headerEl, { opacity: 1, y: 0 });
        gsap.set(cards, { opacity: 1, y: 0 });
        return;
      }

      if (headerEl) {
        gsap.fromTo(
          headerEl,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: "work-header",
              trigger: headerEl,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      gsap.set(cards, { opacity: 0, y: 32 });

      const batchTriggers = ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          });
        },
      });

      return () => {
        batchTriggers.forEach((trigger) => trigger.kill());
      };
    },
    { scope: sectionRef }
  );

  return (
    <section className="work-section" id="work" ref={sectionRef}>
      <div className="work-container section-container">
        <div className="work-header ui-section-header">
          <div className="work-header-top">
            <span className="ui-eyebrow">Selected Projects</span>
            <div className="work-header-actions">
              <span className="work-count-badge">
                {String(projects.length).padStart(2, "0")} Projects
              </span>
              <Link
                to="/projects"
                className="ui-btn ui-btn-ghost work-all-link"
                data-cursor="disable"
              >
                <span>Open Showcase</span>
                <MdArrowOutward aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="work-header-main">
            <h2 className="work-heading ui-section-title">
              My <span>Work</span>
            </h2>
            <p className="ui-section-subtitle">
              Full-stack applications, AI-powered workflows, and IoT systems
              built across web, cloud, and embedded hardware.
            </p>
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <article
              className={`work-card ui-card${
                project.featured ? " work-card-featured" : ""
              }`}
              key={project.id}
            >
              <WorkImage
                image={project.image}
                alt={project.alt}
                video={project.video}
                link={project.liveUrl}
                index={project.index}
                category={project.category}
                featured={project.featured}
                highlightBadge={project.highlightBadge}
              />

              <div className="work-card-body">
                <div className="work-card-head">
                  <h3>{project.title}</h3>
                  <span className="work-card-index">#{project.index}</span>
                </div>

                <p className="work-card-desc">{project.description}</p>

                <ul className="work-card-tags" aria-label="Technologies used">
                  {project.tools.map((tool) => (
                    <li className="ui-tag" key={`${project.id}-${tool}`}>
                      {tool}
                    </li>
                  ))}
                </ul>

                <div className="work-card-actions">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="ui-btn ui-btn-primary"
                    data-cursor="disable"
                  >
                    <span>Case Study</span>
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
                      <MdCode aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
