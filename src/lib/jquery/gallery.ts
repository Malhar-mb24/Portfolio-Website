import $, { JQueryCleanup } from "./core";
import { namespaceEvents } from "./events";

export function enhanceProjectShowcase(
  container: Element | null | undefined,
  scope: string
): JQueryCleanup {
  if (!container) return () => {};
  const $root = $(container);
  const enterEvents = namespaceEvents("mouseenter focusin", scope);
  const leaveEvents = namespaceEvents("mouseleave focusout", scope);

  const onEnter = (event: JQuery.TriggeredEvent) => {
    const $item = $(event.currentTarget as HTMLElement);
    const slug = $item.attr("data-project-slug") || "";
    $root.attr("data-active-project", slug);
    $root.find("[data-project-slug]").removeClass("is-highlighted");
    $item.addClass("is-highlighted");
  };

  const onLeave = () => {
    $root.removeAttr("data-active-project");
    $root.find("[data-project-slug]").removeClass("is-highlighted");
  };

  $root.on(enterEvents, "[data-project-slug]", onEnter);
  $root.on(leaveEvents, "[data-project-slug]", onLeave);

  return () => {
    $root.off(enterEvents, "[data-project-slug]", onEnter);
    $root.off(leaveEvents, "[data-project-slug]", onLeave);
    $root.removeAttr("data-active-project");
  };
}

export function enhanceProjectGallery(
  container: Element | null | undefined,
  scope: string,
  onSelectIndex: (index: number) => void
): JQueryCleanup {
  if (!container) return () => {};
  const $root = $(container);
  const clickEvent = namespaceEvents("click", scope);
  const keyEvent = namespaceEvents("keydown", scope);

  const onThumbClick = (event: JQuery.TriggeredEvent) => {
    const rawIndex = $(event.currentTarget as HTMLElement).attr(
      "data-gallery-index"
    );
    const index = Number(rawIndex);
    if (!Number.isNaN(index)) {
      onSelectIndex(index);
    }
  };

  const onThumbKeyDown = (event: JQuery.TriggeredEvent) => {
    const $thumbs = $root.find("[data-gallery-index]");
    const count = $thumbs.length;
    if (count === 0) return;

    const currentRaw = $(event.currentTarget as HTMLElement).attr(
      "data-gallery-index"
    );
    const current = Number(currentRaw);
    if (Number.isNaN(current)) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (current + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (current - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      onSelectIndex(nextIndex);
      $thumbs.eq(nextIndex).trigger("focus");
    }
  };

  $root.on(clickEvent, "[data-gallery-index]", onThumbClick);
  $root.on(keyEvent, "[data-gallery-index]", onThumbKeyDown);

  return () => {
    $root.off(clickEvent, "[data-gallery-index]", onThumbClick);
    $root.off(keyEvent, "[data-gallery-index]", onThumbKeyDown);
  };
}
