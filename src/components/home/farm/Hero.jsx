"use client";

import { useEffect, useRef, useState } from "react";
import { FiMapPin } from "react-icons/fi";
import Contours from "@/components/ui/Contours";
import { experiences } from "@/data/experiences";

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

export default function Hero() {
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const [openSpot, setOpenSpot] = useState(null);

  // Hero stays pinned; as the next section slides over it, the text drifts up
  // and fades, the photo zooms in slightly, and the shade darkens.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
      hero.style.setProperty("--hp", p.toFixed(4));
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
    <div className="relative">
      {/* Full-screen hero: pinned with position: sticky, the next section scrolls over it. */}
      <section
        id="home"
        ref={heroRef}
        data-dark
        className="sticky top-0 isolate flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden bg-ink px-5 pb-16 pt-36"
      >
        <img
          src="/image/main-hero-section.webp"
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover will-change-transform"
          style={{
            objectPosition: "50% 30%",
            transform: "scale(calc(1 + var(--hp, 0) * 0.12))",
          }}
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/45 to-black/65" />
        <div
          className="absolute inset-0 -z-10 bg-black"
          style={{ opacity: "calc(var(--hp, 0) * 0.55)" }}
        />

        <div
          className="mx-auto max-w-4xl text-center text-white will-change-transform"
          style={{
            opacity: "calc(1 - var(--hp, 0) * 1.4)",
            transform:
              "translateY(calc(var(--hp, 0) * -90px)) scale(calc(1 - var(--hp, 0) * 0.08))",
          }}
        >
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-white/30 backdrop-blur">
            <FiMapPin aria-hidden="true" className="h-4 w-4 text-mustard" />
            Sahaspur, Dehradun
          </p>
          <h1 className="hero-display display mx-auto mt-6 max-w-[16ch] text-[clamp(3.2rem,8.4vw,7rem)] text-white">
            Beyond the City,{" "}
            <span className="text-mustard">Closer to Nature.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed text-white/85">
            Experience authentic village life, farm activities, traditional
            food, nature, and unforgettable moments with your family.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact#enquiry"
              className="rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              Plan your visit
            </a>
            <a
              href="#activities"
              className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-limewash"
            >
              See farm activities
            </a>
          </div>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-white/80">
            {experiences.map((item, i) => (
              <li key={item.slug} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-mustard" />}
                <a href={item.href} className="underline-offset-4 hover:text-white hover:underline">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative z-10 overflow-hidden rounded-t-[2rem] bg-limewash pt-14 shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.45)] sm:rounded-t-[3rem] sm:pt-20">
      <Contours className="pointer-events-none absolute inset-x-0 top-0 h-[640px] w-full text-ink/[0.09]" />

      <div className="relative mx-auto max-w-3xl px-5 pb-10 text-center">
        <h2 className="display text-[clamp(2.4rem,6vw,4.5rem)] text-ink">
          The farm, seen from above.
        </h2>
        <p className="mx-auto mt-4 max-w-[56ch] text-lg leading-relaxed text-ink/75">
          Walk through the dairy, the fish pond, and the vegetable beds, then
          stay for village food, a swim, or a celebration under the open sky.
        </p>
      </div>

      <div id="tour" className="relative mx-auto max-w-[1320px] scroll-mt-24 px-3 pb-6 sm:px-6 lg:px-8">
        <div ref={stageRef} className="map-stage relative overflow-hidden rounded-[28px] bg-ink shadow-[0_40px_80px_-40px_rgba(29,53,39,0.55)]">
          <img
            src="/image/home-home-page.webp"
            alt="Drone view of Abhinav Agro Farm: dairy sheds, polyhouses, an event lawn, and fields beside the river"
            className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]"
            style={{ objectPosition: "50% 30%" }}
            fetchPriority="high"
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
    </div>
  );
}
