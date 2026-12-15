import $, { scopeElement } from "./core";

export function setClassState(
  element: Element | null | undefined,
  className: string,
  enabled: boolean
): void {
  scopeElement(element)?.toggleClass(className, enabled);
}

export function setAttributes(
  element: Element | null | undefined,
  attributes: Record<string, string | number | boolean | null | undefined>
): void {
  const $el = scopeElement(element);
  if (!$el) return;
  Object.entries(attributes).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      $el.removeAttr(key);
    } else {
      $el.attr(key, String(value));
    }
  });
}

export function syncActiveClass(
  container: Element | null | undefined,
  selector: string,
  isMatch: (el: HTMLElement, index: number) => boolean,
  activeClass = "is-active"
): void {
  if (!container) return;
  $(container)
    .find(selector)
    .each((index, rawEl) => {
      const el = rawEl as HTMLElement;
      $(el).toggleClass(activeClass, isMatch(el, index));
    });
}

export function focusElementSafely(element: HTMLElement | null | undefined): void {
  if (!element) return;
  $(element).trigger("focus");
}
