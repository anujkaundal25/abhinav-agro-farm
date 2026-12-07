"use client";

import { useState } from "react";

const experiences = [
  {
    id: "organic-farm",
    title: "Organic farm",
    image: "/image/home-services-organic.webp",
    text: "Walk through chemical-free fields, seasonal beds, and fertile Sahaspur soil tended with care.",
    points: ["Chemical-free crops", "Seasonal produce", "Guided walks"],
  },
  {
    id: "resort",
    title: "Farm stays",
    image: "/image/home-services-resort.webp",
    text: "Stay the night in peaceful countryside rooms with fresh air and unhurried farm hospitality.",
    points: ["Countryside rooms", "Village meals", "Weekend and group stays"],
  },
  {
    id: "water-fun",
    title: "Swimming & rain dance",
    image: "/image/home-services-pool.webp",
    text: "Cool off in the outdoor pool, then enjoy the rain dance between farm activities.",
    points: ["Outdoor pool", "Rain dance arena", "Children's play area"],
  },
  {
    id: "yoga-retreats",
    title: "Yoga retreats",
    image: "/image/home-services-yoga.webp",
    text: "Morning pranayama and mindful movement on the lawn, with the hills on the horizon.",
    points: ["Guided sessions", "Meditation", "Group retreats"],
  },
  {
    id: "sports",
    title: "Sports",
    image: "/image/home-services-sports.webp",
    text: "Open green grounds for friendly matches, team days and tournaments.",
    points: ["Cricket", "Football", "Outdoor games"],
  },
  {
    id: "parties",
    title: "Parties & birthdays",
    image: "/image/home-services-parties.webp",
    text: "Celebrate birthdays, reunions, and get-togethers on the lawn with village food, tractor rides, and games for children.",
    points: ["Private lawn setups", "Village food menus", "Tractor and horse rides"],
  },
];

export default function Experiences() {
  const [active, setActive] = useState(0);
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
    <section id="experiences" data-dark className="scroll-mt-24 bg-ink py-20 text-limewash md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <h2 className="display max-w-[16ch] text-[clamp(2.6rem,5vw,4.5rem)]">
          Things to do between milking and sunset.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div role="tablist" aria-orientation="vertical" aria-label="Experiences" onKeyDown={onKeyDown} className="flex flex-col">
            {experiences.map((item, index) => {
              const selected = index === active;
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
                  className={`flex items-center justify-between border-b border-limewash/15 py-4 text-left text-2xl font-medium transition-colors sm:text-3xl ${
                    selected ? "text-mustard" : "text-limewash/55 hover:text-limewash"
                  }`}
                >
                  {item.title}
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full bg-mustard transition-transform duration-300 ${selected ? "scale-100" : "scale-0"}`}
                  />
                </button>
              );
            })}
          </div>

          <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${current.id}`}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-[#2a4a37]" data-cursor="view">
              {experiences.map((item, index) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt={index === active ? item.title : ""}
                  aria-hidden={index !== active}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    index === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-[1.4fr_1fr]">
              <p className="max-w-[48ch] text-lg leading-relaxed text-limewash/80">{current.text}</p>
              <ul className="space-y-1.5 text-limewash/70">
                {current.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sage" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
