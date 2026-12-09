"use client";

import { useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDroplet,
  FiSun,
} from "react-icons/fi";
import { GiCow, GiClayBrick, GiButter } from "react-icons/gi";
import { LuLeaf, LuFlaskConicalOff } from "react-icons/lu";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Contours from "@/components/ui/Contours";

const trustHighlights = [
  {
    icon: GiCow,
    label: "100% Indigenous Sahiwal Cows",
  },
  {
    icon: GiClayBrick,
    label: "Traditional Clay-Pot Curd",
  },
  {
    icon: GiButter,
    label: "Churned with a Wooden Bilona",
  },
  {
    icon: LuLeaf,
    label: "Small-Batch Farm Craft",
  },
  {
    icon: LuFlaskConicalOff,
    label: "Zero Additives",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Meet the herd",
    subtitle: "Indigenous Sahiwal Care",
    text: "Our indigenous Sahiwal cows are raised with attentive feeding, clean surroundings, and everyday care.",
    icon: GiCow,
    highlight: "100% Purebred Indigenous Herd",
    image: "/image/ghee-journey-1.webp",
  },
  {
    number: "02",
    title: "Fresh milk",
    subtitle: "Hygienic Morning Harvest",
    text: "Milk is collected hygienically, filtered, and quality-checked before it enters our milk unit.",
    icon: FiDroplet,
    highlight: "Zero Preservatives or Additives",
    image: "/image/ghee-journey-2.webp",
  },
  {
    number: "03",
    title: "Set the curd",
    subtitle: "Earthenware Fermentation",
    text: "Fresh milk is traditionally set into curd in clay pots, preserving its naturally rich taste.",
    icon: GiClayBrick,
    highlight: "Curd Cultured in Traditional Clay Pots",
    image: "/image/ghee-journey-3.webp",
  },
  {
    number: "04",
    title: "Churn the butter",
    subtitle: "Slow Wooden Bilona",
    text: "The curd is churned slowly to separate fresh butter, just as it is done in traditional homes.",
    icon: GiButter,
    highlight: "Traditional Two-Way Bilona Churning",
    image: "/image/ghee-journey-4.webp",
  },
  {
    number: "05",
    title: "Slow-cook the ghee",
    subtitle: "Gentle Clarification",
    text: "Butter is gently clarified and filtered, then packed as aromatic A2 cow ghee under the Sahiwals Pride brand.",
    icon: FiSun,
    highlight: "Rich, Golden, Grainy Texture",
    image: "/image/ghee-journey-5.webp",
  },
];

const products = [
  {
    src: "/image/products-1.webp",
    name: "A2 cow ghee",
    detail: "Slowly clarified",
    tag: "Flagship Craft",
  },
  {
    src: "/image/products-2.webp",
    name: "A2 Sahiwal milk",
    detail: "Fresh from the farm",
    tag: "Daily Harvest",
  },
  {
    src: "/image/products-3.webp",
    name: "Curd, paneer & butter",
    detail: "Traditional dairy",
    tag: "Artisanal",
  },
  {
    src: "/image/products-4.webp",
    name: "Natural honey",
    detail: "Raw and pure",
    tag: "Farm Pantry",
  },
  {
    src: "/image/products-5.webp",
    name: "Mustard oil",
    detail: "Wood-pressed",
    tag: "Cold-Pressed",
  },
  {
    src: "/image/products-6.webp",
    name: "Jaggery",
    detail: "Naturally made",
    tag: "Chemical-Free",
  },
];

