import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdCode, MdMemory } from "react-icons/md";
import { capabilitiesContent, CapabilityItem } from "../data/capabilities";
import "./styles/WhatIDo.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WhatIDo = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<CapabilityItem["id"]>("develop");

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const stageEl = sectionEl.querySelector(".what-stage");
      const headerEl = sectionEl.querySelector(".what-header");
      const items = gsap.utils.toArray<HTMLElement>(
        ".what-capability",
        sectionEl
      );

      if (prefersReducedMotion) {
        if (stageEl) gsap.set(stageEl, { opacity: 1, y: 0 });
        if (headerEl) {
          gsap.set(headerEl, { opacity: 1, y: 0, clearProps: "transform" });
        }
        gsap.set(items, { opacity: 1, y: 0, clearProps: "transform" });
        return;
      }

      if (stageEl) {
        gsap.fromTo(
          stageEl,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: "what-stage",
              trigger: sectionEl,
              start: "top 82%",
              once: true,
            },
          }
        );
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
              id: "what-header",
              trigger: headerEl,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "what-cards",
            trigger: ".what-list",
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="whatIDO" id="what-i-do" ref={sectionRef}>
      <div className="what-container section-container">
        <div className="what-layout">
          <div className="what-stage" aria-hidden="true">
            <div className="what-stage-ambient" />
            <div className="what-stage-top">
              <span className="what-stage-label">STAGE // 3D AVATAR</span>
              <span className="what-stage-indicator" />
            </div>
            <div className="what-stage-reticle" />
            <div className="what-stage-bottom">
              <span>INTERACTIVE WORKSPACE</span>
              <span>SYS.03</span>
            </div>
          </div>

          <div className="what-content-col">
            <div className="what-header ui-section-header">
              <span className="ui-eyebrow">{capabilitiesContent.eyebrow}</span>
              <h2 className="ui-section-title">
                {capabilitiesContent.headingPrefix}{" "}
                <span>{capabilitiesContent.headingAccent}</span>
              </h2>
              <p className="ui-section-subtitle">
                {capabilitiesContent.subtitle}
              </p>
            </div>

            <div className="what-list">
              {capabilitiesContent.items.map((item) => {
                const isActive = activeId === item.id;
                const Icon = item.id === "develop" ? MdCode : MdMemory;

                return (
                  <article
                    key={item.id}
                    className={`what-capability${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveId(item.id)}
                  >
                    <div className="what-cap-top">
                      <div className="what-cap-badge-group">
                        <span className="what-cap-index">{item.index}</span>
                        <span className="what-cap-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="what-cap-subtitle">
                          {item.subtitle}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="what-cap-focus-btn"
                        aria-pressed={isActive}
                        onClick={() => setActiveId(item.id)}
                      >
                        <span className="what-focus-dot" aria-hidden="true" />
                        <span>{isActive ? "Active" : "Select"}</span>
                      </button>
                    </div>

                    <h3 className="what-cap-title">{item.title}</h3>
                    <p className="what-cap-desc">{item.description}</p>

                    <div className="what-cap-details">
                      <div className="what-cap-block">
                        <h4>Capabilities</h4>
                        <ul className="what-deliverables">
                          {item.deliverables.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="what-cap-block">
                        <h4>Technologies</h4>
                        <ul
                          className="what-tags-list"
                          aria-label={`${item.title} technologies`}
                        >
                          {item.tags.map((tag) => (
                            <li className="ui-tag" key={`${item.id}-${tag}`}>
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
