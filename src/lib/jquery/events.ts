import $, { createEventNamespace, JQueryCleanup, scopeElement } from "./core";

export function namespaceEvents(eventNames: string, scope: string): string {
  const ns = createEventNamespace(scope);
  return eventNames
    .trim()
    .split(/\s+/)
    .map((evt) => `${evt}${ns}`)
    .join(" ");
}

export function bindDelegated(
  container: Element | Document | null | undefined,
  eventNames: string,
  selector: string,
  scope: string,
  handler: (event: JQuery.TriggeredEvent, target: HTMLElement) => void
): JQueryCleanup {
  const $root = scopeElement(container);
  if (!$root) return () => {};
  const namespaced = namespaceEvents(eventNames, scope);

  const listener = (event: JQuery.TriggeredEvent) => {
    const targetEl = event.currentTarget as HTMLElement;
    handler(event, targetEl);
  };

  $root.on(namespaced, selector, listener);

  return () => {
    $root.off(namespaced, selector, listener);
  };
}

export function bindOutsidePointerDown(
  container: Element | null | undefined,
  scope: string,
  onOutside: () => void
): JQueryCleanup {
  if (!container || typeof document === "undefined") return () => {};
  const $doc = $(document);
  const namespaced = namespaceEvents("pointerdown", scope);

  const listener = (event: JQuery.TriggeredEvent) => {
    const target = event.target as Node | null;
    if (target && !container.contains(target)) {
      onOutside();
    }
  };

  $doc.on(namespaced, listener);

  return () => {
    $doc.off(namespaced, listener);
  };
}

export function bindEscapeKey(
  scope: string,
  onEscape: () => void
): JQueryCleanup {
  if (typeof document === "undefined") return () => {};
  const $doc = $(document);
  const namespaced = namespaceEvents("keydown", scope);

  const listener = (event: JQuery.TriggeredEvent) => {
    if (event.key === "Escape") {
      onEscape();
    }
  };

  $doc.on(namespaced, listener);

  return () => {
    $doc.off(namespaced, listener);
  };
}

export function bindClipboardCopy(
  container: Element | null | undefined,
  selector: string,
  scope: string,
  onStatus?: (copiedValue: string, trigger: HTMLElement) => void
): JQueryCleanup {
  if (!container) return () => {};

  let resetTimer: ReturnType<typeof window.setTimeout> | undefined;
  let activeTrigger: HTMLElement | null = null;

  const unbind = bindDelegated(
    container,
    "click",
    selector,
    scope,
    (_event, target) => {
      const value = $(target).attr("data-copy-value");
      if (!value || !navigator.clipboard?.writeText) return;

      navigator.clipboard
        .writeText(value)
        .then(() => {
          if (resetTimer !== undefined) {
            window.clearTimeout(resetTimer);
          }
          if (activeTrigger && activeTrigger !== target) {
            $(activeTrigger).removeAttr("data-copied");
          }
          activeTrigger = target;
          $(target).attr("data-copied", "true");
          onStatus?.(value, target);
          resetTimer = window.setTimeout(() => {
            $(target).removeAttr("data-copied");
            resetTimer = undefined;
          }, 2200);
        })
        .catch(() => {
          // Clipboard permission may be restricted in non-HTTPS contexts
        });
    }
  );

  return () => {
    if (resetTimer !== undefined) {
      window.clearTimeout(resetTimer);
      resetTimer = undefined;
    }
    if (activeTrigger) {
      $(activeTrigger).removeAttr("data-copied");
      activeTrigger = null;
    }
    unbind();
  };
}
