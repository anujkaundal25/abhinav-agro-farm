"use client";

import { useEffect, useRef } from "react";

/**
 * Photo strip that pins to the screen and slides sideways as you scroll down.
 * The section is made taller by exactly how far the row has to travel, so
 * vertical scrolling drives the horizontal movement. No scrollbar.
 * With reduced motion, the photos simply wrap into a grid.
 */
export default function PhotoStrip({ photos }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.dataset.static = "true";
      return;
    }

    let distance = 0;
    let raf = 0;

    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      section.style.height = `${window.innerHeight + distance}px`;
      update();
    };

    const update = () => {
      raf = 0;
      const top = section.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, -top / distance)) : 0;
      track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px,0,0)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    // Re-measure once images have their final size.
    track.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", measure, { once: true });
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      section.style.height = "";
      track.style.transform = "";
    };
  }, [photos]);

  return (
    <section ref={sectionRef} data-dark data-no-reveal className="group/strip relative bg-ink text-limewash">
      <div className="flex min-h-[100svh] flex-col justify-center overflow-x-clip pb-12 pt-28 sticky top-0 group-data-[static=true]/strip:static group-data-[static=true]/strip:min-h-0">
        <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4rem)] text-white">Straight from the farm.</h2>
          <p className="max-w-[40ch] text-limewash/70">
            Every photo on this page was taken on our farm in Sahaspur.
          </p>
        </div>

        <ul
          ref={trackRef}
          className="mt-10 flex w-max gap-4 px-5 will-change-transform sm:px-6 lg:px-[max(2rem,calc((100vw-1320px)/2+2rem))] group-data-[static=true]/strip:w-auto group-data-[static=true]/strip:flex-wrap"
        >
          {photos.map((src, i) => (
            <li
              key={src}
              className={`shrink-0 overflow-hidden rounded-[20px] ${i % 3 === 0 ? "w-[78vw] sm:w-[480px]" : "w-[62vw] sm:w-[340px]"}`}
            >
              <img
                src={src}
                alt="Photo taken at Abhinav Agro Farm"
                loading="lazy"
                className="h-[48vh] max-h-[500px] min-h-[260px] w-full object-cover"
              />
            </li>
          ))}
        </ul>

        {/* Progress hint */}
        <p aria-hidden="true" className="mx-auto mt-8 flex w-full max-w-[1320px] items-center gap-3 px-5 text-sm text-limewash/50 sm:px-6 lg:px-8 group-data-[static=true]/strip:hidden">
          <span className="h-px w-10 bg-current" /> Keep scrolling
        </p>
      </div>
    </section>
  );
}
