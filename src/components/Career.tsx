import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdEmojiEvents, MdGroups, MdSchool } from "react-icons/md";
import { profile } from "../data/profile";
import "./styles/Career.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Career = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const headerEl = sectionEl.querySelector(".career-header");
      const railFill = sectionEl.querySelector(".career-rail-fill");
      const cards = gsap.utils.toArray<HTMLElement>(
        ".career-edu-card, .career-panel",
        sectionEl
      );
      const items = gsap.utils.toArray<HTMLElement>(
        ".career-milestone-item",
        sectionEl
      );

      if (prefersReducedMotion) {
        if (headerEl) gsap.set(headerEl, { opacity: 1, y: 0 });
        if (railFill) gsap.set(railFill, { scaleY: 1 });
        gsap.set([...cards, ...items], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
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
              id: "career-header",
              trigger: headerEl,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (railFill) {
        gsap.fromTo(
          railFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              id: "career-rail",
              trigger: ".career-timeline-wrap",
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "career-cards",
            trigger: ".career-timeline-wrap",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        items,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "career-items",
            trigger: ".career-panels",
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="career-section" id="career" ref={sectionRef}>
      <div className="career-container section-container">
        <div className="career-header ui-section-header">
          <span className="ui-eyebrow">
            Background // Education &amp; Involvement
          </span>
          <h2 className="ui-section-title">
            Education &amp; <span>Milestones</span>
          </h2>
          <p className="ui-section-subtitle">
            Academic foundation in Computer Science Engineering alongside
            technical competitions, workshops, and campus leadership.
          </p>
        </div>

        <div className="career-timeline-wrap">
          <div className="career-rail" aria-hidden="true">
            <div className="career-rail-fill" />
            <span className="career-rail-node" />
          </div>

          <div className="career-content-stack">
            <article className="career-edu-card ui-card">
              <div className="career-edu-top">
                <div className="career-badge-group">
                  <span className="career-index-pill">01 // Education</span>
                  <span className="career-icon-box" aria-hidden="true">
                    <MdSchool />
                  </span>
                </div>
                <span className="career-grad-pill">
                  {profile.education.expectedGraduation}
                </span>
              </div>

              <h3 className="career-edu-degree">{profile.education.degree}</h3>

              <div className="career-edu-meta">
                <span className="career-edu-inst">
                  {profile.education.institution}
                </span>
                <span className="career-edu-sep" aria-hidden="true">
                  /
                </span>
                <span className="career-edu-loc">
                  {profile.education.location}
                </span>
              </div>
            </article>

            <div className="career-panels">
              <article className="career-panel ui-card">
                <div className="career-panel-head">
                  <div className="career-badge-group">
                    <span className="career-index-pill">02 // Recognition</span>
                    <span className="career-icon-box" aria-hidden="true">
                      <MdEmojiEvents />
                    </span>
                  </div>
                  <h3>Achievements &amp; Participation</h3>
                </div>

                <ul className="career-milestone-list">
                  {profile.achievements.map((item) => (
                    <li className="career-milestone-item" key={item.id}>
                      <span className="career-item-tag">{item.tag}</span>
                      <span className="career-item-text">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="career-panel ui-card">
                <div className="career-panel-head">
                  <div className="career-badge-group">
                    <span className="career-index-pill">03 // Campus</span>
                    <span className="career-icon-box" aria-hidden="true">
                      <MdGroups />
                    </span>
                  </div>
                  <h3>Leadership &amp; Activities</h3>
                </div>

                <ul className="career-milestone-list">
                  {profile.leadership.map((item) => (
                    <li className="career-milestone-item" key={item.id}>
                      <span className="career-item-tag">{item.tag}</span>
                      <span className="career-item-text">{item.title}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
