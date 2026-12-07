import { FiArrowUpRight, FiMapPin } from "react-icons/fi";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="scroll-mt-24 px-3 py-2 sm:px-5 sm:py-3 lg:px-8"
    >
      <div className="mx-auto max-w-[1680px] overflow-hidden rounded-[2rem] bg-[#f6f4e9]">
        <div className="mx-auto max-w-4xl px-6 py-10 text-center sm:px-10 sm:py-14 lg:py-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1c6937]/20 bg-white/80 px-4 py-2 text-sm font-bold text-[#1c6937] shadow-sm backdrop-blur">
            <FiMapPin aria-hidden="true" className="h-4 w-4" />
            Sahaspur, Dehradun, Uttarakhand
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#173c25] sm:mt-7 sm:text-5xl md:text-6xl 2xl:text-7xl">
            Reconnect with Nature.
            <span className="mt-2 block text-[#1c6937]">
              Rediscover Village Life.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-700 sm:mt-6 sm:text-xl">
            Discover agriculture, experience traditional village hospitality,
            enjoy wellness retreats, and celebrate life&apos;s special moments
            at Abhinav Agro Farm.
          </p>

          <p className="mt-4 text-sm font-bold text-[#1c6937] sm:mt-5 sm:text-lg">
            Learn Farming. Experience Nature. Grow the Future.
          </p>

          <div className="mt-6 flex justify-center sm:mt-8">
            <a
              href="#agriculture"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1c6937] px-7 py-3.5 font-bold text-white shadow-lg transition-colors hover:bg-[#15522b]"
            >
              Explore the Farm
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="w-full">
          <img
            src="/image/home-home-page.webp"
            alt="Abhinav Agro Farm's organic farm, resort, and outdoor experiences"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}