export function DairyHero() {
  return (
    <section
      id="dairy"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#f7f4e9] lg:h-screen"
    >
      {/* Full-bleed Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-right bg-no-repeat lg:bg-[position:right_center]"
        style={{ backgroundImage: "url('/image/dairy.webp')" }}
        aria-hidden="true"
      />

      {/* Left-to-Right Soft Warm Fade Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f7f4e9] via-[#f7f4e9]/95 to-transparent lg:w-[68%] lg:via-[#f7f4e9]/85 lg:to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[#f7f4e9]/55 lg:hidden"
        aria-hidden="true"
      />

      {/* Hero Content Container */}
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 items-center px-5 py-8 sm:px-6 lg:px-8 lg:py-4">
        <div className="max-w-[530px]">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f4dc96] px-3.5 py-1 text-xs font-semibold text-[#15361d] shadow-xs sm:text-sm">
            <GiCow className="h-4 w-4 text-[#15361d]" />
            <span>Sahiwals Pride &ndash; Abhinav Agro Farm</span>
          </div>

          {/* Two-Tone Display Headline */}
          <h1 className="hero-display mt-3.5 text-[#11331a] xl:mt-4">
            <span className="display block text-[clamp(2.6rem,4.4vw,4.35rem)] font-bold leading-[0.96] tracking-[-0.02em]">
              From the cow,
            </span>
            <span className="relative mt-0.5 inline-flex items-center font-serif italic text-[clamp(2.8rem,4.6vw,4.55rem)] font-semibold leading-[0.96] text-[#9b6b19]">
              by hand.
              <svg
                viewBox="0 0 220 24"
                fill="none"
                className="absolute -bottom-2 left-0 h-3.5 w-[82%] text-[#b27d1e]"
                aria-hidden="true"
              >
                <path
                  d="M3 16C58 6 146 5 217 14"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                viewBox="0 0 36 44"
                fill="none"
                className="ml-2 h-7 w-6 text-[#b27d1e]"
                aria-hidden="true"
              >
                <path
                  d="M4 13L18 4M6 22L28 20M4 31L18 39"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Lead Copy */}
          <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#243829] sm:text-base xl:mt-5 border-l-3 border-[#1c6937] pl-4">
            Meet our indigenous Sahiwal herd and follow an unhurried, five-step
            craft &mdash; transforming nourishing milk into golden, aromatic A2
            ghee.
          </p>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3 xl:mt-6">
            <a
              href="#milk-process"
              className="group inline-flex items-center gap-2 rounded-full bg-[#13421e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1c6937]"
            >
              <span>Explore the 5-Step Craft</span>
              <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-full border border-[#13421e]/40 bg-white/95 px-6 py-3 text-sm font-semibold text-[#13421e] backdrop-blur-xs transition-colors duration-300 hover:border-[#13421e] hover:bg-[#f4dc96]/40"
            >
              <FiCalendar className="h-4 w-4 text-[#13421e]" />
              <span>Plan a Dairy Visit</span>
            </a>
          </div>

          {/* Circular Icon Metrics */}
          <div className="mt-6 grid max-w-[410px] grid-cols-3 gap-3 sm:gap-5 xl:mt-7">
            <div className="flex flex-col items-center text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-[#c9b37c] bg-[#f7eed3] text-[#1c6937] shadow-2xs">
                <GiCow className="h-6 w-6" />
              </div>
              <p className="mt-2 text-lg font-bold leading-none text-[#11331a] sm:text-xl">
                A2
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#3b4f40] sm:text-xs">
                Sahiwal Genetics
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-[#c9b37c] bg-[#f7eed3] text-[#1c6937] shadow-2xs">
                <FiDroplet className="h-5 w-5" />
              </div>
              <p className="mt-2 text-lg font-bold leading-none text-[#11331a] sm:text-xl">
                30 L
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#3b4f40] sm:text-xs">
                Milk Used to Make Ghee
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full border border-[#c9b37c] bg-[#f7eed3] text-[#1c6937] shadow-2xs">
                <LuLeaf className="h-5 w-5" />
              </div>
              <p className="mt-2 text-lg font-bold leading-none text-[#11331a] sm:text-xl">
                100%
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#3b4f40] sm:text-xs">
                Made Using the Bilona Method
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Organic Curved Wave Feature Bar */}
      <div className="relative z-10 shrink-0">
        <svg
          viewBox="0 0 1440 36"
          fill="none"
          preserveAspectRatio="none"
          className="block h-5 w-full sm:h-7"
          aria-hidden="true"
        >
          <path
            d="M0 18C240 2 480 34 720 18C960 2 1200 34 1440 18V36H0V18Z"
            fill="#13421e"
          />
          <path
            d="M0 18C240 2 480 34 720 18C960 2 1200 34 1440 18"
            stroke="#d4af37"
            strokeWidth="2.5"
          />
        </svg>

        <div className="bg-[#13421e] py-3.5 text-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-between">
              {trustHighlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center gap-2.5 text-xs font-medium text-[#f5f2e6] sm:text-sm"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-[#f0cf75]" />
                    <span>{item.label}</span>
                    {idx !== trustHighlights.length - 1 && (
                      <span
                        className="ml-2.5 hidden h-4 w-px bg-white/20 xl:inline-block"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DairyPhilosophy() {
  return (
    <section className="relative overflow-hidden bg-[#fcfaf2] py-20 md:py-28">
  {/* Subtle Bottom Rolling Hills SVG */}
  <svg
    aria-hidden="true"
    viewBox="0 0 1440 160"
    fill="none"
    preserveAspectRatio="none"
    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full md:h-36"
  >
    <path
      d="M0 95C240 45 480 130 760 80C1040 30 1260 65 1440 40V160H0V95Z"
      fill="#e8eed9"
      fillOpacity="0.65"
    />
    <path
      d="M0 125C320 90 580 145 920 110C1180 85 1340 100 1440 90V160H0V125Z"
      fill="#c8dba0"
      fillOpacity="0.55"
    />
  </svg>

  {/* Optional Decorative Corner Leaves (replace with your own leaf PNGs if desired) */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#7aa93c]/20 blur-md"
  />
  <div
    aria-hidden="true"
    className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#6d9e32]/20 blur-md"
  />

  <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
    <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
      {/* LEFT: Dairy Photo */}
      <div className="relative mx-auto w-full max-w-[480px]">
        <img
          src="/image/dairy-image.webp"
          alt="Fresh milk, butter, curd, and dairy products on a farm"
          className="h-auto w-full object-contain drop-shadow-sm"
        />
      </div>

      {/* RIGHT: Badge, Heading & 2 Feature Columns */}
      <div className="relative">
        {/* Pill Badge ("AT THE DAIRY") */}
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#f9e7a1] px-4 py-1.5">
          {/* Cow Icon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 text-[#11331a]"
          >
            <path d="M4 11V8l-2-1m2 1h3l2 2h7l3-2v6l-1 5h-2v-4H9v4H7l-1-5H4v-3Z" />
            <path d="M16 14v2" />
          </svg>
          <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#11331a]">
            At the dairy
          </span>
        </div>

        {/* Serif Headline with Curved Yellow Swoosh */}
        <h2 className="mt-5 font-serif text-[clamp(2.1rem,4.1vw,3.45rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0f2916]">
          We turn farm-fresh milk into real dairy products with careful hands and
          an{" "}
          <span className="relative inline-block">
            unhurried
            <svg
              aria-hidden="true"
              viewBox="0 0 260 18"
              fill="none"
              className="absolute -bottom-2.5 left-0 w-full"
            >
              <path
                d="M3 13C78 3 175 2 257 11"
                stroke="#f4be1a"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          approach.
        </h2>

        {/* Feature Columns */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10">
          {/* Column 1: Ethical Herd Care */}
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d8e8bd] text-[#356324]">
              {/* Leaf Icon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0f2916]">
                Ethical Herd Care
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3b4f40]">
                Our indigenous Sahiwal cows graze freely on farm-grown fodder,
                and calves are always nourished first.
              </p>
            </div>
          </div>

          {/* Column 2: Traditional Bilona Method */}
          <div className="flex items-start gap-4 sm:border-l sm:border-[#13421e]/15 sm:pl-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fae8a4] text-[#2c2511]">
              {/* Clay Pot (Matka) Icon */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="M8 5h8" />
                <path d="M9 5c0 1.5-1 2.2-2.2 3.3A6.5 6.5 0 0 0 12 19a6.5 6.5 0 0 0 5.2-10.7C16 7.2 15 6.5 15 5" />
                <path d="M6.2 11.5c3.8 1.3 7.8 1.3 11.6 0" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0f2916]">
                Traditional Bilona Method
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3b4f40]">
                We never separate the raw cream; instead, we churn the whole curd,
                set in clay pots, to make each batch of ghee.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}

export function MilkProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="milk-process"
      className="scroll-mt-20 bg-[#13421e] py-20 text-[#f7f4e9] md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          {/* Sticky Left Overview */}
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f0cf75]">
              The milk journey
            </p>
            <h2 className="display mt-4 text-[clamp(2.8rem,5.2vw,4.75rem)] leading-[0.98] text-white">
              Five steps to{" "}
              <span className="font-serif italic font-normal text-[#f0cf75]">
                golden ghee.
              </span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-base leading-relaxed text-[#f7f4e9]/75">
              Real A2 Bilona ghee cannot be rushed. Follow each stage from our
              morning herd to the final aromatic glass jar.
            </p>

            {/* Step Selector Pills */}
            <div className="mt-8 flex flex-wrap gap-2">
              {processSteps.map((step, index) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`rounded-full px-4 py-2 text-xs font-bold tracking-wider transition-all ${
                    activeStep === index
                      ? "bg-[#f4dc96] text-[#13421e]"
                      : "bg-white/10 text-[#f7f4e9]/80 hover:bg-white/20"
                  }`}
                >
                  STEP {step.number}
                </button>
              ))}
            </div>
          </div>

          {/* Right Vertical Craft Cards */}
          <ol className="space-y-4 lg:space-y-6">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;

              return (
                <li
                  key={step.number}
                  onMouseEnter={() => setActiveStep(index)}
                  className={`group relative overflow-hidden rounded-[24px] border p-6 transition-all duration-300 md:p-8 ${
                    isActive
                      ? "border-[#f0cf75] bg-white/[0.09]"
                      : "border-white/15 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  {/* Right-Middle / Right-Corner Step Image */}
                  <div className="pointer-events-none absolute right-4 top-1/2 hidden h-32 w-32 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#0e3216] shadow-lg sm:block md:right-6 md:h-36 md:w-36">
                    <img
                      src={step.image}
                      alt={step.title}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        isActive
                          ? "scale-105"
                          : "opacity-85 group-hover:scale-105 group-hover:opacity-100"
                      }`}
                    />
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10 sm:pr-40 md:pr-44">
                    <div className="flex items-center gap-4">
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${
                          isActive
                            ? "bg-[#f4dc96] text-[#13421e]"
                            : "bg-white/10 text-[#f0cf75]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f0cf75]">
                          {step.subtitle}
                        </p>
                        <h3 className="mt-1 flex items-center gap-2.5 text-2xl font-semibold text-white">
                          <span>{step.title}</span>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-[#f0cf75]">
                            <Icon className="h-4 w-4" />
                          </span>
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 leading-relaxed text-[#f7f4e9]/80">
                      {step.text}
                    </p>

                    {/* Mobile Inline Image */}
                    <div className="absolute bottom-0 right-0 mt-4 overflow-hidden rounded-2xl border border-white/15 sm:hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#f5f2e6]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f0cf75]" />
                      <span>{step.highlight}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function FarmProductsSection() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const activeProduct = products[activeProductIndex];
  const otherProducts = products.filter((_, index) => index !== activeProductIndex);
  const previewProducts = otherProducts.slice(0, 4);
  const overlayProduct = otherProducts[4];

  return (
    <section className="bg-[#f7f4e9] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#13421e]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b6b19]">
              Sahiwal’s Pride
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.98] tracking-tight text-[#11331a]">
              Made on the farm.
            </h2>
          </div>
          <p className="max-w-[42ch] text-base leading-relaxed text-[#243829]/85 md:text-lg">
            Small-batch dairy and pantry staples crafted with care at Abhinav
            Agro Farm.
          </p>
        </div>

        {/* Select a product to feature it in the large card. */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#13421e] bg-[#13421e] p-5 text-[#fcfaf2] shadow-[0_24px_48px_-24px_rgba(17,51,26,0.45)] sm:col-span-2 lg:col-span-6 lg:row-span-2">
            <div className="relative">
              <div className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_45%,rgba(244,220,150,0.18),rgba(13,43,20,0.6))]">
                <img
                  src={activeProduct.src}
                  alt={activeProduct.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] sm:p-8"
                />
              </div>

              <span className="absolute left-3.5 top-3.5 rounded-full border border-[#f4dc96]/25 bg-[#11331a]/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#f4dc96] backdrop-blur-md">
                {activeProduct.tag}
              </span>
            </div>

            <div className="relative mt-5 flex items-end justify-between gap-4 pt-1 pr-36 sm:pr-44">
              <div className="min-w-0">
                <h3 className="text-2xl font-semibold leading-snug tracking-tight text-[#fcfaf2] sm:text-[1.75rem]">
                  {activeProduct.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#fcfaf2]/75">
                  {activeProduct.detail}
                </p>
              </div>
            </div>

            {overlayProduct && (
              <button
                type="button"
                onClick={() => setActiveProductIndex(products.indexOf(overlayProduct))}
                aria-label={`Feature ${overlayProduct.name}`}
                className="absolute bottom-4 right-4 z-10 w-32 rounded-[18px] border border-[#13421e]/10 bg-[#fcfaf2] p-2.5 text-left text-[#11331a] shadow-[0_16px_36px_-18px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4dc96] sm:w-40"
              >
                <div className="overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_40%,#f8f4e6,#ebe3cc)]">
                  <img
                    src={overlayProduct.src}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-contain p-2"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-1">
                  <div className="min-w-0">
                    <p className="truncate text-[9px] font-semibold uppercase tracking-wide text-[#9b6b19]">
                      {overlayProduct.tag}
                    </p>
                    <span className="block truncate text-xs font-bold leading-tight">
                      {overlayProduct.name}
                    </span>
                    <span className="block truncate text-[10px] text-[#3b4f40]">
                      {overlayProduct.detail}
                    </span>
                  </div>
                  <FiArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </div>
              </button>
            )}
          </article>

          <div className="grid gap-6 sm:col-span-2 sm:grid-cols-2 lg:col-span-6 lg:row-span-2">
            {previewProducts.map((product) => (
              <button
                key={product.src}
                type="button"
                onClick={() => setActiveProductIndex(products.indexOf(product))}
                aria-label={`Feature ${product.name}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#13421e]/12 bg-[#fcfaf2] p-5 text-left text-[#11331a] transition-all duration-500 hover:-translate-y-1 hover:border-[#13421e]/30 hover:shadow-[0_20px_40px_-20px_rgba(19,66,30,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13421e]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-[#f4dc96]/45 via-[#f4dc96]/20 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                />

                <div className="relative">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_40%,#f8f4e6,#ebe3cc)]">
                    <img
                      src={product.src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-contain p-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#13421e]/10 bg-[#fcfaf2]/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#13421e] backdrop-blur-md">
                    {product.tag}
                  </span>
                </div>

                <span className="relative mt-5 flex items-end justify-between gap-4 pt-1">
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold leading-snug tracking-tight text-[#11331a]">
                      {product.name}
                    </span>
                    <span className="mt-1 block line-clamp-2 text-sm leading-relaxed text-[#3b4f40]">
                      {product.detail}
                    </span>
                  </span>
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#13421e]/15 bg-white text-[#13421e] transition-all duration-300 group-hover:border-[#13421e] group-hover:bg-[#13421e] group-hover:text-white">
                    <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DairyVisitCta() {
  return (
    <section className="bg-[#fcfaf2] py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[#13421e] px-7 py-12 text-[#f7f4e9] sm:px-12 md:py-16">
          <Contours className="pointer-events-none absolute right-0 top-0 h-full w-1/2 text-white/[0.06]" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f0cf75]">
                Taste the farm
              </p>
              <h2 className="display mt-3 text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.02] text-white">
                See how your dairy is made.
              </h2>
              <p className="mt-4 max-w-[48ch] text-base text-[#f7f4e9]/80 md:text-lg">
                Visit Abhinav Agro Farm to meet our Sahiwal herd, watch the
                morning Bilona churning, and taste fresh A2 ghee at the farm.
              </p>
            </div>

            <a
              href="/contact#enquiry"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#f4dc96] px-8 py-4 font-semibold text-[#13421e] transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Plan a farm visit</span>
              <FiArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DairyPage() {
  return (
    <>
      <Header />
      <main>
        <DairyHero />
        <DairyPhilosophy />
        <MilkProcessSection />
        <FarmProductsSection />
        <DairyVisitCta />
      </main>
      <Footer />
    </>
  );
}
