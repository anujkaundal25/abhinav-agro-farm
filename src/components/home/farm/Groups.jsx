import { FaGraduationCap, FaPeopleGroup } from "react-icons/fa6";
import { MdFamilyRestroom } from "react-icons/md";
import { PiLeafFill } from "react-icons/pi";

const groups = [
  { who: "Schools and Colleges", what: "Hands-on agricultural lessons across crops, animals, water, and soil.", Icon: FaGraduationCap },
  { who: "Families", what: "Tractor and horse rides, village food, and a dip in the pool.", Icon: MdFamilyRestroom },
  { who: "Teams and Clubs", what: "Open grounds for cricket and football, yoga mornings, and group picnics.", Icon: FaPeopleGroup },
];

const tiles = [
  { src: "/image/home-services-organic1.webp", alt: "Farmer planting seedlings in the organic vegetable beds", className: "row-span-2" },
  { src: "/image/home-services-yoga1.webp", alt: "Yoga session outdoors at the farm", className: "" },
  { src: "/image/home-services-sports1.webp", alt: "Sports on the farm's open grounds", className: "" },
];

export default function Groups() {
  return (
    <section id="groups" className="scroll-mt-24 bg-gradient-to-b from-limewash via-[#f6f2e2] to-limewash py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="heading-serif text-[clamp(2.5rem,5vw,4.4rem)] !leading-[1.02] text-[#1f4a1c]">
            <span className="relative inline-block">
              Bring Your
              <span aria-hidden="true" className="absolute -right-16 -top-1 flex text-[#6aa33a] sm:-right-20">
                <PiLeafFill className="h-9 w-9 -rotate-12 sm:h-11 sm:w-11" />
                <PiLeafFill className="-ml-3 mt-3 h-7 w-7 rotate-[70deg] text-[#8cc152] sm:h-8 sm:w-8" />
              </span>
            </span>
            <span className="block bg-gradient-to-r from-[#3d7a26] via-[#5f8f2a] to-[#9a9a35] bg-clip-text pb-1 text-transparent">
              People Together.
            </span>
          </h2>

          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-[#1f3324]/85">
            Whether it&apos;s a school outing, a family day, or a team retreat —
            Abhinav Agro Farm offers the perfect setting to learn, relax, and
            make memories together.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {groups.map(({ who, what, Icon }) => (
              <li
                key={who}
                className="group flex flex-col items-center rounded-[22px] bg-white/80 px-5 pb-7 pt-6 text-center shadow-[0_14px_34px_-18px_rgba(31,74,28,0.45)] ring-1 ring-[#1f4a1c]/5 transition-[translate,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-18px_rgba(31,74,28,0.55)]"
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#e4efd6] text-[#2f6b1f] transition-colors duration-300 group-hover:bg-[#d4e8bf]">
                  <Icon aria-hidden="true" className="h-8 w-8" />
                </span>
                <h3 className="heading-serif mt-4 flex items-center sm:min-h-[2.6em] text-[1.35rem] !leading-tight text-[#1f4a1c]">
                  {who}
                </h3>
                <span aria-hidden="true" className="mt-3 h-[3px] w-10 rounded-full bg-[#6aa33a]" />
                <p className="mt-4 text-sm leading-relaxed text-[#1f3324]/80">{what}</p>
              </li>
            ))}
          </ul>

          <a
            href="/contact#enquiry"
            className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
          >
            Ask about group visits
          </a>
        </div>

        <div className="grid h-[460px] grid-cols-2 grid-rows-2 gap-3 sm:h-[560px] lg:h-[640px]">
          {tiles.map((tile) => (
            <div key={tile.src} className={`overflow-hidden rounded-[22px] ${tile.className}`}>
              <img
                src={tile.src}
                alt={tile.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
