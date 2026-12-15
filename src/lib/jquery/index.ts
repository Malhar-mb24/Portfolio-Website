export {
  default,
  default as $,
  PORTFOLIO_EVENT_NS,
  createEventNamespace,
  prefersReducedMotion,
  scopeElement,
} from "./core";
export type { JQueryCleanup } from "./core";

export {
  setClassState,
  setAttributes,
  syncActiveClass,
  focusElementSafely,
} from "./dom";

export {
  namespaceEvents,
  bindDelegated,
  bindOutsidePointerDown,
  bindEscapeKey,
  bindClipboardCopy,
} from "./events";

export {
  observeWindowScroll,
  scrollToTop,
  smoothScrollToTarget,
  bindScrollJumpLinks,
} from "./scroll";

export { enhanceProjectShowcase, enhanceProjectGallery } from "./gallery";
