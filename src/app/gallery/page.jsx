"use client";

import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import Contours from "@/components/ui/Contours";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";

const galleryImages = Array.from({ length: 28 }, (_, index) => index + 1);

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, close, prev, next]);

  const activePhoto = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <>
      <Header />
      <main className="flex-1 bg-paper text-ink">
        <section className="relative overflow-hidden bg-ink px-4 py-14 text-limewash sm:px-6 sm:py-20 lg:px-8">
          <Contours className="pointer-events-none absolute inset-0 h-full w-full text-limewash/[0.07]" />
          <div className="relative mx-auto flex max-w-[1320px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-mustard">
                A little closer to nature
              </p>
              <h1 className="hero-display mt-4 text-5xl sm:text-6xl lg:text-7xl">
                Moments from <br /> <span className="text-mustard"> the farm</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-limewash/75 sm:text-lg border-l-3 border-mustard pl-4">
                A glimpse of the open spaces, everyday farm life, and memories
                made at Abhinav Agro Farm.
              </p>
            </div>
            <p className="shrink-0 rounded-full border border-limewash/20 bg-limewash/10 px-4 py-1.5 text-sm font-semibold text-mustard">
              {String(galleryImages.length).padStart(2, "0")} moments
            </p>
          </div>
        </section>

        <section
          id="gallery"
          aria-labelledby="gallery-title"
          className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
        >
          <h2 id="gallery-title" className="sr-only">
            Farm photo gallery
          </h2>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {galleryImages.map((imageNumber, index) => (
              <figure
                key={imageNumber}
                className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-ink/10 bg-limewash"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Open photo ${imageNumber}`}
                  className="relative block w-full cursor-zoom-in text-left"
                >
                  <img
                    src={`/gallery/${imageNumber}.jpeg`}
                    alt={`Abhinav Agro Farm gallery photograph ${imageNumber}`}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ink/75 text-mustard opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <FiMaximize2 className="h-4 w-4" />
                  </span>
                </button>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />

      {activePhoto !== null && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${activePhoto} of ${galleryImages.length}`}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-limewash/15 text-limewash hover:bg-mustard hover:text-ink"
          >
            <FiX className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-limewash/15 text-limewash hover:bg-mustard hover:text-ink"
          >
            <FiChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-5xl flex-col items-center gap-3"
          >
            <img
              src={`/gallery/${activePhoto}.jpeg`}
              alt={`Abhinav Agro Farm gallery photograph ${activePhoto}`}
              className="max-h-[82vh] w-auto rounded-2xl object-contain"
            />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mustard">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-limewash/15 text-limewash hover:bg-mustard hover:text-ink"
          >
            <FiChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}