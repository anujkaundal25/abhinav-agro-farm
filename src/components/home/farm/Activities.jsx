import { FaHorse, FaTractor } from "react-icons/fa6";
import { GiCow, GiCookingPot, GiGoat } from "react-icons/gi";
import { LuMilk, LuSprout, LuTreePine } from "react-icons/lu";

// Every photo here was taken on the farm. To swap one, drop a new file in
// /public/gallery and change `src`.
const activities = [
  {
    title: "Tractor Trolley Rides",
    text: "Ride through the fields in a tractor trolley, the way the village gets around.",
    src: "/orignal/1.webp",
    alt: "A row of tractors in the farm's tractor shed",
    Icon: FaTractor,
    className: "lg:col-span-2 lg:row-span-2",
    position: "50% 55%",
  },
  {
    title: "Animal Feeding",
    text: "Feed and meet the goats, rabbits, ducks, and horses.",
    src: "/gallery/19.jpeg",
    alt: "A goat eating from a feeding tray",
    Icon: GiGoat,
  },
  {
    title: "Dairy Farming",
    text: "See how our Sahiwal cows are fed, cared for, and milked.",
    src: "/gallery/18.jpeg",
    alt: "Cows eating fodder in the dairy shed",
    Icon: GiCow,
  },
  {
    title: "Ghee Prepared in Mitti ki Handi",
    text: "Watch the butter being slowly simmered in traditional clay pots to produce aromatic, golden A2 cow ghee.",
    src: "/gallery/27.jpeg",
    alt: "Milk cans and steel vats inside the milk processing unit",
    Icon: LuMilk,
  },
  {
    title: "Food in Mitti ke Bartan",
    text: "Village food cooked slowly in clay pots on a traditional chulha.",
    src: "/gallery/11.jpeg",
    alt: "Clay pots simmering on a mud stove",
    Icon: GiCookingPot,
  },
  {
    title: "Outdoor Games & Nature",
    text: "Swings, open lawns, gardens, and space for children to run.",
    src: "/gallery/8.jpeg",
    alt: "A swing on the garden lawn beside the farmhouse",
    Icon: LuTreePine,
    className: "lg:col-span-2",
  },
  {
    title: "Horse Riding",
    text: "Gentle rides on the open field, guided by our team.",
    src: "/gallery/13.jpeg",
    alt: "A black horse grazing on the farm lawn",
    Icon: FaHorse,
  },
  {
    title: "Organic Vegetables",
    text: "Walk the seasonal beds and pick what is ready.",
    src: "/gallery/16.jpeg",
    alt: "Rows of leafy vegetables growing in the organic beds",
    Icon: LuSprout,
  },
];

export default function Activities() {
  return (
    <section id="activities" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Photographed on our farm
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">
              Real Farm Activities
            </h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            This is a working farm, so what you see is real: the animals, the
            tractors, the milk unit, and the kitchen fire.
          </p>
        </div>

        <ul className="mt-12 grid auto-rows-[240px] gap-4 sm:auto-rows-[300px] sm:grid-cols-2 lg:grid-cols-4">
          {activities.map(({ title, text, src, alt, Icon, className = "", position = "50% 50%" }) => (
            <li
              key={title}
              className={`group relative isolate overflow-hidden rounded-[22px] bg-ink ${className}`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                style={{ objectPosition: position }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2117]/90 via-[#0f2117]/25 to-transparent"
              />
              <div className="flex h-full flex-col justify-end p-5 text-white sm:p-6">
                <span className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-mustard text-ink">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="display text-[1.55rem] text-white lg:text-[1.65rem]">{title}</h3>
                <p className="mt-1.5 line-clamp-3 max-w-[40ch] text-sm leading-relaxed text-white/85">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
