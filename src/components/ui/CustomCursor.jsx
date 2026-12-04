"use client";

import { useEffect, useRef } from "react";

/**
 * A mustard dot that tracks the pointer exactly, with a trailing ring.
 * Elements can opt in to a labelled state with data-cursor="view"
 * (and an optional data-cursor-label). Dark sections set data-dark.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;

    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let started = false;

    const loop = () => {
      const ease = reduce ? 1 : 0.18;
      rx += (x - rx) * ease;
      ry += (y - ry) * ease;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!started) {
        started = true;
        rx = x;
        ry = y;
        root.classList.add("has-cursor");
        raf = requestAnimationFrame(loop);
      }
      root.classList.remove("cursor-hidden");
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const view = target.closest("[data-cursor='view']");
      const link = target.closest("a, button, [role='tab'], label, summary");
      if (view) {
        root.dataset.cursor = "view";
        labelRef.current.textContent = view.getAttribute("data-cursor-label") || "View";
      } else if (link) {
        root.dataset.cursor = "link";
      } else {
        delete root.dataset.cursor;
      }
      root.classList.toggle("cursor-on-dark", Boolean(target.closest("[data-dark]")));
    };

    const onLeave = () => root.classList.add("cursor-hidden");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor", "cursor-hidden", "cursor-on-dark");
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
