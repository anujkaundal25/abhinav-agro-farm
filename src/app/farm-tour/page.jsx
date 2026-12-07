"use client";

import React, { useState } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCalendar,
  FiCheck,
  FiClock,
  FiCompass,
  FiEye,
  FiGrid,
  FiInfo,
  FiMap,
  FiMapPin,
  FiPhone,
  FiSun,
  FiUsers,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

const farmStops = [
  {
    number: "01",
    title: "Organic vegetable beds",
    subtitle: "Living Soil & Heirloom Greens",
    text: "See seasonal vegetables growing in the soil and learn about the care behind each crop.",
    fieldNote:
      "Walk along raised composted beds watered by foothill channels. Taste fresh herbs and see natural pest management up close.",
    bestTime: "8:30 AM – 10:30 AM",
    duration: "25 mins",
    image: "/image/home-services-organic.webp",
    alt: "Organic vegetable beds at the farm",
    coords: { x: 20, y: 28 },
  },
  {
    number: "02",
    title: "Sahiwal dairy",
    subtitle: "Indigenous Herd & A2 Milk Craft",
    text: "Meet the herd and discover the everyday work of cattle care, milking, and dairy management.",
    fieldNote:
      "Meet our gentle indigenous Sahiwal cows, inspect the fodder preparation unit, and learn how pure A2 milk is harvested cleanly.",
    bestTime: "9:00 AM – 11:00 AM",
    duration: "30 mins",
    image: "/image/agriculture-9.webp",
    alt: "Dairy farming at Abhinav Agro Farm",
    coords: { x: 52, y: 20 },
  },
  {
    number: "03",
    title: "Fish pond",
    subtitle: "Integrated Pond Aquaculture",
    text: "Get a closer look at pond fisheries and how fish are raised as part of farm life.",
    fieldNote:
      "Observe aeration ripples across the freshwater pond and understand how nutrient-rich pond water supports surrounding orchards.",
    bestTime: "10:00 AM – 12:00 PM",
    duration: "20 mins",
    image: "/image/agriculture-3.webp",
    alt: "Fish farming and pond life",
    coords: { x: 80, y: 34 },
  },
  {
    number: "04",
    title: "Mushroom growing",
    subtitle: "Cool-Climate Spore Rooms",
    text: "Explore the growing rooms and learn how mushrooms are cultivated and harvested.",
    fieldNote:
      "Step inside temperature-regulated dark rooms to see mycelium fruiting blocks and delicate hand-harvesting techniques.",
    bestTime: "11:00 AM – 2:00 PM",
    duration: "20 mins",
    image: "/image/agriculture-1.webp",
    alt: "Mushroom cultivation",
    coords: { x: 72, y: 68 },
  },
  {
    number: "05",
    title: "Seasonal crop fields",
    subtitle: "Foothill Harvest Rhythms",
    text: "Walk between the fields and see how crops change with the season and the rhythm of the farm.",
    fieldNote:
      "Follow the tractor tracks between multi-crop plots, spotting pollinators, border marigolds, and seasonal grains in rotation.",
    bestTime: "3:30 PM – 5:00 PM",
    duration: "30 mins",
    image: "/image/agriculture-4.webp",
    alt: "Seasonal crops growing in the fields",
    coords: { x: 42, y: 76 },
  },
  {
    number: "06",
    title: "Open-air farm life",
    subtitle: "Meadow Games & Slow Afternoons",
    text: "Make time for outdoor games, fresh air, and the easy pace of a day in the countryside.",
    fieldNote:
      "Unwind on the open green lawns with traditional outdoor games, shaded seating, and clear views toward the Shivalik ridges.",
    bestTime: "4:00 PM – Sunset",
    duration: "45 mins",
    image: "/image/Open-air-farm-life.webp",
    alt: "Open green grounds for outdoor activities",
    coords: { x: 18, y: 64 },
  },
];

const visitorProfiles = [
  {
    id: "family",
    label: "Family Outing",
    badge: "All Ages",
    pace: "Relaxed · ~2.5 Hours",
    recommendedStops: ["01", "02", "03", "06"],
    note: "Ideal for children and grandparents—includes feeding time near the Sahiwal dairy and open lawn games.",
  },
  {
    id: "school",
    label: "School & Educational",
    badge: "Guided Learning",
    pace: "Interactive · ~3 Hours",
    recommendedStops: ["01", "02", "03", "04", "05"],
    note: "Hands-on walkthrough of integrated farming, soil composting, mushroom rooms, and sustainable water cycles.",
  },
  {
    id: "group",
    label: "Weekend Group",
    badge: "Full Estate Trail",
    pace: "Unrushed · Half Day",
    recommendedStops: ["01", "02", "03", "04", "05", "06"],
    note: "Complete loop across all 6 farm zones ending with late-afternoon field walks and outdoor recreation.",
  },
];

