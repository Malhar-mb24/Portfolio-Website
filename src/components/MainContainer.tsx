import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Landing from "./Landing";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import { cleanupCharTimeline } from "./utils/GsapScroll";
import setSplitText, { cleanupSplitText } from "./utils/splitText";
import { useLoading } from "../context/loadingContext";
import { setSmoother } from "./utils/scrollSmoother";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const { isLoading } = useLoading();
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: prefersReducedMotion ? 0 : 1.7,
      speed: prefersReducedMotion ? 1 : 1.7,
      effects: !prefersReducedMotion,
      autoResize: true,
      ignoreMobileResize: true,
    });

    setSmoother(smoother);
    smoother.scrollTop(0);
    smoother.paused(isLoading);

    const onResize = () => {
      ScrollSmoother.refresh(true);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cleanupCharTimeline();
      smoother.kill();
      setSmoother(null);
    };
    // Only manage ScrollSmoother lifecycle on Home mount/unmount; isLoading sync is below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.paused(isLoading);
    }
  }, [isLoading]);

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
      cleanupSplitText();
    };
  }, []);

  return (
    <div className="container-main">
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Suspense
              fallback={
                <div className="section-container">Loading skills...</div>
              }
            >
              <TechStack showPhysics={isDesktopView} />
            </Suspense>
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
