"use client";
import React, { useState } from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import {
  LuFlower2,
  LuPartyPopper,
  LuTrophy,
  LuWaves,
  LuSprout,
  LuTrees,
  LuBedDouble,
  LuCalendarHeart,
  LuLeaf,
  LuSparkles,
} from "react-icons/lu";

const experiences = [
  {
    id: "organic-farm",
    eyebrow: "Rooted in nature",
    title: "Organic Farm",
    shortTitle: "Organic Farm",
    emoji: "🌱",
    description:
      "Walk through chemical-free fields, seasonal orchards, and fertile Sahaspur soil practicing sustainable, earth-friendly farming.",
    highlights: ["Chemical-Free Crops", "Seasonal Produce", "Eco-Friendly Grounds"],
    icon: LuTrees,
    number: "01",
    mainImage:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80",
    badgeText: "Sustainable Agro Roots",
  },
  {
    id: "resort",
    eyebrow: "Stay & unwind",
    title: "Resort",
    shortTitle: "Resort",
    emoji: "🏡",
    description:
      "Relax in peaceful countryside accommodations surrounded by greenery, fresh air, and unhurried farm hospitality.",
    highlights: ["Countryside Stays", "Calm Surroundings", "Weekend & Group Escapes"],
    icon: LuBedDouble,
    number: "02",
    mainImage:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    badgeText: "Farm Resort Stay",
  },
  {
    id: "event-venue",
    eyebrow: "Open-air spaces",
    title: "Event Venue",
    shortTitle: "Event Venue",
    emoji: "🌿",
    description:
      "Host gatherings in expansive open lawns and scenic outdoor settings adaptable for daytime functions, retreats, and evening events.",
    highlights: ["Spacious Lawns", "Flexible Setup", "Scenic Backdrop"],
    icon: LuCalendarHeart,
    number: "03",
    mainImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=600&q=80",
    badgeText: "Outdoor Venue Spaces",
  },
  {
    id: "water-fun",
    eyebrow: "Cool off & have fun",
    title: "Swimming & Rain Dance",
    shortTitle: "Pool & Rain",
    emoji: "🏊",
    description:
      "Make a splash in our crystal-clear outdoor pool, enjoy the upbeat rhythm of the rain dance, and add refreshing energy to your farm getaway.",
    highlights: ["Swimming Pool", "Rain Dance Arena", "Refreshing Farm Escape"],
    icon: LuWaves,
    number: "04",
    mainImage:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80",
    badgeText: "Pool & Rain Arena",
  },
  {
    id: "yoga-retreats",
    eyebrow: "Breathe & reset",
    title: "Yoga Retreats",
    shortTitle: "Yoga",
    emoji: "🧘",
    description:
      "Step away from the everyday rush and make room for mindful movement, morning pranayama, and a calmer connection with nature in Sahaspur.",
    highlights: ["Guided Yoga Retreats", "Mindful Movement", "Serene Nature Setting"],
    icon: LuFlower2,
    number: "05",
    mainImage:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
    badgeText: "Morning Wellness",
  },
  {
    id: "sports",
    eyebrow: "Get moving outdoors",
    title: "Sports",
    shortTitle: "Sports",
    emoji: "🏏",
    description:
      "Bring your energy outdoors with spacious green grounds built for friendly matches, team tournaments, and active recreation.",
    highlights: ["Outdoor Sports & Games", "Football & Cricket", "Team Recreation"],
    icon: LuTrophy,
    number: "06",
    mainImage:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80",
    badgeText: "Open Turf & Play",
  },
  {
    id: "parties-events",
    eyebrow: "Lively gatherings",
    title: "Parties • Events",
    shortTitle: "Parties",
    emoji: "🎉",
    description:
      "Celebrate birthdays, reunions, offsites, and special occasions with music, open space, and a relaxed farm atmosphere.",
    highlights: ["Private Parties", "Group & Corporate Events", "Custom Hosting"],
    icon: LuPartyPopper,
    number: "07",
    mainImage:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
    badgeText: "Parties & Gatherings",
  },
  {
    id: "dream-weddings",
    eyebrow: "Timeless countryside vows",
    title: "Dream Weddings Amidst Nature",
    shortTitle: "Weddings",
    emoji: "💍",
    description:
      "Celebrate life’s biggest milestones in an enchanting countryside setting with lush greenery, open skies, and unforgettable wedding moments.",
    highlights: ["Garden & Lawn Weddings", "Nature Backdrop", "Multi-Event Hosting"],
    icon: LuSparkles,
    number: "08",
    mainImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80",
    badgeText: "Destination Weddings",
  },
  {
    id: "celebrate",
    eyebrow: "Every milestone counts",
    title: "Celebrate",
    shortTitle: "Celebrate",
    emoji: "✨",
    description:
      "From intimate family dinners to festive milestones, bring your people together in a welcoming space designed for lasting memories.",
    highlights: ["Family Milestones", "Festive Gatherings", "Tailored Experiences"],
    icon: LuSprout,
    number: "09",
    mainImage:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    secondaryImage:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=600&q=80",
    badgeText: "Joyful Moments",
  },
];

