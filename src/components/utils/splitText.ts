import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const activeSplitElements = new Set<ParaElement>();
let isRefreshListenerAttached = false;

function revertElementSplit(el: ParaElement) {
  if (el.anim) {
    el.anim.scrollTrigger?.kill();
    el.anim.kill();
    el.anim = undefined;
  }
  if (el.split) {
    el.split.revert();
    el.split = undefined;
  }
}

function applySplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  if (reducedMotion || window.innerWidth < 900) {
    activeSplitElements.forEach((el) => {
      revertElementSplit(el);
      gsap.set(el, { clearProps: "all", opacity: 1, y: 0 });
    });
    activeSplitElements.clear();
    return;
  }

  const triggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const toggleAction = "play pause resume reverse";

  paras.forEach((para) => {
    para.classList.add("visible");
    revertElementSplit(para);
    activeSplitElements.add(para);

    para.split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: toggleAction,
          start: triggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });

  titles.forEach((title) => {
    revertElementSplit(title);
    activeSplitElements.add(title);

    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });

    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: toggleAction,
          start: triggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });
}

const handleScrollTriggerRefresh = () => {
  applySplitText();
};

export default function setSplitText() {
  applySplitText();

  if (!isRefreshListenerAttached) {
    ScrollTrigger.addEventListener("refresh", handleScrollTriggerRefresh);
    isRefreshListenerAttached = true;
  }
}

export function cleanupSplitText() {
  if (isRefreshListenerAttached) {
    ScrollTrigger.removeEventListener("refresh", handleScrollTriggerRefresh);
    isRefreshListenerAttached = false;
  }
  activeSplitElements.forEach((el) => revertElementSplit(el));
  activeSplitElements.clear();
}
