import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { aboutContent } from "../data/about";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const About = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const revealItems = gsap.utils.toArray<HTMLElement>(
        ".about-reveal",
        sectionEl
      );
      const pillarCards = gsap.utils.toArray<HTMLElement>(
        ".about-pillar",
        sectionEl
      );

      if (prefersReducedMotion) {
        gsap.set([...revealItems, ...pillarCards], {
          opacity: 1,
          y: 0,
          clearProps: "transform",
        });
        return;
      }

      gsap.fromTo(
        revealItems,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "about-content",
            trigger: sectionEl,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        pillarCards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "about-pillars",
            trigger: ".about-pillars",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-container section-container">
        <div className="about-me">
          <div className="about-top-meta about-reveal">
            <span className="ui-eyebrow">{aboutContent.eyebrow}</span>
            <span className="about-meta-tag">{aboutContent.metaTag}</span>
          </div>

          <h2 className="about-heading about-reveal">
            {aboutContent.headingPrefix}{" "}
            <span>{aboutContent.headingAccent}</span>.
          </h2>

          <div className="about-copy-panel about-reveal">
            <p className="about-lead">{aboutContent.lead}</p>
            <p className="about-body">{aboutContent.body}</p>
          </div>

          <div className="about-education about-reveal">
            <div className="about-education-head">
              <span className="about-education-label">Education</span>
              <span className="about-education-year">
                {aboutContent.education.expectedGraduation}
              </span>
            </div>
            <h3>{aboutContent.education.degree}</h3>
            <p>
              {aboutContent.education.institution},{" "}
              {aboutContent.education.location}
            </p>
          </div>

          <div className="about-pillars">
            {aboutContent.pillars.map((pillar) => (
              <article className="about-pillar" key={pillar.code}>
                <div className="about-pillar-head">
                  <span className="about-pillar-code">{pillar.code}</span>
                  <h3>{pillar.label}</h3>
                </div>
                <p>{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
