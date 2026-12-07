"use client";

import { useRef, useState } from "react";

const units = [
  { title: "Mushroom Farming", kind: "Crops", text: "Growing rooms, cultivation conditions, and harvesting." },
  { title: "Dairy Farming", kind: "Animals", text: "Cattle care, feeding, milking, and dairy management." },
  { title: "Fisheries", kind: "Water", text: "Pond management and fish-rearing methods." },
  { title: "Vegetable Farming", kind: "Crops", text: "Seasonal beds and natural growing practices." },
  { title: "Mustard Farming", kind: "Crops", text: "The crop cycle from sowing to oil production." },
  { title: "Beekeeping", kind: "Insects", text: "Beekeeping, pollination, and honey production." },
  { title: "Poultry Farming", kind: "Animals", text: "Bird care, daily farm routines, and egg production." },
  { title: "Goat Farming", kind: "Animals", text: "Breeds, feeding, and everyday animal husbandry." },
];

export default function LifeForms() {
  const [hovered, setHovered] = useState(null);
  const floatRef = useRef(null);
  const listRef = useRef(null);

  const onMove = (event) => {
    const box = listRef.current.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (floatRef.current) {
      floatRef.current.style.transform = `translate3d(${x + 40}px, ${y}px, 0) rotate(-4deg)`;
    }
  };

  return (
    <section id="life-forms" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)] text-ink">
            Agriculture in Many Forms
          </h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Plants, animals, water, and soil work together here. Each unit is
            open to visitors, with demonstrations for school and college groups.
          </p>
        </div>

        <div
          ref={listRef}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
          className="relative mt-14"
        >
        <ul>
          {units.map((unit, index) => (
            <li key={unit.title}>
              <div className="furrow" />
              <div
                onPointerEnter={() => setHovered(index)}
                data-cursor="view"
                data-cursor-label="Look"
                className="group grid grid-cols-[88px_1fr] items-center gap-x-5 gap-y-1 py-5 md:grid-cols-[1.3fr_1fr_120px] md:py-7"
              >
                <img
                  src={`/agriculture/${index + 1}.webp`}
                  alt=""
                  loading="lazy"
                  className="row-span-2 aspect-square w-[88px] rounded-2xl object-cover md:hidden"
                />
                <h3 className="display text-[clamp(1.8rem,3.6vw,3.2rem)] text-ink transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-[#2f6b47]">
                  {unit.title}
                </h3>
                <p className="text-ink/70 md:text-lg">{unit.text}</p>
                <p className="hidden text-right text-sm font-medium text-silt md:block">{unit.kind}</p>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="furrow" />
        </ul>

          <div
            ref={floatRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
          >
            {units.map((unit, index) => (
              <img
                key={unit.title}
                src={`/agriculture/${index + 1}.webp`}
                alt=""
                loading="lazy"
                className={`absolute left-0 top-0 h-[220px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-2xl object-cover shadow-2xl transition-[opacity,scale] duration-300 ${
                  hovered === index ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
