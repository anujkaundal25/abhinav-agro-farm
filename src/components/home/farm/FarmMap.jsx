"use client";

import { useEffect, useRef, useState } from "react";
import Contours from "@/components/ui/Contours";

// Positions are percentages of the drone photo as cropped below
// (16:9, object-position center 30%).
const spots = [
  { id: "river", label: "Riverbank", note: "Tractor rides head toward the river.", x: 69, y: 13 },
  { id: "fields-west", label: "Crop fields", note: "Seasonal vegetables, mustard and pulses.", x: 11, y: 34 },
  { id: "dairy", label: "Dairy sheds", note: "Home of our Sahiwal cows and the milk unit.", x: 60, y: 46 },
  { id: "pond", label: "Fish pond", note: "See how pond fisheries are managed.", x: 80, y: 42 },
  { id: "poly", label: "Polyhouses", note: "Mushrooms and protected vegetable beds.", x: 40, y: 59 },
  { id: "lawn", label: "Event Lawn", note: "Open lawn for weddings, parties, and games.", x: 66, y: 75 },
  { id: "fields-east", label: "Ploughed fields", note: "Walk the furrows between sowings.", x: 87, y: 84 },
];

export default function FarmMap() {
  const stageRef = useRef(null);
  const [openSpot, setOpenSpot] = useState(null);

  // The drone photo tilts up flat as it scrolls into view.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = stage.parentElement.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const end = vh * 0.12;
      const p = Math.min(1, Math.max(0, (start - top) / (start - end)));
      stage.style.setProperty("--p", p.toFixed(4));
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

  return (
    <section id="explore" className="relative isolate scroll-mt-24 overflow-hidden bg-limewash pt-20 md:pt-28">
      <Contours className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] w-full text-ink/[0.09]" />

      <div className="relative mx-auto max-w-4xl px-5 pb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">Explore the Farm</p>
        <h2 className="display mt-3 text-[clamp(2.4rem,6vw,4.5rem)] text-ink">The Farm Seen from Above</h2>
        <p className="mt-4 text-[clamp(1.3rem,2.4vw,1.8rem)] text-[#3f7d22]">
          <span className="heading-serif">&ldquo;Under the Same Sky, Closer to Nature.&rdquo;</span>
        </p>
        <p className="mx-auto mt-4 max-w-[60ch] text-lg leading-relaxed text-ink/75">
          A living dairy and organic farm where families, schools, tourists and
          corporate groups come to experience authentic farm life. From fresh
          vegetables to A2 ghee made in clay pots, almost everything you enjoy
          here comes straight from our land, bringing you closer to the roots of
          nature and sustainable living.
        </p>
      </div>

      <div id="tour" className="relative mx-auto max-w-[1320px] scroll-mt-24 px-3 pb-6 sm:px-6 lg:px-8">
        <div ref={stageRef} className="map-stage relative overflow-hidden rounded-[28px] bg-ink shadow-[0_40px_80px_-40px_rgba(29,53,39,0.55)]">
          <img
            src="/image/home-home-page.webp"
            alt="Drone view of Abhinav Agro Farm: dairy sheds, polyhouses, an event lawn, and fields beside the river"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
            style={{ objectPosition: "50% 30%" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />

          {spots.map((spot) => {
            const isOpen = openSpot === spot.id;
            return (
              <div
                key={spot.id}
                className="absolute hidden -translate-x-1/2 -translate-y-1/2 sm:block"
                style={{ left: `${spot.x}%`, top: `${spot.y}%`, zIndex: isOpen ? 20 : 10 }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setOpenSpot(spot.id)}
                  onMouseLeave={() => setOpenSpot(null)}
                  onFocus={() => setOpenSpot(spot.id)}
                  onBlur={() => setOpenSpot(null)}
                  onClick={() => setOpenSpot(isOpen ? null : spot.id)}
                  aria-expanded={isOpen}
                  aria-describedby={`spot-${spot.id}`}
                  className="group flex items-center gap-2"
                >
                  <span className="relative grid h-4 w-4 place-items-center">
                    <span className="pin-pulse absolute inset-0 rounded-full bg-mustard" />
                    <span className="relative h-4 w-4 rounded-full border-2 border-white bg-mustard" />
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink shadow-sm backdrop-blur">
                    {spot.label}
                  </span>
                </button>
                <p
                  id={`spot-${spot.id}`}
                  role="tooltip"
                  className={`absolute w-56 rounded-2xl bg-ink px-4 py-3 text-left text-sm leading-snug text-limewash shadow-lg transition-[opacity,transform] duration-200 ${
                    spot.y > 60 ? "bottom-full mb-2" : "top-full mt-2"
                  } ${spot.x > 70 ? "right-0" : "left-0"} ${
                    isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
                  }`}
                >
                  {spot.note}
                </p>
              </div>
            );
          })}

          <p className="absolute bottom-4 left-5 hidden text-sm font-medium text-white/90 sm:block">
            Hover over a pin to learn more.
          </p>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 px-2 sm:hidden">
          {spots.map((spot) => (
            <li key={spot.id} className="text-sm leading-snug">
              <span className="font-semibold text-ink">{spot.label}</span>
              <span className="block text-ink/65">{spot.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
