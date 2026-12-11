import { LuArrowUpRight } from "react-icons/lu";

// The four main ways people use the farm. Every photo here is a real photo of the property.
const verticals = [
  {
    title: "Family Days",
    audience: "Families and friends",
    text: "Tractor rides, animals, village lunch, and the pool.",
    href: "/farm-tour/farm-tourism",
    src: "/image/Open-air-farm-life.webp",
    alt: "A visitor riding a horse across the farm's green field",
    position: "50% 55%",
  },
  {
    title: "Farm Stays",
    audience: "Couples, families, and groups",
    text: "Countryside rooms, farm-cooked meals, and quiet evenings.",
    href: "#stay",
    src: "/image/home-services-resort.webp",
    alt: "A guest room at the farm with sofas and a bed",
    position: "50% 50%",
  },
  {
    title: "School Trips",
    audience: "Schools and colleges",
    text: "Hands-on farming lessons with a participation certificate.",
    href: "/farm-tour/educational-visits",
    src: "/gallery/17.jpeg",
    alt: "Cows feeding in the farm's dairy shed",
    position: "50% 50%",
  },
  {
    title: "Celebrations",
    audience: "Weddings, birthdays, and team days",
    text: "An open lawn, gazebos, and rooms for your guests.",
    href: "/farm-tour/events-weddings",
    src: "/gallery/2.jpeg",
    alt: "The event lawn with a gazebo and white tents",
    position: "40% 50%",
  },
];

export default function Verticals() {
  return (
    <section id="experiences" className="scroll-mt-24 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Something for everyone
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">
              Explore Our Experiences
            </h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Come for a family day, stay the night, bring your class, or
            celebrate with everyone you love, on a real working farm.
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

        <p className="mt-8 text-ink/70">
          Want it slower?{" "}
          <a
            href="/farm-tour/village-experiences"
            className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4 hover:decoration-ink"
          >
            Spend a village day cooking on the chulha
          </a>
          .
        </p>
      </div>
    </section>
  );
}
