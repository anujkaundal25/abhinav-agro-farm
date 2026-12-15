"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";
import Contours from "@/components/ui/Contours";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";

// Every photo here is a real photo of the farm. `thumb` is a small webp for the
// grid; `src` is the full photo shown in the viewer.
const g = (n) => ({ src: `/gallery/${n}.jpeg`, thumb: `/gallery/thumbs/${n}.webp` });
const im = (name) => ({ src: `/image/${name}.webp`, thumb: `/gallery/thumbs/${name}.webp` });
const og = (n) => ({ src: `/orignal/${n}.webp`, thumb: `/gallery/thumbs/orignal-${n}.webp` });

const photos = [
  { ...im("main-hero-section"), category: "Aerial Views", caption: "The farm from above, with fields stretching to the hills" },
  { ...g(2), category: "Lawns & Events", caption: "The event lawn with its gazebo and tents" },
  { ...og(5), category: "Learning & Training", caption: "A school group on their farm visit" },
  { ...og(9), category: "Dairy & Kitchen", caption: "Our indigenous Sahiwal cows in the dairy shed" },
  { ...og(10), category: "Dairy & Kitchen", caption: "Young Sahiwal calves grazing on the farm" },
  { ...g(17), category: "Dairy & Kitchen", caption: "Our Sahiwal cows at feeding time" },
  { ...g(1), category: "Animals", caption: "A white rabbit with fresh greens" },
  { ...og(1), category: "Tractors", caption: "Our tractor collection in the shed" },
  { ...g(20), category: "Tractors", caption: "The tractor shed" },
  { ...g(16), category: "Fields & Polyhouses", caption: "Seasonal vegetable beds" },
  { ...g(11), category: "Dairy & Kitchen", caption: "Slow cooking in clay pots on the chulha" },
  { ...im("Open-air-farm-life"), category: "Animals", caption: "Horse riding on the open lawn" },
  { ...g(9), category: "Stay & Play", caption: "The farmhouse and front garden" },
  { ...g(13), category: "Animals", caption: "A horse grazing by the trees" },
  { ...g(23), category: "Fields & Polyhouses", caption: "The mushroom polyhouse" },
  { ...og(2), category: "Fields & Polyhouses", caption: "Mushrooms growing on bamboo racks" },
  { ...og(4), category: "Learning & Training", caption: "Students with fresh greens in the polyhouse" },
  { ...g(7), category: "Lawns & Events", caption: "A screened gazebo for small gatherings" },
  { ...g(27), category: "Dairy & Kitchen", caption: "Inside the milk processing unit" },
  { ...g(12), category: "Animals", caption: "Ducks out for a walk" },
  { ...im("home-home-page"), category: "Aerial Views", caption: "Dairy sheds, polyhouses, and the event lawn" },
  { ...g(24), category: "Tractors", caption: "Vintage motorcycles and tractors" },
  { ...g(5), category: "Animals", caption: "Roosters in the poultry yard" },
  { ...im("home-services-pool"), category: "Stay & Play", caption: "Children in the swimming pool" },
  { ...g(6), category: "Lawns & Events", caption: "Open lawn ready for a celebration" },
  { ...og(3), category: "Lawns & Events", caption: "The lawn lit up for an evening event" },
  { ...og(6), category: "Learning & Training", caption: "Hands-on training at the compost beds" },
  { ...g(18), category: "Dairy & Kitchen", caption: "Fodder time in the dairy shed" },
  { ...g(15), category: "Fields & Polyhouses", caption: "Fruit trees along the farm path" },
  { ...g(10), category: "Animals", caption: "A sun conure in the aviary" },
  { ...g(21), category: "Tractors", caption: "Tractors lined up for the trolley rides" },
  { ...g(8), category: "Stay & Play", caption: "Swings on the garden lawn" },
  { ...g(19), category: "Animals", caption: "A goat at the feeding tray" },
  { ...g(3), category: "Lawns & Events", caption: "Garden walkway lined with flowers" },
  { ...im("home-services-resort"), category: "Stay & Play", caption: "A guest room at the farm" },
  { ...g(4), category: "Animals", caption: "Hens in the poultry unit" },
  { ...g(14), category: "Fields & Polyhouses", caption: "Open ground beside the polyhouses" },
  { ...og(7), category: "Learning & Training", caption: "Interns learning vermicomposting" },
  { ...g(22), category: "Animals", caption: "A monkey in its enclosure" },
  { ...g(25), category: "Stay & Play", caption: "The play area by the farmhouse" },
  { ...g(28), category: "Animals", caption: "Pigeons in the dovecote" },
  { ...g(26), category: "Animals", caption: "Watching the visitors go by" },
];

