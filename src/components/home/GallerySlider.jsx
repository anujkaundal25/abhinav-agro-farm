"use client";

import { useEffect, useRef, useState } from "react";

const galleryImages = Array.from({ length: 6 }, (_, index) => index + 1);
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
      className="bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-silt">
              A glimpse of farm life
            </p>
            <h2
              id="home-gallery-title"
              className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink"
            >
              Moments at the farm
            </h2>
          </div>

          <a
            href="/gallery#gallery"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-mustard px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-limewash"
          >
            View gallery
            <span aria-hidden="true">→</span>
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
          className="flex gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-offset-4"
        >
          {loopedImages.map((imageNumber, index) => (
            <figure
              key={`${imageNumber}-${index}`}
              data-slide
              className="w-[46%] shrink-0 overflow-hidden rounded-2xl bg-limewash sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-4rem)/5)]"
            >
              <a
                href="/gallery#gallery"
                aria-label={`View gallery photo ${imageNumber}`}
                className="block focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mustard"
              >
                <img
                  src={`/gallery/${imageNumber}.jpeg`}
                  alt={`Abhinav Agro Farm gallery photograph ${imageNumber}`}
                  loading="eager"
                  decoding="async"
                  className="h-[190px] w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:h-[210px] lg:h-[220px]"
                />
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}