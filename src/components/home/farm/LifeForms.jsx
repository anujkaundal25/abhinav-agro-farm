import { TbMushroom, TbFish } from "react-icons/tb";
import { LuMilk, LuSprout, LuFlower2, LuLeaf } from "react-icons/lu";
import { GiBee, GiChicken, GiGoat } from "react-icons/gi";

// Real farm photos where we have them; fisheries, mustard and beekeeping still use stock images.
const units = [
  { title: "Mushroom Farming", image: "/gallery/23.jpeg", text: "Growing rooms, cultivation conditions, and harvesting.", Icon: TbMushroom, tint: "#fbe9de", color: "#e0956b" },
  { title: "Dairy Farming", image: "/gallery/17.jpeg", href: "/dairy", text: "Cattle care, feeding, milking, and dairy management.", Icon: LuMilk, tint: "#e4edf7", color: "#5b8fc9" },
  { title: "Fisheries", image: "/agriculture/3.webp", text: "Pond management and fish-rearing methods.", Icon: TbFish, tint: "#dcf1f5", color: "#3aa6c0" },
  { title: "Vegetable Farming", image: "/gallery/15.jpeg", text: "Seasonal beds and natural growing practices.", Icon: LuSprout, tint: "#e3f1df", color: "#3f8a3a" },
  { title: "Mustard Farming", image: "/agriculture/5.webp", text: "The crop cycle from sowing to oil production.", Icon: LuFlower2, tint: "#fbf3cf", color: "#d4ac12" },
  { title: "Beekeeping", image: "/agriculture/6.webp", text: "Beekeeping, pollination, and honey production.", Icon: GiBee, tint: "#fcecd2", color: "#d9951c" },
  { title: "Poultry Farming", image: "/gallery/4.jpeg", text: "Bird care, daily farm routines, and egg production.", Icon: GiChicken, tint: "#fbe3e1", color: "#d0473f" },
  { title: "Goat Farming", image: "/gallery/19.jpeg", text: "Breeds, feeding, and everyday animal husbandry.", Icon: GiGoat, tint: "#f0e6f7", color: "#9a5cc6" },
];

