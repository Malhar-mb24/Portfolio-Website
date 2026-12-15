import { PropsWithChildren, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";
import { heroContent } from "../data/hero";
import { useLoading } from "../context/loadingContext";
import { getSmoother } from "./utils/scrollSmoother";
import "./styles/Landing.css";

gsap.registerPlugin(SplitText, useGSAP);

const Landing = ({ children }: PropsWithChildren) => {
  const landingRef = useRef<HTMLDivElement | null>(null);
  const { isLoading } = useLoading();

  const handleScrollTo = (
    event: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = getSmoother();
    if (window.innerWidth > 1024 && smoother) {
      event.preventDefault();
      if (target === "#landingDiv") {
        smoother.scrollTo(0, !prefersReducedMotion);
      } else {
        smoother.scrollTo(target, !prefersReducedMotion, "top top");
      }
      return;
    }

    const element = document.querySelector(target);
    if (element) {
      event.preventDefault();
      element.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  useGSAP(
    () => {
      const root = landingRef.current;
      if (!root) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const revealTargets = root.querySelectorAll(
        ".hero-eyebrow, .hero-greeting, .hero-title, .hero-role-row, .hero-description, .hero-actions, .hero-meta, .hero-scroll"
      );

      if (prefersReducedMotion) {
        gsap.set(revealTargets, { clearProps: "all", opacity: 1, y: 0 });
        gsap.set(".hero-ambience", { opacity: 1 });
        return;
      }

      if (isLoading) {
        gsap.set(revealTargets, { opacity: 0, y: 20 });
        gsap.set(".hero-ambience", { opacity: 0 });
        return;
      }

      const titleEl = root.querySelector(".hero-title");
      const splitTitle = titleEl
        ? new SplitText(titleEl, {
            type: "chars,lines",
            linesClass: "split-line",
          })
        : null;

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.to(".hero-ambience", { opacity: 1, duration: 0.7 }, 0)
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.08
        )
        .fromTo(
          ".hero-greeting",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.14
        );

      if (splitTitle) {
        gsap.set(titleEl, { opacity: 1, y: 0 });
        tl.fromTo(
          splitTitle.chars,
          { opacity: 0, yPercent: 105 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.75,
            stagger: 0.035,
            clearProps: "transform",
          },
          0.2
        );
      } else {
        tl.fromTo(
          ".hero-title",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7, clearProps: "transform" },
          0.2
        );
      }

      tl.fromTo(
        ".hero-role-row",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
        0.38
      )
        .fromTo(
          ".hero-description",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" },
          0.46
        )
        .fromTo(
          ".hero-actions",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, clearProps: "transform" },
          0.55
        )
        .fromTo(
          ".hero-meta",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
          0.64
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, clearProps: "transform" },
          0.74
        );

      if (children) {
        tl.fromTo(
          ".hero-character-slot",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" },
          0.35
        );
      }

      const roleLoop: gsap.core.Timeline | null = null;

      return () => {
        tl.kill();
        if (roleLoop) {
          (roleLoop as gsap.core.Timeline).kill();
        }
        splitTitle?.revert();
      };
    },
    { scope: landingRef, dependencies: [isLoading] }
  );

  return (
    <section
      className="landing-section"
      id="landingDiv"
      ref={landingRef}
      data-ready={String(!isLoading)}
    >
      <div className="hero-ambience" aria-hidden="true" />

      <div className="landing-container">
        <div className="hero-content">
          <span className="ui-eyebrow hero-eyebrow">{heroContent.eyebrow}</span>

          <div className="hero-headline-group">
            <p className="hero-greeting">{heroContent.greeting}</p>
            <h1 className="hero-title">{heroContent.name}</h1>
          </div>

          <div className="hero-role-row">
            <span className="hero-role-primary">{heroContent.roles[0]}</span>
            <span className="hero-role-sep" aria-hidden="true">
              |
            </span>
            <span className="hero-role-secondary">{heroContent.roles[1]}</span>
          </div>

          <p className="hero-description">{heroContent.description}</p>

          <div className="hero-actions">
            <a
              href={heroContent.primaryCta.target}
              onClick={(e) => handleScrollTo(e, heroContent.primaryCta.target)}
              className="ui-btn ui-btn-primary hero-cta-primary"
              data-cursor="disable"
            >
              <span>{heroContent.primaryCta.label}</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
            <a
              href={heroContent.secondaryCta.target}
              onClick={(e) =>
                handleScrollTo(e, heroContent.secondaryCta.target)
              }
              className="ui-btn ui-btn-ghost hero-cta-secondary"
              data-cursor="disable"
            >
              <span>{heroContent.secondaryCta.label}</span>
            </a>
          </div>

          <ul className="hero-meta" aria-label="Core stack">
            {heroContent.techLabels.map((label) => (
              <li className="ui-tag hero-meta-tag" key={label}>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={heroContent.scrollTarget}
          onClick={(e) => handleScrollTo(e, heroContent.scrollTarget)}
          className="hero-scroll"
          data-cursor="disable"
          aria-label={heroContent.scrollLabel}
        >
          <span className="hero-scroll-track" aria-hidden="true">
            <span className="hero-scroll-thumb" />
          </span>
          <span className="hero-scroll-label">{heroContent.scrollLabel}</span>
        </a>
      </div>

      {children && <div className="hero-character-slot">{children}</div>}
    </section>
  );
};

export default Landing;
