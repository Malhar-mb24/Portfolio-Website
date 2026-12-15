import gsap from "gsap";
import { getSmoother } from "./scrollSmoother";

export function initialFX() {
  document.body.style.overflowY = "auto";
  const smoother = getSmoother();
  if (smoother) {
    smoother.paused(false);
  }
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) {
    mainEl.classList.add("main-active");
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    gsap.set("body", { backgroundColor: "#070a09" });
    gsap.set([".header", ".icons-section", ".nav-fade"], { opacity: 1 });
    return;
  }

  gsap.to("body", {
    backgroundColor: "#070a09",
    duration: 0.5,
    delay: 0.4,
  });

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.9,
      ease: "power2.out",
      delay: 0.1,
    }
  );
}
