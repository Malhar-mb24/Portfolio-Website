import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";
import { aboutContent } from "../data/about";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";
import { bindScrollJumpLinks } from "../lib/jquery";
import "./styles/AboutPage.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AboutPage = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDocumentMeta(
      `About — ${profile.fullName}`,
      profile.shortDescription
    );
  }, []);

  // jQuery smooth section jump links on About page
  useEffect(() => {
    return bindScrollJumpLinks(
      pageRef.current,
      "[data-scroll-target]",
      "about-page-jump",
      104
    );
  }, []);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const sections = gsap.utils.toArray<HTMLElement>(".about-page-reveal", root);
      if (prefersReducedMotion) {
        gsap.set(sections, { opacity: 1, y: 0, clearProps: "transform" });
        return;
      }

      sections.forEach((section, idx) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: idx === 0 ? 0.05 : 0,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              id: `about-page-sec-${idx}`,
              trigger: section,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: pageRef }
  );

  return (
    <div className="page-shell about-page" ref={pageRef}>
      <div className="section-container">
        <header className="about-page-header ui-section-header about-page-reveal">
          <div className="about-page-top">
            <span className="ui-eyebrow">{aboutContent.eyebrow}</span>
            <span className="about-page-loc">{profile.location}</span>
          </div>

          <h1 className="ui-section-title">
            {aboutContent.headingPrefix}{" "}
            <span>{aboutContent.headingAccent}</span>
          </h1>

          <p className="about-page-lead">{aboutContent.lead}</p>
          <p className="about-page-body">{aboutContent.body}</p>

          <nav className="about-jump-nav" aria-label="About page sections">
            <a
              href="#education"
              data-scroll-target="#education"
              className="about-jump-link"
            >
              01 Education
            </a>
            <a
              href="#interests"
              data-scroll-target="#interests"
              className="about-jump-link"
            >
              02 Technical Focus
            </a>
            <a
              href="#achievements"
              data-scroll-target="#achievements"
              className="about-jump-link"
            >
              03 Achievements
            </a>
            <a
              href="#leadership"
              data-scroll-target="#leadership"
              className="about-jump-link"
            >
              04 Leadership
            </a>
            <a
              href="#skills-overview"
              data-scroll-target="#skills-overview"
              className="about-jump-link"
            >
              05 Skills
            </a>
          </nav>
        </header>

        {/* Education */}
        <section
          className="about-page-section about-page-reveal"
          id="education"
          aria-labelledby="about-edu-heading"
        >
          <div className="about-section-label">
            <span className="ui-eyebrow">01 // Education</span>
          </div>
          <div className="about-section-content">
            <div className="about-edu-highlight">
              <span className="about-edu-badge">
                {profile.education.expectedGraduation}
              </span>
              <h2 id="about-edu-heading">{profile.education.degree}</h2>
              <p className="about-edu-inst">{profile.education.institution}</p>
              <p className="about-edu-loc">{profile.education.location}</p>
            </div>
          </div>
        </section>

        {/* Technical Interests / Pillars */}
        <section
          className="about-page-section about-page-reveal"
          id="interests"
          aria-labelledby="about-interests-heading"
        >
          <div className="about-section-label">
            <span className="ui-eyebrow">02 // Technical Interests</span>
          </div>
          <div className="about-section-content">
            <h2 id="about-interests-heading" className="about-sub-heading">
              Engineering Focus Areas
            </h2>
            <div className="about-page-pillars">
              {aboutContent.pillars.map((pillar) => (
                <article className="about-page-pillar" key={pillar.code}>
                  <span className="about-pillar-idx">{pillar.code}</span>
                  <h3>{pillar.label}</h3>
                  <p>{pillar.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements & Participation */}
        <section
          className="about-page-section about-page-reveal"
          id="achievements"
          aria-labelledby="about-ach-heading"
        >
          <div className="about-section-label">
            <span className="ui-eyebrow">03 // Recognition</span>
          </div>
          <div className="about-section-content">
            <h2 id="about-ach-heading" className="about-sub-heading">
              Achievements &amp; Participation
            </h2>
            <ul className="about-editorial-list">
              {profile.achievements.map((item) => (
                <li key={item.id}>
                  <span className="about-list-tag">{item.tag}</span>
                  <span className="about-list-text">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Leadership & Activities */}
        <section
          className="about-page-section about-page-reveal"
          id="leadership"
          aria-labelledby="about-lead-heading"
        >
          <div className="about-section-label">
            <span className="ui-eyebrow">04 // Campus</span>
          </div>
          <div className="about-section-content">
            <h2 id="about-lead-heading" className="about-sub-heading">
              Leadership &amp; Activities
            </h2>
            <ul className="about-editorial-list">
              {profile.leadership.map((item) => (
                <li key={item.id}>
                  <span className="about-list-tag">{item.tag}</span>
                  <span className="about-list-text">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Skills Overview */}
        <section
          className="about-page-section about-page-reveal"
          id="skills-overview"
          aria-labelledby="about-skills-heading"
        >
          <div className="about-section-label">
            <span className="ui-eyebrow">05 // Technical Stack</span>
          </div>
          <div className="about-section-content">
            <h2 id="about-skills-heading" className="about-sub-heading">
              Skills &amp; Tooling
            </h2>
            <div className="about-skills-grid">
              {profile.skillCategories.map((category) => (
                <article className="about-skill-group" key={category.id}>
                  <h3>{category.title}</h3>
                  <ul className="about-skill-tags">
                    {category.skills.map((skill) => (
                      <li className="ui-tag" key={`${category.id}-${skill}`}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="about-page-cta">
              <Link to="/projects" className="ui-btn ui-btn-primary">
                <span>Explore Projects</span>
                <MdArrowOutward aria-hidden="true" />
              </Link>
              <Link to="/contact" className="ui-btn ui-btn-ghost">
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
