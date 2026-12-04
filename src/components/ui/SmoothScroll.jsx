"use client";

import { useEffect } from "react";

const HEADER_OFFSET = 84;

/**
 * Dependency-free inertial scrolling for mouse wheels, plus smooth
 * in-page anchor navigation. Disabled for touch devices and for
 * people who prefer reduced motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const enabled = () => fine.matches && !reduce.matches;

    let target = window.scrollY;
    let current = window.scrollY;
    let running = false;
    let raf = 0;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const tick = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
      }
      window.scrollTo(0, current);
      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const scrollsInside = (node) => {
      let el = node instanceof Element ? node : null;
      while (el && el !== document.body) {
        const { overflowY } = getComputedStyle(el);
        if (/(auto|scroll)/.test(overflowY) && el.scrollHeight > el.clientHeight) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (event) => {
      if (!enabled() || event.ctrlKey || scrollsInside(event.target)) return;
      if (document.body.style.overflow === "hidden") return;
      event.preventDefault();
      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= window.innerHeight;
      if (!running) target = current = window.scrollY;
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      start();
    };

    // Keyboard, scrollbar drags and touch keep us in sync.
    const onScroll = () => {
      if (!running) target = current = window.scrollY;
    };

    const scrollToElement = (el) => {
      const y = Math.max(
        0,
        Math.min(
          maxScroll(),
          el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        )
      );
      if (!enabled()) {
        window.scrollTo({ top: y, behavior: reduce.matches ? "auto" : "smooth" });
        return;
      }
      current = window.scrollY;
      target = y;
      start();
    };

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href*='#']");
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      event.preventDefault();
      history.pushState(null, "", url.hash);
      scrollToElement(el);
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
