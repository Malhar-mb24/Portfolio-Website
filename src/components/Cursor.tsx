import { useEffect, useRef } from "react";
import gsap from "gsap";
import { $, bindDelegated, namespaceEvents, prefersReducedMotion } from "../lib/jquery";
import "./styles/Cursor.css";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const coarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion() || coarsePointer) {
      cursor.style.display = "none";
      return () => {
        cursor.style.display = "";
      };
    }

    let hover = false;
    let frameId = 0;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };

    const $doc = $(document);
    const moveEvent = namespaceEvents("mousemove", "cursor-move");

    const onMouseMove = (e: JQuery.TriggeredEvent) => {
      mousePos.x = e.clientX ?? 0;
      mousePos.y = e.clientY ?? 0;
    };

    $doc.on(moveEvent, onMouseMove);

    const loop = () => {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        gsap.to(cursor, { x: cursorPos.x, y: cursorPos.y, duration: 0.1 });
      }
      frameId = requestAnimationFrame(loop);
    };
    frameId = requestAnimationFrame(loop);

    const cleanupOver = bindDelegated(
      document,
      "mouseover",
      "[data-cursor]",
      "cursor-over",
      (_event, element) => {
        const rect = element.getBoundingClientRect();
        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      }
    );

    const cleanupOut = bindDelegated(
      document,
      "mouseout",
      "[data-cursor]",
      "cursor-out",
      () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      }
    );

    return () => {
      cancelAnimationFrame(frameId);
      $doc.off(moveEvent, onMouseMove);
      cleanupOver();
      cleanupOut();
      cursor.classList.remove("cursor-disable", "cursor-icons");
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
