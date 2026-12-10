"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide motion layer (no dependencies):
 *  - scroll reveals: headings wipe up, text/cards rise, images uncover like a curtain
 *  - magnetic pill buttons on fine pointers
 *  - a thin scroll-progress bar
 * Everything is skipped for people who prefer reduced motion.
 *
 * Opt out on any element (and its children) with `data-no-reveal`.
 */

const SCOPES = "main, footer";
const TARGETS =
  "h1, h2, h3, h4, p, li, figure, blockquote, form, img, a.rounded-full, button.rounded-full, [data-reveal]";
const SKIP = "#home, .map-stage, [role='tooltip'], [data-no-reveal], [role='dialog']";
const VARIANT_CLASSES = ["rv", "rv-up", "rv-head", "rv-img", "rv-in"];
const STAGGER_MS = 90;
const MAX_DELAY_MS = 540;

function variantFor(el) {
  if (el.tagName === "IMG") return "rv-img";
  if (el.tagName === "H1" || el.tagName === "H2") return "rv-head";
  return "rv-up";
}

function setupReveals() {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const targets = [];

  document.querySelectorAll(SCOPES).forEach((scope) => {
    scope.querySelectorAll(TARGETS).forEach((el) => {
      if (el.closest(SKIP)) return;
      // Text/cards inside something already animating would animate twice.
      // Images are the exception: a card can rise while its photo uncovers.
      if (el.tagName !== "IMG" && el.parentElement?.closest(".rv:not(.rv-img)")) return;
      if (el.getClientRects().length === 0) return;
      const rect = el.getBoundingClientRect();
      // Already on screen at load: leave it alone (no flash), and skip
      // anything parked off to the side, e.g. in a horizontal slider.
      if (rect.top < vh * 0.92 || rect.right < 0 || rect.left > vw) return;
      el.classList.add("rv", variantFor(el));
      targets.push(el);
    });
  });

  const timers = [];
  const reveal = (el, delay) => {
    el.style.setProperty("--rv-delay", `${delay}ms`);
    el.classList.add("rv-in");
    // Hand the element back to its own styles/transitions once done.
    timers.push(
      window.setTimeout(() => {
        el.classList.remove(...VARIANT_CLASSES);
        el.style.removeProperty("--rv-delay");
      }, delay + 1500)
    );
  };

  // Plain position check instead of IntersectionObserver: IO treats an
  // element hidden by its own clip-path as "not visible", so images in their
  // clipped starting state would never be revealed.
  let pending = targets;
  let raf = 0;
  const check = () => {
    raf = 0;
    const trigger = window.innerHeight * 0.92;
    const due = [];
    pending = pending.filter((el) => {
      if (!el.isConnected) return false;
      if (el.getClientRects().length === 0) return true; // hidden for now
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        due.push({ el, top: rect.top, left: rect.left });
        return false;
      }
      return true;
    });
    due
      .sort((a, b) => a.top - b.top || a.left - b.left)
      .forEach(({ el, top }, i) => {
        // Anything already scrolled past (e.g. after jumping to an anchor)
        // shows immediately instead of animating off-screen.
        const delay = top < -50 ? 0 : Math.min(i * STAGGER_MS, MAX_DELAY_MS);
        reveal(el, delay);
      });
    if (pending.length === 0) stop();
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(check);
  };
  // Safety net for content that appears without scrolling (tabs, filters, resizes).
  const interval = window.setInterval(schedule, 800);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  function stop() {
    cancelAnimationFrame(raf);
    window.clearInterval(interval);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  }

  return () => {
    stop();
    timers.forEach((t) => window.clearTimeout(t));
    targets.forEach((el) => {
      el.classList.remove(...VARIANT_CLASSES);
      el.style.removeProperty("--rv-delay");
    });
  };
}

function setupMagnetic() {
  if (!window.matchMedia("(pointer: fine)").matches) return () => {};
  const buttons = document.querySelectorAll(
    "main a.rounded-full, main button.rounded-full, header a.rounded-full, footer a.rounded-full"
  );
  const cleanups = [];

  buttons.forEach((el) => {
    if (el.closest("[data-no-reveal], .map-stage")) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        if (tx === 0 && ty === 0) el.style.translate = "";
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - (r.left + r.width / 2)) / r.width) * 14;
      ty = ((e.clientY - (r.top + r.height / 2)) / r.height) * 10;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.translate = "";
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export default function Motion() {
  const pathname = usePathname();
  const barRef = useRef(null);

  // Scroll progress bar
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Reveals + magnetic buttons, re-run on every route
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanupReveals = () => {};
    let cleanupMagnetic = () => {};
    let cancelled = false;
    let idleId = 0;
    let rafId = 0;
    const start = () => {
      if (cancelled) return;
      cleanupReveals = setupReveals();
      cleanupMagnetic = setupMagnetic();
    };
    // React hydrates the page in chunks. Adding reveal classes before a
    // component hydrates causes a hydration mismatch, so wait until the page
    // has loaded and the main thread is idle.
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(start, { timeout: 1500 });
      else rafId = requestAnimationFrame(start);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idleId) window.cancelIdleCallback(idleId);
      cancelAnimationFrame(rafId);
      cleanupReveals();
      cleanupMagnetic();
    };
  }, [pathname]);

  return <div ref={barRef} aria-hidden="true" className="scroll-progress" />;
}
