import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { profile } from "../data/profile";
import "./styles/TechStack.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TechStackCanvas = lazy(() => import("./TechStackCanvas"));

interface TechStackProps {
  showPhysics?: boolean;
}

const TechStack = ({ showPhysics = true }: TechStackProps) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
    };
  }, []);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const headerEl = sectionEl.querySelector(".techstack-header");
      const cards = gsap.utils.toArray<HTMLElement>(".skill-card", sectionEl);

      if (reduced) {
        if (headerEl) gsap.set(headerEl, { opacity: 1, y: 0 });
        gsap.set(cards, { opacity: 1, y: 0, clearProps: "transform" });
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
              id: "techstack-header",
              trigger: headerEl,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            id: "techstack-cards",
            trigger: ".skills-grid",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const shouldRenderCanvas = showPhysics && !prefersReducedMotion;

  return (
    <section className="techstack" id="skills" ref={sectionRef}>
      <div className="techstack-container section-container">
        <div className="techstack-header ui-section-header">
          <span className="ui-eyebrow">Technical Stack</span>
          <h2 className="ui-section-title">
            Skills &amp; <span>Tooling</span>
          </h2>
          <p className="ui-section-subtitle">
            Languages, frameworks, databases, testing workflows, cloud tooling,
            and IoT integrations from hands-on development and project work.
          </p>
        </div>

        {shouldRenderCanvas && (
          <Suspense
            fallback={
              <div className="tech-stage-fallback ui-card">
                <span>Initializing 3D stack preview...</span>
              </div>
            }
          >
            <TechStackCanvas />
          </Suspense>
        )}

        <div className="skills-grid">
          {profile.skillCategories.map((category, idx) => (
            <article className="skill-card ui-card" key={category.id}>
              <div className="skill-card-head">
                <span className="skill-card-index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3>{category.title}</h3>
              </div>
              <ul className="skill-card-tags" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li className="ui-tag skill-tag" key={`${category.id}-${skill}`}>
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
