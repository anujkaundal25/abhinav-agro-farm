import { LuArrowUpRight } from "react-icons/lu";

// The four ways people use the farm. Every photo here is a real photo of the property.
const verticals = [
  {
    title: "Farm Tourism",
    audience: "Families and tourists",
    text: "A day of tractor rides, animals, fields, and open air.",
    href: "/farm-tour/farm-tourism",
    src: "/image/Open-air-farm-life.webp",
    alt: "A visitor riding a horse across the farm's green field",
    position: "50% 55%",
  },
  {
    title: "Educational Visits",
    audience: "Schools and colleges",
    text: "Practical farming lessons with a participation certificate.",
    href: "/farm-tour/educational-visits",
    src: "/gallery/17.jpeg",
    alt: "Cows feeding in the farm's dairy shed",
    position: "50% 50%",
  },
  {
    title: "Events & Weddings",
    audience: "Celebrations and corporate events",
    text: "An open lawn, gazebos, and rooms for your guests.",
    href: "/farm-tour/events-weddings",
    src: "/gallery/2.jpeg",
    alt: "The event lawn with a gazebo and white tents",
    position: "40% 50%",
  },
  {
    title: "Village Experiences",
    audience: "Anyone who misses the village",
    text: "Chulha food in clay pots and slow country days.",
    href: "/farm-tour/village-experiences",
    src: "/gallery/11.jpeg",
    alt: "Clay pots simmering on a traditional mud stove",
    position: "50% 60%",
  },
];

export default function Verticals() {
  return (
    <section id="ways-to-visit" className="scroll-mt-24 bg-limewash pb-20 md:pb-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)] text-ink">
            Four Ways to Spend Time on the Farm
          </h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Come for a family day, bring your class, celebrate a wedding, or
            just slow down and live the village way for a while.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {verticals.map((item, index) => (
            <li key={item.title}>
              <a
                href={item.href}
                className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[24px] bg-ink p-6 text-white shadow-[0_24px_50px_-30px_rgba(29,53,39,0.7)]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  style={{ objectPosition: item.position }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2117] via-[#0f2117]/55 to-transparent"
                />
                <span className="absolute left-6 top-5 text-sm font-semibold text-white/80">
                  0{index + 1}
                </span>
                <LuArrowUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 h-10 w-10 rounded-full bg-white/15 p-2.5 backdrop-blur transition-colors group-hover:bg-mustard group-hover:text-ink"
                />
                <span className="text-sm font-medium text-mustard">{item.audience}</span>
                <h3 className="display mt-2 text-[2rem] text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