export default function FarmTourPage() {
  const [activeStopIndex, setActiveStopIndex] = useState(0);
  const [viewMode, setViewMode] = useState("trail"); // "trail" | "grid"
  const [selectedProfile, setSelectedProfile] = useState("family");

  const activeStop = farmStops[activeStopIndex];
  const currentProfile =
    visitorProfiles.find((p) => p.id === selectedProfile) || visitorProfiles[0];

  return (
    <>
      <Header />
      <main className="bg-paper text-ink selection:bg-mustard selection:text-ink">
        {/* ================= 1. EDITORIAL HERO WITH TOPOGRAPHICAL TRAIL ================= */}
        <section
          id="tour"
          className="relative overflow-hidden bg-ink text-limewash"
        >
          {/* Subtle Topographical Contour Lines */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
            viewBox="0 0 1440 800"
            fill="none"
          >
            <path
              d="M-120 140C180 80 340 290 640 240C940 190 1120 40 1540 130"
              stroke="#F3EFE6"
              strokeWidth="1.5"
            />
            <path
              d="M-120 340C220 260 410 470 720 410C1030 350 1210 210 1540 310"
              stroke="#F3EFE6"
              strokeWidth="1.5"
            />
            <path
              d="M-120 560C250 490 460 660 790 590C1120 520 1280 410 1540 510"
              stroke="#E4B441"
              strokeWidth="1.5"
              strokeDasharray="8 8"
            />
          </svg>

          <div className="relative mx-auto max-w-[1320px] px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            {/* Field Journal Top Meta Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-limewash/15 pb-5 text-xs uppercase tracking-[0.2em] text-limewash/70">
              <span className="inline-flex items-center gap-2">
                <FiCompass className="h-4 w-4 text-mustard" />
                Field Journal · Sahaspur, Dehradun
              </span>
              <span className="inline-flex items-center gap-2">
                <FiMapPin className="h-3.5 w-3.5 text-mustard" />
                30.3912° N, 77.8075° E · Foothills Trail
              </span>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-mustard/40 bg-mustard/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-mustard">
                  <span>Guided Agro-Estate Walk</span>
                </div>

                <h1 className="hero-display display mt-6 max-w-[11ch] text-[clamp(1.3rem,5.5vw,3.5rem)] leading-[0.95]">
                  Come see where <span className="text-mustard">farm life</span> begins.
                </h1>

                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-limewash/80">
                  Follow the path from the fields to the dairy, meet the life
                  and work behind your food, and enjoy a slower day in the
                  countryside.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#visitor-information"
                    className="inline-flex items-center gap-2 rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#ecc25a]"
                  >
                    Plan your visit
                    <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                  <a
                    href="#farm-stops"
                    className="inline-flex items-center gap-2 rounded-full border border-limewash/30 px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-limewash/10"
                  >
                    Explore the trail
                    <FiArrowDownRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Botanical Arch Framed Hero Visual + Floating Field Stamp */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-t-[160px] rounded-b-[28px] border border-limewash/15 bg-[#2a4a37] p-2.5 shadow-2xl">
                  <div className="relative overflow-hidden rounded-t-[150px] rounded-b-[20px]">
                    <img
                      src="/image/home-home-page.webp"
                      alt="Aerial view of Abhinav Agro Farm and its fields"
                      fetchPriority="high"
                      className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-mustard">
                          Working Estate
                        </p>
                        <p className="mt-1 text-base font-medium text-white sm:text-lg">
                          A working farm in the foothills of Dehradun
                        </p>
                      </div>
                      <span className="rounded-full bg-ink/80 px-3.5 py-1.5 text-xs font-medium text-limewash backdrop-blur-sm">
                        06 Guided Stops
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Stamp Card */}
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#223c2e] px-5 py-3.5 sm:absolute sm:-top-10 sm:left-45 sm:mt-0 sm:max-w-[270px] sm:shadow-lg border-2 border-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mustard">
                      Prior Confirmation
                    </p>
                    <p className="mt-0.5 text-sm text-limewash/90">
                      Tailored for families, schools & groups
                    </p>
                  </div>
                  <div className="ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mustard text-ink">
                    <FiCompass className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 2. ESTATE METRICS RIBBON ================= */}
        <section className="border-b border-ink/10 bg-limewash">
          <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-ink/10 px-5 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
            {[
              {
                highlight: "8",
                detail: "farm units to discover",
                sub: "Integrated crops, dairy, pond & mushrooms",
              },
              {
                highlight: "A2",
                detail: "dairy made on the farm",
                sub: "Indigenous Sahiwal herd cared for daily",
              },
              {
                highlight: "All ages",
                detail: "welcome to explore",
                sub: "Easy walking paths & open green lawns",
              },
            ].map((item) => (
              <div
                key={item.highlight}
                className="py-7 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-baseline gap-3">
                  <p className="display text-4xl text-ink sm:text-5xl">
                    {item.highlight}
                  </p>
                  <p className="text-base font-semibold text-ink">
                    {item.detail}
                  </p>
                </div>
                <p className="mt-1.5 text-sm text-ink/65">{item.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 3. INTERACTIVE FARM TRAIL & LOOKBOOK ================= */}
        <section
          id="farm-stops"
          className="scroll-mt-24 bg-paper py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            {/* Section Header + View Switcher */}
            <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                  <FiMap className="h-4 w-4" />A day on the farm
                </p>
                <h2 className="display mt-3 max-w-[15ch] text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] text-ink">
                  Follow the little things that make a farm.
                </h2>
              </div>

              <div className="flex flex-col items-start gap-4 md:items-end">
                <p className="max-w-[42ch] text-base leading-relaxed text-ink/70 md:text-right">
                  Every stop offers a different view of agriculture, animals,
                  and the people who care for them.
                </p>

                {/* Interactive Mode Switcher */}
                <div
                  role="tablist"
                  aria-label="Farm tour display mode"
                  className="inline-flex rounded-full border border-ink/15 bg-limewash p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "trail"}
                    onClick={() => setViewMode("trail")}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      viewMode === "trail"
                        ? "bg-ink text-limewash"
                        : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    <FiCompass className="h-4 w-4" />
                    Interactive Trail
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "grid"}
                    onClick={() => setViewMode("grid")}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      viewMode === "grid"
                        ? "bg-ink text-limewash"
                        : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    <FiGrid className="h-4 w-4" />
                    All 6 Stops
                  </button>
                </div>
              </div>
            </div>

            {viewMode === "trail" ? (
              /* ---- INTERACTIVE ESTATE TRAIL EXPLORER ---- */
              <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                {/* Left: Illustrated Interactive Estate Map */}
                <div className="flex flex-col justify-between rounded-[28px] border border-ink/12 bg-limewash p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-silt">
                        Interactive Estate Map
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-ink">
                        Select a waypoint along the walking loop
                      </h3>
                    </div>
                    <span className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink/75 border border-ink/10">
                      Stop {activeStop.number} of 06
                    </span>
                  </div>

                  {/* Illustrated Topographic Trail Canvas */}
                  <div className="relative my-6 aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-ink/10 bg-[#e7e2d4]">
                    {/* Decorative Field Zones & Connecting Trail Path */}
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="h-full w-full"
                    >
                      {/* Soft Field Patches */}
                      <ellipse
                        cx="22"
                        cy="28"
                        rx="18"
                        ry="15"
                        fill="#d5decb"
                      />
                      <ellipse
                        cx="52"
                        cy="20"
                        rx="17"
                        ry="13"
                        fill="#dfd6c3"
                      />
                      <ellipse
                        cx="80"
                        cy="34"
                        rx="15"
                        ry="14"
                        fill="#cad9d5"
                      />
                      <ellipse
                        cx="72"
                        cy="68"
                        rx="16"
                        ry="14"
                        fill="#d8d1c2"
                      />
                      <ellipse
                        cx="42"
                        cy="76"
                        rx="19"
                        ry="14"
                        fill="#d5decb"
                      />
                      <ellipse
                        cx="18"
                        cy="64"
                        rx="15"
                        ry="15"
                        fill="#dce3cf"
                      />

                      {/* Dashed Walking Loop */}
                      <path
                        d="M 20 28 Q 36 16, 52 20 T 80 34 Q 82 52, 72 68 T 42 76 Q 26 74, 18 64 Q 15 46, 20 28"
                        fill="none"
                        stroke="#1A3024"
                        strokeOpacity="0.35"
                        strokeWidth="0.9"
                        strokeDasharray="2.2 2"
                      />
                    </svg>

                    {/* Compass Rose Badge */}
                    <div className="pointer-events-none absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-1 text-[11px] font-semibold text-ink/70 backdrop-blur-sm">
                      <FiCompass className="h-3.5 w-3.5 text-silt" />
                      North · Shivalik View
                    </div>

                    {/* Interactive Waypoint Pins */}
                    {farmStops.map((stop, idx) => {
                      const isSelected = idx === activeStopIndex;
                      return (
                        <button
                          key={stop.number}
                          type="button"
                          onClick={() => setActiveStopIndex(idx)}
                          style={{
                            left: `${stop.coords.x}%`,
                            top: `${stop.coords.y}%`,
                          }}
                          aria-label={`Select stop ${stop.number}: ${stop.title}`}
                          className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                            isSelected ? "z-20 scale-110" : "z-10 hover:scale-105"
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-colors sm:h-11 sm:w-11 ${
                              isSelected
                                ? "border-ink bg-mustard text-ink ring-4 ring-mustard/35"
                                : "border-limewash bg-ink text-limewash group-hover:bg-mustard group-hover:text-ink"
                            }`}
                          >
                            {stop.number}
                          </span>
                          <span
                            className={`mt-1.5 hidden whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm sm:block ${
                              isSelected
                                ? "bg-ink text-limewash"
                                : "bg-paper/95 text-ink/80"
                            }`}
                          >
                            {stop.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Pill Selector Strip */}
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {farmStops.map((stop, idx) => (
                      <button
                        key={stop.number}
                        type="button"
                        onClick={() => setActiveStopIndex(idx)}
                        className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                          idx === activeStopIndex
                            ? "border-ink bg-ink text-limewash"
                            : "border-ink/10 bg-paper text-ink/75 hover:border-ink/30"
                        }`}
                      >
                        <span
                          className={`block text-[11px] font-bold ${
                            idx === activeStopIndex
                              ? "text-mustard"
                              : "text-silt"
                          }`}
                        >
                          {stop.number}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-medium">
                          {stop.title.split(" ")[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right: Active Stop Field Journal Dossier */}
                <article className="flex flex-col overflow-hidden rounded-[28px] border border-ink/12 bg-limewash">
                  <div className="relative overflow-hidden bg-sage/30">
                    <img
                      src={activeStop.image}
                      alt={activeStop.alt}
                      className="aspect-[16/10] w-full object-cover transition-all duration-500"
                    />
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-1.5 text-xs font-semibold tracking-wider text-limewash backdrop-blur-sm">
                      <span className="text-mustard">
                        STOP {activeStop.number}
                      </span>
                      <span>·</span>
                      <span>{activeStop.subtitle}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h3 className="display text-3xl text-ink sm:text-4xl">
                        {activeStop.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-ink/80">
                        {activeStop.text}
                      </p>

                      {/* Field Note Callout */}
                      <div className="mt-5 rounded-2xl border-l-4 border-mustard bg-paper p-4">
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-silt">
                          <FiEye className="h-3.5 w-3.5" />
                          What you’ll experience
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                          {activeStop.fieldNote}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                      <div className="flex flex-wrap gap-4 text-xs font-medium text-ink/75">
                        <span className="inline-flex items-center gap-1.5">
                          <FiSun className="h-4 w-4 text-silt" />
                          Best: {activeStop.bestTime}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FiClock className="h-4 w-4 text-silt" />
                          Approx. {activeStop.duration}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveStopIndex((prev) =>
                              prev === 0 ? farmStops.length - 1 : prev - 1
                            )
                          }
                          className="rounded-full border border-ink/20 px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-ink hover:text-limewash"
                        >
                          Prev
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveStopIndex((prev) =>
                              prev === farmStops.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
                        >
                          Next Stop
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ) : (
              /* ---- ALL 6 STOPS EDITORIAL GRID ---- */
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {farmStops.map((stop, idx) => (
                  <article
                    key={stop.number}
                    className="group flex flex-col overflow-hidden rounded-[24px] border border-ink/10 bg-limewash transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative overflow-hidden bg-sage/30">
                      <img
                        src={stop.image}
                        alt={stop.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-mustard backdrop-blur-sm">
                        {stop.number}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-silt">
                          {stop.subtitle}
                        </p>
                        <h3 className="display mt-1.5 text-3xl text-ink">
                          {stop.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-ink/70">
                          {stop.text}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-ink/65">
                        <span className="inline-flex items-center gap-1.5">
                          <FiClock className="h-3.5 w-3.5 text-silt" />
                          {stop.duration}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveStopIndex(idx);
                            setViewMode("trail");
                          }}
                          className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4"
                        >
                          View on trail map
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ================= 4. TAILORED VISIT PLANNER (FAMILIES / SCHOOLS / GROUPS) ================= */}
        <section className="border-y border-ink/10 bg-sage/35 py-16 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                  <FiUsers className="h-4 w-4" />
                  Families · Schools · Groups
                </p>
                <h2 className="display mt-3 max-w-[15ch] text-[clamp(2.5rem,5vw,4.2rem)] leading-[0.98] text-ink">
                  Make room for a little discovery.
                </h2>
                <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-ink/75">
                  Whether you are planning a family day out or an educational
                  visit, choose your group style to preview a suggested farm
                  route.
                </p>

                {/* Group Type Tabs */}
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {visitorProfiles.map((profile) => {
                    const active = profile.id === selectedProfile;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        onClick={() => setSelectedProfile(profile.id)}
                        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                          active
                            ? "bg-ink text-limewash shadow-sm"
                            : "border border-ink/20 bg-paper/80 text-ink hover:bg-paper"
                        }`}
                      >
                        {profile.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Suggested Itinerary Card */}
              <div className="rounded-[26px] border border-ink/12 bg-paper p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                  <div>
                    <span className="rounded-full bg-mustard/25 px-3 py-1 text-xs font-semibold text-ink">
                      {currentProfile.badge}
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold text-ink">
                      {currentProfile.label} Route
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-silt">
                    <FiClock className="h-4 w-4" />
                    {currentProfile.pace}
                  </span>
                </div>

                <p className="mt-4 leading-relaxed text-ink/75">
                  {currentProfile.note}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-silt">
                    Highlighted Stops
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {currentProfile.recommendedStops.map((stopNum) => {
                      const stopObj = farmStops.find(
                        (s) => s.number === stopNum
                      );
                      return (
                        <span
                          key={stopNum}
                          className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-limewash px-3.5 py-1.5 text-xs font-semibold text-ink"
                        >
                          <FiCheck className="h-3.5 w-3.5 text-silt" />
                          {stopNum} · {stopObj?.title}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5">
                  <span className="text-xs text-ink/60">
                    Custom schedules available upon call
                  </span>
                  <a
                    href="#visitor-information"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
                  >
                    Ask about a visit
                    <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 5. PERFORATED FIELD PASS & VISITOR INFORMATION ================= */}
        <section
          id="visitor-information"
          className="scroll-mt-24 bg-limewash py-20 md:py-28"
        >
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                  <FiInfo className="h-4 w-4" />
                  Visitor information
                </p>
                <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.98] text-ink">
                  Before you arrive.
                </h2>
              </div>
              <p className="max-w-[50ch] text-lg leading-relaxed text-ink/70 lg:justify-self-end">
                A few simple details will help you enjoy an easy, comfortable
                day around the farm.
              </p>
            </div>

            {/* Perforated Ticket / Field Pass Layout */}
            <div className="mt-12 overflow-hidden rounded-[28px] border border-ink/15 bg-paper shadow-sm">
              {/* Top Pass Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 bg-ink px-6 py-4 text-limewash sm:px-8">
                <div className="flex items-center gap-3">
                  <FiCalendar className="h-5 w-5 text-mustard" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    Abhinav Agro Farm · Visitor Field Pass
                  </span>
                </div>
                <span className="text-xs text-limewash/70">
                  Sahaspur · Dehradun · Uttarakhand
                </span>
              </div>

              {/* 4-Column Visitor Details */}
              <div className="grid divide-y divide-ink/10 md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
                <article className="p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-limewash text-silt">
                    <FiClock aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">
                    Visit timing
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">
                    Visits are arranged by prior confirmation. Call us to
                    choose a suitable day and time.
                  </p>
                </article>

                <article className="p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-limewash text-silt">
                    <FiSun aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">
                    What to wear
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">
                    Choose comfortable clothes and closed shoes for walking
                    across fields and farm areas.
                  </p>
                </article>

                <article className="p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-limewash text-silt">
                    <FiMapPin aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">
                    Location
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink/70">
                    Sahaspur, Dehradun, Uttarakhand
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4 transition-colors hover:text-silt"
                  >
                    Get directions
                    <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </article>

                <article className="bg-limewash/45 p-6 sm:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mustard text-ink">
                    <FiPhone aria-hidden="true" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">
                    Confirm your visit
                  </h3>
                  <div className="mt-3 space-y-2">
                    <a
                      href="tel:+919259270520"
                      className="block font-semibold text-ink hover:underline"
                    >
                      +91 92592 70520
                    </a>
                    <a
                      href="tel:+919999103768"
                      className="block font-semibold text-ink hover:underline"
                    >
                      +91 99991 03768
                    </a>
                  </div>
                  <a
                    href="https://wa.me/919259270520?text=Hello%20Abhinav%20Agro%20Farm%2C%20I%20would%20like%20to%20plan%20a%20farm%20visit."
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
                  >
                    <FaWhatsapp className="h-4 w-4 text-mustard" />
                    Message on WhatsApp
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}