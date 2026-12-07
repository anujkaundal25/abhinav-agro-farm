import { FiArrowUpRight, FiMessageCircle } from "react-icons/fi";
import {
  LuBedDouble,
  LuBookOpen,
  LuBug,
  LuCarrot,
  LuEgg,
  LuFish,
  LuFlower2,
  LuLeaf,
  LuMilk,
  LuPartyPopper,
  LuPawPrint,
  LuSchool,
  LuSprout,
  LuTractor,
  LuTrophy,
  LuTrees,
  LuUtensils,
  LuWaves,
  LuWheat,
} from "react-icons/lu";

const agriculturalActivities = [
  {
    icon: LuSprout,
    title: "Mushroom farming",
    description: "Understand cultivation methods, growing conditions, and harvesting.",
  },
  {
    icon: LuMilk,
    title: "Dairy farming",
    description: "Learn about cattle care, feeding, milking, and dairy management.",
  },
  {
    icon: LuFish,
    title: "Fisheries",
    description: "Discover fish farming, pond management, and aquatic life.",
  },
  {
    icon: LuCarrot,
    title: "Vegetable farming",
    description: "Explore seasonal vegetables, cultivation, and natural farming practices.",
  },
  {
    icon: LuWheat,
    title: "Mustard farming",
    description: "Follow mustard cultivation, crop cycles, and harvesting.",
  },
  {
    icon: LuBug,
    title: "Beekeeping",
    description: "Explore beekeeping, pollination, and honey production.",
  },
  {
    icon: LuEgg,
    title: "Poultry farming",
    description: "Learn about poultry care, farm management, and egg production.",
  },
  {
    icon: LuPawPrint,
    title: "Goat farming",
    description: "Discover goat breeds, feeding, care, and animal husbandry.",
  },
];

const villageActivities = [
  { icon: LuUtensils, label: "Traditional village food" },
  { icon: LuTractor, label: "Tractor and horse rides" },
  { icon: LuTrophy, label: "Outdoor games" },
  { icon: LuWaves, label: "Swimming and rain dance" },
  { icon: LuFlower2, label: "Yoga and meditation" },
  { icon: LuTrees, label: "Nature walks" },
  { icon: LuPartyPopper, label: "Family outings and group picnics" },
];

const eventTypes = [
  "Destination weddings",
  "Pre-wedding ceremonies",
  "Birthdays and private parties",
  "Family gatherings",
  "Corporate gatherings",
  "Engagements and traditional ceremonies",
];

const galleryItems = [
  {
    src: "/image/home-about.webp",
    alt: "Illustrated countryside stay setting from Abhinav Agro Farm artwork",
    label: "Countryside setting",
    className: "sm:row-span-2",
  },
  {
    src: "/image/products-1.webp",
    alt: "Sahiwals Pride A2 Desi Sahiwal Cow Ghee product",
    label: "A2 cow ghee",
    className: "",
  },
  {
    src: "/image/products-5.webp",
    alt: "Sahiwals Pride wood-pressed mustard oil product",
    label: "Mustard oil",
    className: "",
  },
];