function ExperienceSections() {
  const [activeTab, setActiveTab] = useState(0);
  const current = experiences[activeTab];
  const ActiveIcon = current.icon;

  return (
    <div className="bg-[#f8f7f2] text-stone-900">
      {/* MAIN SHOWCASE SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone-200/80 pb-10 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1c6937]">
              <LuLeaf aria-hidden="true" className="h-4 w-4" />
              Curated Farm Experiences
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl">
              Nine ways to unwind &amp; celebrate
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-stone-600">
            Select any experience below to explore our organic farm, resort stays, sports grounds, and celebration spaces in Sahaspur.
          </p>
        </div>

        {/* Single-Line Compact Tab Strip */}
        <div
          role="tablist"
          aria-label="Farm Experiences"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-9 lg:overflow-visible lg:pb-0"
        >
          {experiences.map((exp, idx) => {
            const isSelected = idx === activeTab;

            return (
              <button
                key={exp.id}
                id={exp.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(idx)}
                className={`group flex shrink-0 flex-col items-center justify-center rounded-xl border px-2.5 py-2.5 text-center transition-all duration-200 lg:shrink ${
                  isSelected
                    ? "border-[#1c6937] bg-[#1c6937] text-white shadow-md shadow-[#1c6937]/20"
                    : "border-stone-200 bg-white text-stone-700 hover:border-[#1c6937]/40 hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-base leading-none">{exp.emoji}</span>
                  <span
                    className={`text-[10px] font-bold tracking-wider ${
                      isSelected ? "text-emerald-200" : "text-stone-400"
                    }`}
                  >
                    {exp.number}
                  </span>
                </div>
                <span className="mt-1.5 w-full truncate text-xs font-bold">
                  {exp.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bento Display Panel */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Content Card (5 Cols) */}
          <div className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-8 shadow-sm sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#1c6937]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1c6937]">
                  <ActiveIcon className="h-3.5 w-3.5" />
                  <LuLeaf aria-hidden="true" className="h-3.5 w-3.5" />
                  {current.eyebrow}
                </span>
                <span className="font-mono text-sm font-bold text-stone-400">
                  {current.number} / 09
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
                {current.emoji} {current.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {current.description}
              </p>

              {/* Feature Checklist */}
              <div className="mt-8 space-y-3 border-t border-stone-100 pt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  What&apos;s Included
                </p>
                {current.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1c6937] text-white">
                      <FiCheck className="h-3 w-3 stroke-[3]" />
                    </span>
                    <span className="text-sm font-semibold text-stone-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-4">
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1c6937] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-[#15522b] sm:w-auto"
              >
                <span>Inquire about {current.title}</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Bento Image Grid (7 Cols) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 lg:col-span-7">
            {/* Primary Hero Image */}
            <div className="group relative min-h-[320px] overflow-hidden rounded-3xl bg-stone-200 sm:col-span-8 sm:min-h-[460px]">
              <img
                src={current.mainImage}
                alt={current.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold backdrop-blur-md">
                  <LuSprout className="h-3.5 w-3.5 text-emerald-300" />
                  {current.badgeText}
                </span>
              </div>
            </div>

            {/* Secondary Stacked Card */}
            <div className="flex flex-col gap-6 sm:col-span-4">
              <div className="group relative h-56 overflow-hidden rounded-3xl bg-stone-200 sm:h-3/5">
                <img
                  src={current.secondaryImage}
                  alt={`${current.title} detail`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Quick Info Tile */}
              <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#174f2d] p-6 text-white">
                <ActiveIcon className="h-7 w-7 text-emerald-300" />
                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-200/80">
                    Abhinav Agro Farm
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug">
                    Custom day packages &amp; group bookings available year-round.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default ExperienceSections;