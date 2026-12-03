import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 px-3 py-4 sm:px-5 sm:py-6 lg:px-8"
    >
      <div className="relative isolate mx-auto flex min-h-[620px] max-w-[1680px] items-center overflow-hidden rounded-[2rem] bg-[#f6f4e9] sm:min-h-[680px]">
        <img
          src="/home/hero-banner.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f6f4e9]/95 via-[#f6f4e9]/90 to-[#f6f4e9]/10"
        />

        <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#1c6937]/20 bg-white/80 px-4 py-2 text-sm font-bold text-[#1c6937] shadow-sm backdrop-blur">
              <FiMapPin aria-hidden="true" className="h-4 w-4" />
              Sahaspur, Dehradun, Uttarakhand
            </p>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#173c25] sm:text-6xl lg:text-7xl">
              Reconnect with Nature.
              <span className="mt-2 block text-[#1c6937]">
                Rediscover Village Life.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              Discover agriculture, experience traditional village hospitality,
              enjoy wellness retreats, and celebrate life&apos;s special moments
              at Abhinav Agro Farm.
            </p>

            <p className="mt-5 text-base font-bold text-[#1c6937] sm:text-lg">
              Learn Farming. Experience Nature. Grow the Future.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#agriculture"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1c6937] px-7 py-3.5 font-bold text-white shadow-lg transition-colors hover:bg-[#15522b]"
              >
                Explore the Farm
                <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1c6937]/25 bg-white/85 px-7 py-3.5 font-bold text-[#174f2d] transition-colors hover:bg-white"
              >
                Plan Your Visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
