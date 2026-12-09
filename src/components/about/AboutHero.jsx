import { FaLocationDot } from "react-icons/fa6";
import { LuArrowRight, LuCalendarDays, LuHeadset } from "react-icons/lu";
import { PiLeafFill } from "react-icons/pi";

/* Soft watercolor foliage blob, used behind the photo and in the corners. */
function Foliage({ className, id, tones = ["#7fb34a", "#4f8a2b", "#a9cf6f"] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" className={className}>
      <defs>
        <filter id={`${id}-f`} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="46" />
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
      </defs>
      <g filter={`url(#${id}-f)`}>
        <circle cx="200" cy="210" r="150" fill={tones[0]} opacity="0.55" />
        <circle cx="140" cy="150" r="95" fill={tones[1]} opacity="0.45" />
        <circle cx="270" cy="140" r="90" fill={tones[2]} opacity="0.55" />
        <circle cx="250" cy="280" r="85" fill={tones[1]} opacity="0.4" />
        <circle cx="130" cy="280" r="70" fill={tones[2]} opacity="0.5" />
      </g>
    </svg>
  );
}

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#faf6e8] px-5 pb-16 pt-12 sm:px-6 md:pb-20 md:pt-16 lg:px-8">
      {/* corner foliage */}
      <Foliage id="fl-a" className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 opacity-70" />
      <Foliage id="fl-b" className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 opacity-50" />

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Text */}
        <div>
          <div className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#efe6c8] px-4 py-2 text-sm font-medium text-[#1c3a1a]">
              <FaLocationDot aria-hidden="true" className="h-4 w-4 text-[#e0a526]" />
              Abhinav Agro Farm · Sahaspur, Dehradun
            </span>
            <PiLeafFill aria-hidden="true" className="h-7 w-7 -rotate-12 text-[#5f9a2e]" />
          </div>

          <h1 className="heading-serif mt-6 text-[clamp(2.4rem,4.6vw,4.1rem)] !leading-[1.08] text-[#173c25]">
            More Than a Farm:
            <span className="block italic !font-bold text-[#3f7a26]">
              A World of Nature,
              <br />
              Learning &amp; Experiences
            </span>
          </h1>
          <svg aria-hidden="true" viewBox="0 0 360 14" preserveAspectRatio="none" className="mt-2 h-3 w-72 text-[#e6b422] sm:w-96">
            <path fill="currentColor" d="M2 9 C90 3 230 1 358 6 C240 6 110 9 6 13 Z" />
          </svg>

          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-[#1c3a1a]/85">
            Welcome to Abhinav Agro Farm in Sahaspur, Dehradun, a unique
            destination where agriculture, nature, adventure, traditional food,
            and village hospitality come together.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/contact#enquiry"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1f4a1c] to-[#2f6b1f] px-7 py-4 font-semibold text-white shadow-[0_12px_24px_-12px_rgba(31,74,28,0.7)] transition-[filter] hover:brightness-110"
            >
              <LuCalendarDays aria-hidden="true" className="h-5 w-5" />
              Plan Your Visit
              <LuArrowRight aria-hidden="true" className="h-5 w-5" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border-2 border-[#2f6b1f]/70 bg-white/60 px-7 py-[14px] font-semibold text-[#1c3a1a] transition hover:bg-white"
            >
              <LuHeadset aria-hidden="true" className="h-5 w-5" />
              Contact Us
            </a>
          </div>
        </div>

        {/* Photo card */}
        <div className="relative mx-auto w-full max-w-[600px] px-2 py-6 sm:px-6">
          <Foliage id="fl-c" className="pointer-events-none absolute -left-10 -top-14 h-72 w-72" />
          <Foliage id="fl-d" className="pointer-events-none absolute -bottom-12 -right-12 h-80 w-80" tones={["#6aa23c", "#3f7a26", "#9cc85e"]} />

          <div className="relative rotate-[5deg] rounded-[26px] bg-white p-2.5 shadow-[0_30px_60px_-28px_rgba(30,40,10,0.55)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
              <img
                src="/image/home-home-page.webp"
                alt="Aerial view of Abhinav Agro Farm in Sahaspur, Dehradun"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1c3a1a] shadow-sm sm:text-sm">
                <FaLocationDot aria-hidden="true" className="h-3.5 w-3.5 text-[#1f4a1c]" />
                Sahaspur · Dehradun
              </span>
            </div>
          </div>

          {/* yellow ribbon tag */}
          <div className="absolute right-0 top-3 rotate-[5deg] sm:right-2">
            <span className="relative inline-flex items-center gap-2 bg-[#f2c230] py-2 pl-5 pr-4 text-sm font-bold text-[#1c3a1a] shadow-md [clip-path:polygon(4%_0,100%_0,97%_50%,100%_100%,4%_100%,0_50%)] sm:text-base">
              Agro &amp; Village Life
            </span>
            <PiLeafFill aria-hidden="true" className="absolute -right-4 -top-3 h-7 w-7 rotate-12 text-[#5f9a2e]" />
          </div>

          {/* paper note */}
          <div className="relative -mt-14 ml-auto mr-0 w-[88%] max-w-[330px] rotate-[5deg] rounded-md bg-[#fbf4df] p-4 shadow-[0_18px_34px_-18px_rgba(40,30,10,0.55)] ring-1 ring-[#e8dcb8] sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0 sm:w-[300px]">
            <div className="flex items-start gap-3">
              <PiLeafFill aria-hidden="true" className="mt-0.5 h-7 w-7 shrink-0 text-[#4f8a2b]" />
              <div>
                <span className="heading-serif block text-lg !font-bold !leading-snug text-[#173c25]">
                  Hands-on Countryside Living
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#1c3a1a]/80">
                  Organic fields, dairy &amp; farm produce, traditional meals,
                  and outdoor recreation under one green canopy.
                </p>
              </div>
            </div>
            <PiLeafFill aria-hidden="true" className="absolute -bottom-2 right-3 h-5 w-5 rotate-45 text-[#5f9a2e]" />
          </div>
        </div>
      </div>
    </section>
  );
}
