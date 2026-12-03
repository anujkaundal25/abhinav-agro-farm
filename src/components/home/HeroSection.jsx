import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 px-3 py-2 sm:px-5 sm:py-3 lg:px-8"
    >
      <div className="relative isolate mx-auto grid min-h-[calc(100svh_-_8.5rem)] max-w-[1680px] grid-cols-1 items-center overflow-hidden rounded-[2rem] bg-[#f6f4e9] lg:h-[calc(100svh_-_8.5rem)] lg:min-h-[560px] lg:grid-cols-[1.2fr_0.8fr]">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-6 sm:px-10 sm:py-8 lg:px-12 lg:py-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#1c6937]/20 bg-white/80 px-4 py-2 text-sm font-bold text-[#1c6937] shadow-sm backdrop-blur">
              <FiMapPin aria-hidden="true" className="h-4 w-4" />
              Sahaspur, Dehradun, Uttarakhand
            </p>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#173c25] sm:mt-7 sm:text-5xl md:text-6xl lg:text-6xl 2xl:text-7xl">
              Reconnect with Nature.
              <span className="mt-2 block text-[#1c6937]">
                Rediscover Village Life.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700 sm:mt-6 sm:text-xl">
              Discover agriculture, experience traditional village hospitality,
              enjoy wellness retreats, and celebrate life&apos;s special moments
              at Abhinav Agro Farm.
            </p>

            <p className="mt-4 text-sm font-bold text-[#1c6937] sm:mt-5 sm:text-lg">
              Learn Farming. Experience Nature. Grow the Future.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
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
        <div className="hidden w-full items-center justify-center px-6 pb-8 sm:px-10 lg:flex lg:h-full lg:px-4 lg:py-10">
          <img
            src="/home/hero.webp"
            alt="Abhinav Agro Farm's organic farm, resort, and outdoor experiences"
            className="h-auto max-h-[300px] w-full max-w-[680px] object-contain mix-blend-multiply sm:max-h-[420px] lg:max-h-[580px]"
          />
        </div>
      </div>
    </section>
  );
}
