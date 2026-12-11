import { FaTractor } from "react-icons/fa6";
import { GiCookingPot, GiCow } from "react-icons/gi";
import { LuShieldCheck, LuSprout } from "react-icons/lu";
import { TbPool } from "react-icons/tb";
import Contours from "@/components/ui/Contours";

const reasons = [
  {
    title: "A real working farm",
    text: "Cows are milked and fields are sown every day. You see farm life as it happens, not a show.",
    Icon: FaTractor,
  },
  {
    title: "Our own Sahiwal herd",
    text: "Indigenous cows, fresh A2 milk, and ghee churned on the farm the bilona way.",
    Icon: GiCow,
  },
  {
    title: "Food from our fields",
    text: "Village meals cooked slowly on a chulha in mitti ke bartan, with our own milk and curd.",
    Icon: GiCookingPot,
  },
  {
    title: "Eight farm units to explore",
    text: "Dairy, mushrooms, fisheries, poultry, goats, bees, mustard, and vegetable beds.",
    Icon: LuSprout,
  },
  {
    title: "Room for everyone",
    text: "A pool, rain dance, swings, sports grounds, and open lawns at the foot of the hills.",
    Icon: TbPool,
  },
  {
    title: "Guided and personal",
    text: "A member of our team stays with every group around the animals and the fields.",
    Icon: LuShieldCheck,
  },
];

// Real photos of the farm.
const photos = [
  { src: "/gallery/11.jpeg", alt: "Food cooking in clay pots on a mud stove", className: "col-span-2 row-span-2", position: "50% 55%" },
  { src: "/gallery/18.jpeg", alt: "Sahiwal cows eating fodder in the dairy shed", position: "50% 50%" },
  { src: "/gallery/12.jpeg", alt: "Ducks walking across the farmyard", position: "50% 60%" },
  { src: "/gallery/15.jpeg", alt: "Fruit trees and fields along the farm path", className: "col-span-3", position: "50% 50%" },
];

export default function WhyFarm() {
  return (
    <section id="why-us" data-dark className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-20 text-limewash md:py-28">
      <Contours className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-white/[0.05]" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mustard">
              Authentic farm life
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)] text-white">
              Why Abhinav Agro Farm?
            </h2>
          </div>
          <p className="max-w-[48ch] text-lg leading-relaxed text-limewash/80">
            No packaged tours. You eat what the village eats, see how the farm
            actually runs, and go home with dust on your shoes.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
          <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {reasons.map(({ title, text, Icon }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mustard text-ink">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="heading-sans text-lg text-white">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-limewash/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <ul className="grid h-[420px] grid-cols-3 grid-rows-3 gap-3 sm:h-[520px]">
            {photos.map((photo) => (
              <li key={photo.src} className={`overflow-hidden rounded-[20px] bg-white/5 ${photo.className ?? ""}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                  style={{ objectPosition: photo.position }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
