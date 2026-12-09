"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { PiLeafFill } from "react-icons/pi";

// Order matches the design: lawn, rabbit, gazebo, garden path, poultry, then more.
const galleryImages = [6, 1, 2, 3, 4, 7, 11, 12];
const loopedImages = [...galleryImages, ...galleryImages];

export default function GallerySlider() {
  const sliderRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let animationFrameId;
    let lastTime = performance.now();
    let pauseUntil = 0;

    const getSingleStepWidth = () => {
      const firstSlide = slider.querySelector("[data-slide]");
      if (!firstSlide) return 0;

      const gap = parseFloat(getComputedStyle(slider).gap) || 0;
      return firstSlide.getBoundingClientRect().width + gap;
    };

    const tick = (now) => {
      const deltaSeconds = (now - lastTime) / 1000;
      lastTime = now;

      const stepWidth = getSingleStepWidth();
      const singleImageSpeedPxPerSec = stepWidth > 0 ? stepWidth * .4 : 80;

      if (!isPaused && now >= pauseUntil && slider.scrollWidth > slider.clientWidth) {
        slider.scrollLeft += singleImageSpeedPxPerSec * deltaSeconds;

        const halfWidth = slider.scrollWidth / 2;
        if (slider.scrollLeft >= halfWidth) {
          slider.scrollLeft -= halfWidth;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    // Brief pause every time one image passes so each single card reads cleanly
    let lastIndex = 0;
    const stepCheck = (now) => {
      tick(now);
      const stepWidth = getSingleStepWidth();
      if (stepWidth > 0) {
        const currentIndex = Math.floor(slider.scrollLeft / stepWidth);
        if (currentIndex !== lastIndex) {
          lastIndex = currentIndex;
          pauseUntil = now + 450;
        }
      }
    };

    animationFrameId = requestAnimationFrame(stepCheck);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  return (
    <section
      id="gallery"
      aria-labelledby="home-gallery-title"
      className="relative overflow-hidden bg-[#f8f5ea] py-20 sm:py-24"
    >
      {/* Leafy corners */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-3 -top-3 flex rotate-12 text-[#4f8a2a]/80">
        <PiLeafFill className="h-10 w-10 -rotate-45" />
        <PiLeafFill className="-ml-2 mt-4 h-8 w-8 rotate-12 text-[#6aa33a]/80" />
      </div>
      <PiLeafFill aria-hidden="true" className="pointer-events-none absolute -left-2 bottom-6 h-8 w-8 rotate-[120deg] text-[#6aa33a]/60" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-[#1c3a1a] sm:text-base">
              A glimpse of farm life
              <svg aria-hidden="true" viewBox="0 0 60 24" className="h-6 w-14 text-[#3f7d22]" fill="currentColor">
                <path d="M2 20 C20 18 38 14 56 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
                <path d="M40 10 C42 2 52 0 58 2 C54 8 46 11 40 10 Z" />
                <path d="M30 14 C28 6 34 1 40 1 C40 8 36 13 30 14 Z" />
              </svg>
            </p>
            <h2
              id="home-gallery-title"
              className="heading-serif mt-3 text-[clamp(2.6rem,5vw,4.4rem)] !leading-[1.05] text-[#173c25]"
            >
              Moments at the Farm
            </h2>
            {/* Brush underlines */}
            <svg aria-hidden="true" viewBox="0 0 620 24" preserveAspectRatio="none" className="mt-2 h-4 w-full max-w-[620px] text-[#3f7d22]">
              <path fill="currentColor" d="M140 14 C200 6 280 6 340 10 C300 10 220 12 150 20 Z" />
              <path fill="currentColor" d="M450 10 C510 4 570 6 618 12 C570 11 510 12 460 18 Z" />
            </svg>
          </div>

          <a
            href="/gallery#gallery"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#f2be3b] px-7 py-3.5 text-base font-semibold text-[#173c25] shadow-[0_10px_20px_-10px_rgba(120,80,0,0.5)] transition-colors hover:bg-[#173c25] hover:text-[#f8f5ea]"
          >
            View Gallery
            <LuArrowRight aria-hidden="true" className="h-5 w-5" />
          </a>
        </div>

        <div
          ref={sliderRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          role="region"
          aria-label="Continuous farm photo gallery preview"
          tabIndex={0}
          className="flex gap-4 overflow-x-auto px-1 pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-offset-4"
        >
          {loopedImages.map((imageNumber, index) => (
            <figure
              key={`${imageNumber}-${index}`}
              data-slide
              className="w-[46%] shrink-0 rounded-[20px] bg-white p-1.5 shadow-[0_12px_26px_-16px_rgba(40,50,20,0.45)] ring-1 ring-black/5 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]"
            >
              <a
                href="/gallery#gallery"
                aria-label={`View gallery photo ${imageNumber}`}
                className="block overflow-hidden rounded-[15px] focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mustard"
              >
                <img
                  src={`/gallery/${imageNumber}.jpeg`}
                  alt={`Abhinav Agro Farm gallery photograph ${imageNumber}`}
                  loading="eager"
                  decoding="async"
                  className="aspect-[1/1.02] w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}