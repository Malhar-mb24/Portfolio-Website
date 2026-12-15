import $, { JQueryCleanup, prefersReducedMotion, scopeElement } from "./core";
import { syncActiveClass } from "./dom";
import { namespaceEvents } from "./events";
import { getSmoother } from "../../components/utils/scrollSmoother";

export interface ScrollState {
  scrollY: number;
  isScrolled: boolean;
}

export function observeWindowScroll(
  scope: string,
  onUpdate: (state: ScrollState) => void,
  threshold = 24
): JQueryCleanup {
  if (typeof window === "undefined") return () => {};

  const $win = $(window);
  const namespaced = namespaceEvents("scroll", scope);
  let rafId = 0;

  const emit = () => {
    rafId = 0;
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    onUpdate({
      scrollY,
      isScrolled: scrollY > threshold,
    });
  };

  const onScroll = () => {
    if (rafId !== 0) return;
    rafId = window.requestAnimationFrame(emit);
  };

  emit();
  $win.on(namespaced, onScroll);

  return () => {
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId);
    }
    $win.off(namespaced, onScroll);
  };
}

export function scrollToTop(instant = false): void {
  if (typeof window === "undefined") return;
  const reduced = instant || prefersReducedMotion();
  const smoother = getSmoother();

  if (window.innerWidth > 1024 && smoother) {
    smoother.scrollTo(0, !reduced);
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: reduced ? "auto" : "smooth",
  });
}

export function smoothScrollToTarget(
  target: string | Element,
  offsetPx = 88
): boolean {
  if (typeof document === "undefined") return false;
  const $target = $(target as HTMLElement).first();
  if ($target.length === 0) return false;

  const el = $target.get(0);
  if (!el) return false;

  const reduced = prefersReducedMotion();
  const smoother = getSmoother();

  if (
    typeof target === "string" &&
    window.innerWidth > 1024 &&
    smoother
  ) {
    smoother.scrollTo(target, !reduced, "top top");
    return true;
  }

  const top =
    el.getBoundingClientRect().top +
    (window.scrollY || document.documentElement.scrollTop) -
    offsetPx;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: reduced ? "auto" : "smooth",
  });
  return true;
}

export function bindScrollJumpLinks(
  container: Element | null | undefined,
  selector: string,
  scope: string,
  offsetPx = 92
): JQueryCleanup {
  const $root = scopeElement(container);
  if (!$root) return () => {};
  const namespaced = namespaceEvents("click", scope);

  // Set initial active state via jQuery without competing with React JSX
  syncActiveClass(container, selector, (_el, index) => index === 0);

  const listener = (event: JQuery.TriggeredEvent) => {
    const anchor = event.currentTarget as HTMLAnchorElement;
    const targetSelector =
      $(anchor).attr("data-scroll-target") || $(anchor).attr("href");
    if (!targetSelector || !targetSelector.startsWith("#")) return;

    if (smoothScrollToTarget(targetSelector, offsetPx)) {
      event.preventDefault();
      syncActiveClass(container, selector, (el) => el === anchor);
    }
  };

  $root.on(namespaced, selector, listener);

  return () => {
    $root.off(namespaced, selector, listener);
  };
}