const featuredProducts = [
  {
    src: "/image/products-2.webp",
    alt: "Sahiwals Pride A2 Desi Sahiwal milk",
    label: "A2 Sahiwal milk",
  },
  {
    src: "/image/products-3.webp",
    alt: "Sahiwals Pride dairy products including milk, ghee, curd, and paneer",
    label: "Farm-fresh dairy",
  },
  {
    src: "/image/products-4.webp",
    alt: "Sahiwals Pride natural honey product",
    label: "Natural honey",
  },
  {
    src: "/image/products-6.webp",
    alt: "Sahiwals Pride natural jaggery",
    label: "Natural jaggery",
  },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1c6937]">
        <LuLeaf aria-hidden="true" className="h-5 w-5 shrink-0 fill-current" />
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export function AgricultureSection() {
  return (
    <section
      id="agriculture"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our signature concept"
          title="Agriculture in Many Forms"
          description="Discover. Experience. Learn. Grow. Experience the fascinating world of agriculture, where plants, animals, water, soil, and nature work together to sustain life."
          centered
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agriculturalActivities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <article
                key={activity.title}
                className="group relative isolate overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <img
                  src={`/agriculture/${index + 1}.webp`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-0 [clip-path:inset(100%_0_0)] transition-[clip-path,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[clip-path:inset(0_0_0)] group-hover:opacity-100 motion-reduce:transition-none"
                />
                <div className="pointer-events-none absolute inset-0 z-0 bg-stone-950/45 opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-reduce:transition-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c6937]/10 text-[#1c6937] transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <img
                      src={`/agriculture/${index + 1}.webp`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-28 w-28 rounded-xl object-cover sm:hidden"
                    />
                    <span className="hidden text-xs font-bold tracking-widest bg-[#1c6937] text-white p-2 rounded-full transition-colors duration-300 group-hover:text-white/80 sm:inline">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold capitalize text-stone-900 transition-colors duration-300 group-hover:text-white">
                    {activity.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 transition-colors duration-300 group-hover:text-white/90">
                    {activity.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#education"
            className="inline-flex items-center gap-2 font-bold text-[#1c6937] transition-colors hover:text-[#15522b]"
          >
            Plan an educational visit
            <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function VillageLifeSection() {
  return (
    <section
      id="village-life"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#1c6937]" />
          <img
            src="/image/home-experience.webp"
            alt="Collage of farm activities and village experiences at Abhinav Agro Farm"
            loading="lazy"
            className="relative aspect-[5/3] w-full rounded-[1.75rem] object-cover shadow-xl border-[2px] border-white"
          />
          {/* <div className="absolute bottom-5 left-5 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-[#174f2d] shadow-md">
            Open for everyone
          </div> */}
        </div>

        <div>
          <SectionHeading
            eyebrow="Experience village life"
            title="Come, experience the traditional village life"
            description="Escape the busy city lifestyle and reconnect with nature, traditional food, fresh air, and the simplicity of village living."
          />
          <p className="mt-5 font-semibold text-[#174f2d]">
            Welcome to families, friends, groups, tourists, and corporates.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {villageActivities.map((activity) => {
              const Icon = activity.icon;

              return (
                <li
                  key={activity.label}
                  className="flex items-center gap-3 rounded-xl bg-[#faf9f5] px-4 py-3 text-sm font-semibold text-stone-700"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#1c6937]"
                  />
                  {activity.label}
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1c6937] px-6 py-3 font-bold text-white transition-colors hover:bg-[#15522b]"
          >
            Plan a farm visit
            <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function EventsSection() {
  return (
    <section
      id="events"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Events, weddings & celebrations"
          title="Make room for moments worth celebrating"
          description="Bring your people together for a celebration or gathering in a countryside setting. Get in touch to discuss your plans and current venue options."
          centered
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((event, index) => (
            <div
              key={event}
              className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1c6937]/10 text-sm font-extrabold text-[#1c6937]">
                0{index + 1}
              </span>
              <h3 className="pt-2 font-bold text-stone-800">{event}</h3>
            </div>
          ))}
        </div>

        <div className="mt-9 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1c6937] px-7 py-3.5 font-bold text-white shadow-sm transition-colors hover:bg-[#15522b]"
          >
            Plan your event
            <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  const learningTopics = [
    "Agriculture across crops, animals, water, and soil",
    "Farm activities and demonstrations",
    "Dairy, fisheries, mushroom, and vegetable farming",
    "Group learning for schools and colleges",
  ];

  return (
    <section
      id="education"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-[#174f2d] p-8 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-14">
        <div className="max-w-3xl">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
            <LuSchool aria-hidden="true" className="h-7 w-7" />
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            <LuLeaf aria-hidden="true" className="h-5 w-5 shrink-0 fill-current" />
            Educational visits
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Learning that brings agriculture to life
          </h2>
          <p className="mt-4 leading-relaxed text-white/80">
            Plan a school, college, or student group visit with experiential
            learning inspired by the NEP 2020 approach. Discuss activities and
            learning objectives with us before your visit.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {learningTopics.map((topic) => (
              <li key={topic} className="flex items-start gap-2 text-sm">
                <LuBookOpen
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                />
                <span className="text-white/85">{topic}</span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#174f2d] transition-colors hover:bg-emerald-50"
        >
          Enquire about a school visit
          <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

export function StaySection() {
  return (
    <section
      id="stay"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[auto_1fr_auto] md:gap-10">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1c6937]/10 text-[#1c6937]">
          <LuBedDouble aria-hidden="true" className="h-8 w-8" />
        </div>
        <div>
          <SectionHeading
            eyebrow="Stay & hospitality"
            title="Make more time for the countryside"
            description="Ask us about current accommodation options, availability, facilities, dining, and group arrangements when planning a weekend or farm stay."
          />
        </div>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1c6937]/30 px-6 py-3 font-bold text-[#1c6937] transition-colors hover:bg-[#1c6937] hover:text-white"
        >
          Ask about a stay
          <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

export function FarmGallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="A glimpse of the farm"
          title="From countryside stays to farm-made favourites"
          description="Explore the farm setting and a selection of products from the Sahiwals Pride range."
          centered
        />

        <div className="mt-10 grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:auto-rows-[250px]">
          {galleryItems.map((item) => (
            <figure
              key={item.src}
              className={`group relative overflow-hidden rounded-3xl border-2 border-[#1c6937] bg-[#faf9f5] ${item.className}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/75 to-transparent px-5 pb-5 pt-12 text-sm font-bold text-white">
                {item.label}
              </figcaption>
            </figure>
          ))}
          <div className="grid min-h-[220px] grid-cols-2 gap-4 sm:col-span-2 sm:min-h-0 sm:grid-cols-4 md:min-h-[250px]">
            {featuredProducts.map((item) => (
              <figure
                key={item.src}
                className="group relative min-h-[180px] overflow-hidden rounded-3xl border-2 border-[#1c6937] bg-[#faf9f5] sm:min-h-0"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/75 to-transparent px-4 pb-4 pt-10 text-sm font-bold text-white">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl border border-stone-200 bg-white px-6 py-10 text-center shadow-sm sm:px-12">
        <FiMessageCircle
          aria-hidden="true"
          className="h-9 w-9 text-[#1c6937]"
        />
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1c6937]">
          <LuLeaf aria-hidden="true" className="h-5 w-5 shrink-0 fill-current" />
          Visitor stories
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Have you experienced the farm?
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-stone-600">
          We want this space to share genuine feedback from students, families,
          and visitors. If you have been here, send us a note about your
          experience.
        </p>
        <a
          href="mailto:abhinavagrofarm@gmail.com?subject=My%20Abhinav%20Agro%20Farm%20experience"
          className="mt-6 inline-flex items-center gap-2 font-bold text-[#1c6937] hover:text-[#15522b]"
        >
          Share your experience
          <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
