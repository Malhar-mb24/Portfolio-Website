import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdArrowUpward } from "react-icons/md";
import Cursor from "../Cursor";
import Navbar from "../Navbar";
import SocialIcons from "../SocialIcons";
import Footer from "./Footer";
import {
  bindDelegated,
  observeWindowScroll,
  prefersReducedMotion,
  scrollToTop,
  setClassState,
} from "../../lib/jquery";
import "./SharedLayout.css";

gsap.registerPlugin(ScrollTrigger);

const SharedLayout = () => {
  const location = useLocation();
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const pageViewRef = useRef<HTMLDivElement | null>(null);
  const backToTopRef = useRef<HTMLButtonElement | null>(null);

  const isHomeRoute = location.pathname === "/";

  // Scroll to top and refresh ScrollTrigger cleanly on route changes
  useEffect(() => {
    scrollToTop(true);
    document.body.style.overflowY = "auto";
    ScrollTrigger.refresh();
  }, [location.pathname]);

  // Subtle route transition reveal using GSAP
  useEffect(() => {
    const viewEl = pageViewRef.current;
    if (!viewEl || isHomeRoute || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        viewEl,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        }
      );
    }, pageViewRef);

    return () => {
      ctx.revert();
    };
  }, [location.pathname, isHomeRoute]);

  // Shared jQuery scroll observer & delegated back-to-top interaction
  useEffect(() => {
    const root = layoutRef.current;
    if (!root) return;

    const cleanupScroll = observeWindowScroll(
      "layout-scroll",
      ({ scrollY }) => {
        setClassState(backToTopRef.current, "is-visible", scrollY > 420);
      },
      300
    );

    const cleanupBackTop = bindDelegated(
      root,
      "click",
      "[data-scroll-top='true']",
      "layout-back-to-top",
      (event) => {
        event.preventDefault();
        scrollToTop(false);
      }
    );

    return () => {
      cleanupScroll();
      cleanupBackTop();
    };
  }, []);

  return (
    <div className="container-main shared-layout" ref={layoutRef}>
      <Cursor />
      <Navbar />
      <SocialIcons />

      <div className="shared-page-view" ref={pageViewRef}>
        <Outlet />
      </div>

      {!isHomeRoute && <Footer />}

      <button
        ref={backToTopRef}
        type="button"
        className="back-to-top-btn"
        data-scroll-top="true"
        aria-label="Scroll back to top"
      >
        <MdArrowUpward aria-hidden="true" />
      </button>
    </div>
  );
};

export default SharedLayout;
