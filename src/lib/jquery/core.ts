import jQuery from "jquery";

export const $ = jQuery;

export const PORTFOLIO_EVENT_NS = ".portfolio";

export type JQueryCleanup = () => void;

export function createEventNamespace(scope: string): string {
  const normalized = scope.startsWith(".") ? scope.slice(1) : scope;
  return `${PORTFOLIO_EVENT_NS}.${normalized}`;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scopeElement(
  target: Element | Document | Window | null | undefined
): JQuery<HTMLElement> | null {
  if (!target) return null;
  return $(target as HTMLElement);
}

export default $;