const categories = [
  "All",
  "Aerial Views",
  "Animals",
  "Dairy & Kitchen",
  "Fields & Polyhouses",
  "Tractors",
  "Lawns & Events",
  "Learning & Training",
  "Stay & Play",
];

// Bento rhythm: a large tile, then small ones, with a wide tile now and then.
function tileClass(i) {
  const n = i % 9;
  if (n === 0) return "sm:col-span-2 sm:row-span-2";
  if (n === 5) return "sm:col-span-2";
  return "";
}

const pad = (n) => String(n).padStart(2, "0");

export default function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  const shown = useMemo(
    () => (category === "All" ? photos : photos.filter((p) => p.category === category)),
    [category]
  );
  const counts = useMemo(() => {
    const map = { All: photos.length };
    photos.forEach((p) => (map[p.category] = (map[p.category] ?? 0) + 1));
    return map;
  }, []);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + shown.length) % shown.length)),
    [shown.length]
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % shown.length)),
    [shown.length]
  );

  const onTabKeyDown = (event) => {
    const i = categories.indexOf(category);
    let n = null;
    if (event.key === "ArrowRight") n = (i + 1) % categories.length;
    if (event.key === "ArrowLeft") n = (i - 1 + categories.length) % categories.length;
    if (event.key === "Home") n = 0;
    if (event.key === "End") n = categories.length - 1;
    if (n === null) return;
    event.preventDefault();
    setCategory(categories[n]);
    document.getElementById(`gallery-tab-${n}`)?.focus();
  };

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
              <p className="mt-4 max-w-xl border-l-3 border-mustard pl-4 text-base leading-relaxed text-limewash/75 sm:text-lg">
                A glimpse of the open spaces, everyday farm life, and memories
                made at Abhinav Agro Farm.
              </p>
            </div>
            <dl className="flex shrink-0 gap-3">
              <div className="rounded-2xl border border-limewash/15 bg-limewash/[0.06] px-5 py-3">
                <dt className="text-xs text-limewash/60">Photos</dt>
                <dd className="display text-3xl text-mustard">{pad(photos.length)}</dd>
              </div>
              <div className="rounded-2xl border border-limewash/15 bg-limewash/[0.06] px-5 py-3">
                <dt className="text-xs text-limewash/60">Categories</dt>
                <dd className="display text-3xl text-mustard">{pad(categories.length - 1)}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Tabs: stick below the header while browsing */}
        <div className="sticky top-[76px] z-30 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
          <div
            role="tablist"
            aria-label="Photo categories"
            onKeyDown={onTabKeyDown}
            className="mx-auto flex max-w-[1320px] gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((item, i) => {
              const selected = item === category;
              return (
                <button
                  key={item}
                  id={`gallery-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="gallery-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCategory(item)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    selected ? "bg-ink text-limewash" : "bg-limewash text-ink/80 hover:bg-[#e3e7d8] hover:text-ink"
                  }`}
                >
                  {item}
                  <span
                    className={`rounded-full px-1.5 text-xs ${selected ? "bg-mustard text-ink" : "bg-ink/10 text-ink/60"}`}
                  >
                    {counts[item]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <section
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${categories.indexOf(category)}`}
          className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="display text-[clamp(2rem,3.5vw,3rem)] text-ink">{category === "All" ? "All photos" : category}</h2>
            <p className="text-sm text-ink/60">
              {shown.length} {shown.length === 1 ? "photo" : "photos"}
            </p>
          </div>

          {/* key remounts the grid so a new category animates in */}
          <ul
            key={category}
            data-no-reveal
            className="grid grid-flow-dense auto-rows-[200px] grid-cols-1 gap-3 sm:auto-rows-[190px] sm:grid-cols-3 lg:auto-rows-[220px] lg:grid-cols-4"
          >
            {shown.map((photo, i) => (
              <li
                key={photo.src}
                className={`gallery-tile group relative overflow-hidden rounded-2xl bg-limewash ${tileClass(i)}`}
                style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Open photo: ${photo.caption}`}
                  className="block h-full w-full cursor-zoom-in"
                >
                  <img
                    src={photo.thumb}
                    alt={photo.caption}
                    loading={i < 6 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0f2117]/85 via-[#0f2117]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-4 translate-y-2 text-left opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-mustard">
                      {photo.category}
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-snug text-white">{photo.caption}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <FiMaximize2 className="h-4 w-4" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />

      {activeIndex !== null && shown[activeIndex] && (
        <Lightbox photos={shown} index={activeIndex} onClose={close} onPrev={prev} onNext={next} onPick={setActiveIndex} />
      )}
    </>
  );
}

