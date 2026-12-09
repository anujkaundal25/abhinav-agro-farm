"use client";

import { useState } from "react";
import { FaCakeCandles, FaFutbol, FaHorse, FaPeopleGroup, FaPersonSwimming, FaTractor } from "react-icons/fa6";
import { GiCow } from "react-icons/gi";
import { GrYoga } from "react-icons/gr";
import {
  LuBed,
  LuCarrot,
  LuChevronRight,
  LuCloudRain,
  LuHouse,
  LuMoon,
  LuSprout,
  LuSun,
  LuSunrise,
  LuTrophy,
  LuUtensils,
  LuWind,
  LuBaby,
} from "react-icons/lu";
import { PiLeafFill, PiPlantFill } from "react-icons/pi";
import { TbPool } from "react-icons/tb";

const experiences = [
  {
    id: "organic-farm",
    title: "Organic Farm",
    Icon: PiPlantFill,
    image: "/image/home-services-organic.webp",
    features: [
      { Icon: LuSprout, text: "Walk through chemical-free fields and seasonal beds." },
      { Icon: LuCarrot, text: "Pick seasonal produce grown in fertile Sahaspur soil." },
      { Icon: FaPeopleGroup, text: "Guided walks for families, schools, and groups." },
    ],
  },
  {
    id: "resort",
    title: "Farm Stays",
    Icon: LuHouse,
    image: "/image/home-services-resort.webp",
    features: [
      { Icon: LuBed, text: "Peaceful countryside rooms with fresh air." },
      { Icon: LuUtensils, text: "Home-style village meals cooked on the farm." },
      { Icon: LuMoon, text: "Weekend getaways and group stays under the stars." },
    ],
  },
  {
    id: "water-fun",
    title: "Swimming & Rain Dance",
    Icon: TbPool,
    image: "/image/home-services-pool.webp",
    features: [
      { Icon: FaPersonSwimming, text: "Cool off in the outdoor swimming pool." },
      { Icon: LuCloudRain, text: "Dance to the music in the rain dance arena." },
      { Icon: LuBaby, text: "A safe play area for younger children." },
    ],
  },
  {
    id: "yoga-retreats",
    title: "Yoga Retreats",
    Icon: GrYoga,
    image: "/image/home-services-yoga.webp",
    features: [
      { Icon: LuSunrise, text: "Morning pranayama on the lawn at sunrise." },
      { Icon: LuWind, text: "Guided meditation with the hills on the horizon." },
      { Icon: FaPeopleGroup, text: "Group retreats planned around your schedule." },
    ],
  },
  {
    id: "sports",
    title: "Sports",
    Icon: FaFutbol,
    image: "/image/home-services-sports.webp",
    features: [
      { Icon: FaFutbol, text: "Open green grounds for cricket and football." },
      { Icon: LuTrophy, text: "Friendly matches, team days, and tournaments." },
      { Icon: FaPeopleGroup, text: "Outdoor games for all ages." },
    ],
  },
  {
    id: "parties",
    title: "Parties & Birthdays",
    Icon: FaCakeCandles,
    image: "/image/home-services-parties.webp",
    features: [
      { Icon: FaPeopleGroup, text: "Celebrate birthdays, reunions, and get-togethers on the farm." },
      { Icon: FaTractor, text: "Fun activities with village food, tractor rides, and games for children." },
      { Icon: FaHorse, text: "Private lawn setups, village food menus, tractor and horse rides." },
    ],
  },
];

