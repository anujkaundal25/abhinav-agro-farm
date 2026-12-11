import { LuArrowUpRight } from "react-icons/lu";

// Seven ways to spend a day on the farm. Every photo here is a real photo of the property.
const verticals = [
  {
    title: "Farm Tourism",
    tagline: "Relax, Refresh & Reconnect",
    text: "Enjoy a refreshing escape surrounded by nature with swimming, rain dance, bonfire evenings and relaxing outdoor experiences. Spend quality time with family and friends while enjoying the beauty of countryside living.",
    href: "/farm-tour/farm-tourism",
    src: "/orignal/5.webp",
    alt: "A group of visitors gathered for a photo at the farm",
    position: "50% 50%",
    wide: true,
  },
  {
    title: "Educational Visits",
    tagline: "Agriculture in Life Forms",
    text: "Discover the fascinating world of agriculture, dairy farming, animal husbandry, fisheries and sustainable farming through hands-on learning. Specially designed for schools and colleges, our experiential programmes encourage practical knowledge, life skills and environmental awareness in alignment with NEP 2020.",
    href: "/farm-tour/educational-visits",
    src: "/orignal/4.webp",
    alt: "Students holding fresh greens in the farm's polyhouse",
    position: "50% 50%",
  },
  {
    title: "Events & Weddings",
    tagline: "Celebrate Close to Nature",
    text: "Celebrate your special occasions in a beautiful natural setting with open spaces, greenery and a refreshing countryside atmosphere. From weddings and pre-wedding functions to birthdays, family gatherings and corporate celebrations, make every occasion memorable.",
    href: "/farm-tour/events-weddings",
    src: "/gallery/2.jpeg",
    alt: "The event lawn with a gazebo and white tents",
    position: "40% 50%",
  },
  {
    title: "Sports & Outdoor Activities",
    tagline: "Play, Compete & Enjoy",
    text: "Bring out your sporting spirit with a variety of indoor and outdoor games. Enjoy cricket, badminton, football, volleyball, table tennis and other recreational activities in an open and refreshing environment.",
    href: "/contact#enquiry",
    src: "/orignal/6.webp",
    alt: "Visitors working together at the farm's compost beds",
    position: "50% 50%",
  },
  {
    title: "Village Experiences",
    tagline: "Experience the Rural Charm",
    text: "Step into the simplicity and charm of village life with tractor rides, horse riding and authentic rural experiences. Reconnect with traditional farming culture and create wonderful memories with friends and family.",
    href: "/farm-tour/village-experiences",
    src: "/image/Open-air-farm-life.webp",
    alt: "A visitor riding a horse across the farm's green field",
    position: "50% 55%",
  },
  {
    title: "Agricultural Training & Internships",
    tagline: "Learn Beyond Classrooms",
    text: "Gain practical exposure to modern and traditional agricultural practices through structured training programmes and internships. Learn directly from farm operations, develop industry-relevant skills and receive certificates upon successful completion.",
    href: "/contact#enquiry",
    src: "/orignal/7.webp",
    alt: "Interns learning vermicomposting at the farm",
    position: "50% 50%",
  },
  {
    title: "Milk Processing Unit",
    tagline: "Discover the Journey from Farm to Table",
    text: "Explore the journey of fresh milk from our dairy farm to high-quality dairy products. Through Sahiwals Pride, discover our focus on Sahiwal cow milk, traditional A2 ghee making and dairy processing, bringing farm freshness and authentic dairy goodness to your table.",
    href: "/dairy",
    src: "/gallery/27.jpeg",
    alt: "Milk cans and steel vats in the milk processing unit",
    position: "50% 50%",
    extra: { label: "Explore Sahiwals Pride", href: "https://www.sahiwalspride.com" },
  },
];

export default function Verticals() {
  return (
    <section id="experiences" className="scroll-mt-24 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Explore Our Experiences
            </p>
            <h2 className="display mt-3 max-w-[18ch] text-[clamp(2.6rem,4.4vw,4rem)] text-ink">
              Seven Ways to Spend a Day at Abhinav Agro Farm
            </h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Relax with family, learn on a working farm, celebrate, play, train,
            or follow fresh milk from our dairy to your table.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {verticals.map((item, index) => (
            <li key={item.title} className={`relative ${item.wide ? "sm:col-span-2" : ""}`}>
              <a
                href={item.href}
                className="group relative isolate flex h-full min-h-[460px] flex-col justify-end overflow-hidden rounded-[24px] bg-ink p-6 pb-7 text-white shadow-[0_24px_50px_-30px_rgba(29,53,39,0.7)]"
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
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2117] from-25% via-[#0f2117]/70 via-55% to-transparent"
                />
                <span className="absolute left-6 top-5 text-sm font-semibold text-white/80">
                  0{index + 1}
                </span>
                <LuArrowUpRight
                  aria-hidden="true"
                  className="absolute right-5 top-5 h-10 w-10 rounded-full bg-white/15 p-2.5 backdrop-blur transition-colors group-hover:bg-mustard group-hover:text-ink"
                />
                <h3 className="display text-[1.9rem] text-white">{item.title}</h3>
                <span className="mt-1.5 text-sm font-semibold text-mustard">{item.tagline}</span>
                <p className={`mt-3 max-w-[56ch] text-sm leading-relaxed text-white/80 ${item.extra ? "pb-9" : ""}`}>{item.text}</p>
              </a>
              {item.extra && (
                <a
                  href={item.extra.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-6 left-6 text-sm font-semibold text-white underline decoration-mustard decoration-2 underline-offset-4 hover:text-mustard"
                >
                  {item.extra.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