function Lightbox({ photos: list, index, onClose, onPrev, onNext, onPick }) {
  const photo = list[index];
  const closeRef = useRef(null);
  const stripRef = useRef(null);
  const touch = useRef(null);

  // Keyboard, scroll lock, and focus.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose, onPrev, onNext]);

  // Keep the active thumbnail in view, and preload the neighbours.
  useEffect(() => {
    stripRef.current
      ?.querySelector(`[data-i="${index}"]`)
      ?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    [list[(index + 1) % list.length], list[(index - 1 + list.length) % list.length]].forEach((p) => {
      const img = new Image();
      img.src = p.src;
    });
  }, [index, list]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${list.length}: ${photo.caption}`}
      className="fixed inset-0 z-[70] flex flex-col bg-[#0b1710]/95 text-limewash backdrop-blur-sm"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) (dx > 0 ? onPrev : onNext)();
        touch.current = null;
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="text-sm font-semibold tracking-[0.12em] text-mustard">
          {pad(index + 1)} <span className="text-limewash/40">/ {pad(list.length)}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-limewash transition-colors hover:bg-mustard hover:text-ink"
        >
          <FiX className="h-5 w-5" />
        </button>
      </div>

      {/* Photo */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.caption}
          onClick={(e) => e.stopPropagation()}
          className="lightbox-img max-h-full max-w-full rounded-2xl object-contain shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-limewash transition-colors hover:bg-mustard hover:text-ink sm:grid"
        >
          <FiChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-limewash transition-colors hover:bg-mustard hover:text-ink sm:grid"
        >
          <FiChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Caption + thumbnails */}
      <div className="px-4 pb-4 pt-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mustard">{photo.category}</p>
          <p className="mt-1 text-base text-limewash/90">{photo.caption}</p>
        </div>
        <ul
          ref={stripRef}
          className="mx-auto mt-4 flex max-w-5xl gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {list.map((p, i) => (
            <li key={p.src} className="shrink-0">
              <button
                type="button"
                data-i={i}
                onClick={() => onPick(i)}
                aria-label={`Show photo ${i + 1}: ${p.caption}`}
                aria-current={i === index ? "true" : undefined}
                className={`block h-14 w-20 overflow-hidden rounded-lg ring-2 transition-[opacity,box-shadow] ${
                  i === index ? "opacity-100 ring-mustard" : "opacity-45 ring-transparent hover:opacity-80"
                }`}
              >
                <img src={p.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
