"use client";

import { useEffect, useRef } from "react";
import { FiMapPin } from "react-icons/fi";
import { experiences } from "@/data/experiences";

export default function Hero({ children }) {
  const heroRef = useRef(null);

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

  return (
    <div className="relative">
      {/* Full-screen hero: pinned with position: sticky, the next section scrolls over it. */}
      <section
        id="home"
        ref={heroRef}
        data-dark
        className="sticky top-0 isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink px-5 pb-20 pt-32 sm:pt-36"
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
          <h1 className="hero-display display mx-auto mt-6 max-w-[20ch] text-[clamp(2.8rem,6.4vw,5.6rem)] text-white">
            Where Nature Meets Learning and Experience the{" "}
            <span className="text-mustard">Roots of Life.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[64ch] text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg">
            Welcome to Abhinav Agro Farm, where authentic farming, experiential
            learning and unforgettable countryside experiences come together.
            Discover the beauty of rural life through agriculture, animal
            husbandry, farm activities and nature-based adventures.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#experiences"
              className="rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              Explore Experiences
            </a>
            <a
              href="/contact#enquiry"
              className="rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-limewash"
            >
              Plan Your Visit
            </a>
          </div>
          <ul className="mx-auto mt-8 hidden sm:flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-white/80">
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

      {/* Sheet that slides up over the pinned hero. */}
      <div className="relative z-10 rounded-t-[2rem] bg-limewash shadow-[0_-30px_60px_-20px_rgba(0,0,0,0.45)] sm:rounded-t-[3rem]">
        {children}
      </div>
    </div>
  );
}