export default function LifeForms() {
  return (
    <section id="life-forms" className="relative isolate scroll-mt-24 overflow-hidden bg-[#f6f2e4]">
      {/* Shared clip shape for the row photos: rounded on the left, a soft swoosh on the right. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="lf-swoosh" clipPathUnits="objectBoundingBox">
          <path d="M0.2,0 H1 C0.9,0.25 0.87,0.68 0.8,1 H0.2 C0.08,1 0,0.78 0,0.5 C0,0.22 0.08,0 0.2,0 Z" />
        </clipPath>
      </svg>

      {/* Landscape background with a cream fade so the text stays readable */}
      <img
        src="/image/agriculture-9.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        data-no-reveal
        className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 45% 35% at 14% 58%, rgba(255,220,130,0.55), transparent 70%), linear-gradient(180deg, #f6f2e4 0%, rgba(246,242,228,0.95) 45%, rgba(246,242,228,0.78) 75%, rgba(246,242,228,0.45) 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 pb-40 pt-20 sm:px-6 md:pt-28 lg:grid-cols-[0.85fr_1.4fr] lg:gap-10 lg:px-8">
        {/* Left: heading, copy, wooden sign */}
        <div className="relative lg:pt-6">
          <h2 className="heading-sans text-[clamp(2.4rem,4vw,3.7rem)] font-extrabold whitespace-nowrap leading-[1.05] tracking-tight text-[#173c25]">
            Agriculture in
            <span className="relative mt-2 block w-fit">
              <svg
                viewBox="0 0 420 110"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -inset-x-6 -inset-y-2 -z-10 h-[calc(100%+1rem)] w-[calc(100%+3rem)] text-[#2f7a2c]"
              >
                <path
                  fill="currentColor"
                  d="M16 26 C50 12 130 9 215 8 C300 7 368 10 402 20 C396 30 412 38 404 48 C414 58 400 66 408 80 C358 96 258 100 182 101 C112 102 52 99 20 90 C28 80 10 72 20 62 C8 52 22 44 12 34 Z"
                />
                <path fill="#ffffff" opacity="0.12" d="M40 24 C140 18 260 17 380 24 L380 28 C260 22 140 23 40 30 Z" />
                <path fill="#000000" opacity="0.1" d="M30 84 C130 92 260 92 390 80 L390 86 C260 98 130 98 30 90 Z" />
              </svg>
              <span className="block px-2 pb-2 pt-1 italic text-white">Many Forms</span>
              <LuLeaf
                aria-hidden="true"
                className="absolute -right-12 -top-5 h-10 w-10 rotate-12 text-[#4f9a3a]"
              />
            </span>
          </h2>
          <span aria-hidden="true" className="mt-8 block h-1 w-24 rounded-full bg-[#2f7a2c]" />
          <p className="mt-7 max-w-[44ch] text-lg leading-relaxed text-[#173c25]/85">
            Plants, animals, water, and soil work together here. Each unit is
            open to visitors, with demonstrations for school and college groups.
          </p>

          {/* Wooden sign */}
          <div aria-hidden="true" className="relative mt-16 hidden w-[260px] lg:block">
            <div className="absolute left-8 top-4 h-44 w-4 rounded-sm bg-gradient-to-r from-[#5a3a22] to-[#7a5233]" />
            <div className="absolute right-8 top-4 h-44 w-4 rounded-sm bg-gradient-to-r from-[#5a3a22] to-[#7a5233]" />
            <div className="relative -rotate-3 rounded-xl border-2 border-[#4a2f1a] bg-[repeating-linear-gradient(0deg,#7b5434_0px,#7b5434_10px,#6e4a2d_11px,#835a38_22px)] px-5 py-5 text-center shadow-[0_14px_24px_-10px_rgba(60,35,15,0.7)]">
              <LuLeaf className="mx-auto h-5 w-5 text-[#8bc34a]" />
              <span className="heading-sans mt-1 block text-[1.35rem] font-bold leading-tight text-[#fbeed2] [text-shadow:0_1px_0_rgba(0,0,0,0.35)]">
                Abhinav
                <br />Agro Farm
              </span>
            </div>
          </div>
        </div>

        {/* Right: the units */}
        <ul className="space-y-3">
          {units.map(({ title, image, text, Icon, tint, color, href = "/farm-tour#farm-stops" }) => (
            <li key={title}>
              <a
                href={href}
                aria-label={`${title}: ${text}`}
                className="group grid grid-cols-[110px_1fr] items-center overflow-hidden rounded-[999px] bg-white/85 p-1.5 pr-4 shadow-[0_10px_30px_-14px_rgba(23,60,37,0.45)] ring-1 ring-white backdrop-blur-sm transition-[translate,box-shadow] duration-300 hover:-translate-x-1.5 hover:shadow-[0_18px_40px_-14px_rgba(23,60,37,0.55)] sm:grid-cols-[150px_1fr_64px] md:grid-cols-[170px_minmax(0,1fr)_minmax(0,1.15fr)_64px] md:pr-3">
                <div className="h-[74px] overflow-hidden sm:h-[78px]" style={{ clipPath: "url(#lf-swoosh)" }}>
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="min-w-0 pl-3 md:pl-4">
                  <h3 className="display whitespace-nowrap text-[clamp(1.3rem,1.9vw,1.65rem)] leading-none text-[#173c25]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-snug text-[#173c25]/75 md:hidden">{text}</p>
                </div>

                <p className="hidden border-l border-[#173c25]/20 pl-5 text-sm leading-snug text-[#173c25]/80 md:block">
                  {text}
                </p>

                <span
                  className="hidden h-14 w-14 place-items-center justify-self-end rounded-full sm:grid"
                  style={{ backgroundColor: tint, color }}
                >
                  <Icon aria-hidden="true" className="h-8 w-8" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Rolling green hills into the next section */}
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full sm:h-[140px]"
      >
        <path fill="#7cb342" opacity="0.55" d="M0 70 C240 10 480 10 720 55 C960 100 1200 30 1440 40 L1440 140 L0 140 Z" />
        <path fill="#3f8a3a" d="M0 95 C260 45 520 60 760 90 C1000 120 1220 70 1440 80 L1440 140 L0 140 Z" />
        <path fill="#eff1e8" d="M0 122 C300 100 600 110 900 124 C1150 134 1300 118 1440 116 L1440 140 L0 140 Z" />
      </svg>
    </section>
  );
}