export default function Experiences() {
  const [active, setActive] = useState(experiences.length - 1);
  const current = experiences[active];

  const onKeyDown = (event) => {
    const last = experiences.length - 1;
    let next = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`exp-tab-${experiences[next].id}`)?.focus();
  };

  return (
    <section
      id="experiences"
      className="relative isolate scroll-mt-24 overflow-hidden pb-28 pt-20 md:pt-24"
      style={{
        background:
          "radial-gradient(ellipse 40% 35% at 25% 88%, rgba(255,196,90,0.55), transparent 70%), radial-gradient(ellipse 60% 50% at 85% 10%, rgba(255,236,190,0.7), transparent 70%), linear-gradient(180deg, #fbf3df 0%, #f9ecd0 60%, #f5e2bb 100%)",
      }}
    >
      {/* Organic photo frame shape */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="exp-blob" clipPathUnits="objectBoundingBox">
          <path d="M0.06,0.1 C0.12,0.02 0.3,0.05 0.45,0.03 C0.6,0.01 0.8,-0.01 0.93,0.05 C1.01,0.1 0.99,0.3 0.99,0.5 C0.99,0.7 1.01,0.88 0.93,0.95 C0.82,1.02 0.62,0.97 0.46,0.98 C0.3,0.99 0.12,1.02 0.05,0.93 C-0.01,0.84 0.02,0.66 0.01,0.5 C0,0.34 0,0.18 0.06,0.1 Z" />
        </clipPath>
      </svg>

      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_0.86fr_1.45fr] lg:items-center lg:gap-8 lg:px-8">
        {/* 1. Heading */}
        <div className="text-center">
          <h2 className="heading-serif text-[clamp(2.4rem,3.6vw,3.6rem)] !leading-[1.08] text-[#1c3a1a]">
            Things to Do Between Milking and
            <span className="relative mx-auto mt-3 block w-fit">
              <svg
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -inset-x-8 -inset-y-3 -z-10 h-[calc(100%+1.5rem)] w-[calc(100%+4rem)] -rotate-3 text-[#4b8a24]"
              >
                <path
                  fill="currentColor"
                  d="M18 34 C70 16 160 12 250 12 C320 12 370 16 392 26 C384 36 398 44 388 54 C398 66 384 74 392 86 C340 104 240 106 160 106 C90 106 40 102 10 94 C20 84 4 76 16 66 C2 56 18 48 6 40 Z"
                />
                <path fill="#ffffff" opacity="0.12" d="M40 28 C150 20 270 20 370 28 L370 33 C270 26 150 27 40 34 Z" />
              </svg>
              <span className="script-word block px-4 pb-2 pt-1 text-[1.25em] text-white">Sunset.</span>
              <LuSun aria-hidden="true" className="absolute -right-12 bottom-0 h-11 w-11 text-[#f2b52b]" />
            </span>
          </h2>

          <div aria-hidden="true" className="mx-auto mt-9 flex w-48 items-center gap-3 text-[#4b8a24]">
            <span className="h-px flex-1 bg-[#1c3a1a]/40" />
            <PiLeafFill className="h-5 w-5" />
            <span className="h-px flex-1 bg-[#1c3a1a]/40" />
          </div>

          {/* Line-art farm vignette */}
          <svg
            viewBox="0 0 320 110"
            aria-hidden="true"
            className="mx-auto mt-8 hidden h-auto w-64 text-[#5b9a2e] lg:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 98 C80 88 200 86 312 96" />
            <circle cx="62" cy="34" r="16" />
            <circle cx="48" cy="48" r="12" />
            <circle cx="76" cy="48" r="12" />
            <path d="M62 52 V92" />
            <path d="M118 92 V52 L150 30 L182 52 V92" />
            <path d="M112 56 L150 26 L188 56" />
            <rect x="138" y="66" width="24" height="26" />
            <path d="M138 66 L162 92 M162 66 L138 92" />
            <circle cx="150" cy="46" r="5" />
            <path d="M14 70 H104 M14 82 H104 M24 64 V94 M50 64 V94 M90 64 V94" />
            <path d="M196 72 H300 M196 84 H300 M206 66 V94 M236 66 V94 M266 66 V94 M296 66 V94" />
          </svg>
          <GiCow aria-hidden="true" className="relative -mt-14 ml-[58%] hidden h-10 w-10 text-[#5b9a2e] lg:block" />
        </div>

        {/* 2. Tabs */}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Experiences"
          onKeyDown={onKeyDown}
          className="flex flex-col gap-3"
        >
          {experiences.map((item, index) => {
            const selected = index === active;
            const { Icon } = item;
            return (
              <button
                key={item.id}
                id={`exp-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="exp-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                className={`group flex items-center gap-4 rounded-full py-2.5 pl-2.5 pr-4 text-left text-base font-semibold xl:text-[1.05rem] shadow-[0_10px_24px_-16px_rgba(28,58,26,0.6)] ring-1 transition-[background-color,color,translate,box-shadow] duration-300 ${
                  selected
                    ? "bg-gradient-to-r from-[#2f6b1f] to-[#4b8a24] text-white ring-[#2f6b1f] lg:translate-x-2"
                    : "bg-white/75 text-[#1c3a1a] ring-white hover:bg-white hover:lg:translate-x-1"
                }`}
              >
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-300 ${
                    selected
                      ? "bg-white/15 text-[#ffe08a] ring-white/30"
                      : "bg-[#f3f7ec] text-[#3f7d22] ring-[#3f7d22]/25"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="flex-1 whitespace-nowrap">{item.title}</span>
                <LuChevronRight
                  aria-hidden="true"
                  className={`h-5 w-5 transition-[opacity,translate] duration-300 ${
                    selected ? "opacity-100" : "-translate-x-1 opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* 3. Photo, sign, and details */}
        <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${current.id}`} className="relative">
          <div className="relative">
            <div className="bg-white p-2.5 shadow-[0_30px_60px_-30px_rgba(60,40,10,0.6)]" style={{ clipPath: "url(#exp-blob)" }}>
              <div className="relative aspect-[16/10] overflow-hidden bg-[#2f5a24]" style={{ clipPath: "url(#exp-blob)" }}>
                {experiences.map((item, index) => (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={index === active ? item.title : ""}
                    aria-hidden={index !== active}
                    loading="lazy"
                    data-no-reveal
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Wooden sign with the active experience */}
            <div aria-hidden="true" className="absolute -bottom-6 right-2 hidden w-[200px] sm:block lg:-right-3">
              <div className="absolute left-1/2 top-10 h-24 w-4 -translate-x-1/2 rounded-sm bg-gradient-to-r from-[#4a2f1a] to-[#6e4a2d]" />
              <div className="relative rotate-[-4deg] rounded-lg border-2 border-[#3f2716] bg-[repeating-linear-gradient(0deg,#6e4a2d_0px,#6e4a2d_10px,#634127_11px,#7a5233_22px)] px-4 py-4 text-center shadow-[0_14px_24px_-10px_rgba(50,30,10,0.7)]">
                <PiLeafFill className="absolute left-3 top-2 h-4 w-4 text-[#8bc34a]" />
                <span className="heading-sans block text-[1.35rem] !leading-tight text-[#fbeed2] [text-shadow:0_1px_0_rgba(0,0,0,0.4)]">
                  {current.title}
                  <span className="block text-base font-semibold opacity-90">at the Farm</span>
                </span>
              </div>
            </div>
          </div>

          <ul className="relative z-10 mx-auto -mt-2 grid w-[94%] gap-5 rounded-[28px] bg-white/90 px-6 py-6 shadow-[0_20px_40px_-24px_rgba(60,40,10,0.55)] ring-1 ring-white backdrop-blur sm:mt-4 sm:grid-cols-3 sm:gap-0 sm:px-2">
            {current.features.map(({ Icon, text }, index) => (
              <li
                key={`${current.id}-${index}`}
                className={`flex flex-col items-center px-4 text-center ${
                  index > 0 ? "sm:border-l sm:border-[#4b8a24]/30" : ""
                }`}
              >
                <Icon
                  aria-hidden="true"
                  className={`h-9 w-9 ${index === 2 ? "text-[#7a4a22]" : "text-[#3f8a2a]"}`}
                />
                <p className="mt-3 text-[15px] leading-snug text-[#1c3a1a]">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wooden fence along the bottom */}
      <svg
        viewBox="0 104 1440 66"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58px] w-full sm:h-[66px]"
      >
        <g fill="#6b4524">
          <rect x="0" y="122" width="1440" height="7" />
          <rect x="0" y="142" width="1440" height="7" />
          {Array.from({ length: 19 }, (_, i) => (
            <rect key={i} x={20 + i * 78} y="110" width="10" height="60" rx="2" />
          ))}
        </g>
        <path fill="#eff1e8" d="M0 160 C360 154 1080 154 1440 160 L1440 170 L0 170 Z" />
      </svg>
    </section>
  );
}
