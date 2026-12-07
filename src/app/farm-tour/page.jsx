import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiClock,
  FiMapPin,
  FiPhone,
  FiSun,
} from "react-icons/fi";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";

const farmStops = [
  {
    number: "01",
    title: "Organic vegetable beds",
    text: "See seasonal vegetables growing in the soil and learn about the care behind each crop.",
    image: "/home/services/organic.webp",
    alt: "Organic vegetable beds at the farm",
  },
  {
    number: "02",
    title: "Sahiwal dairy",
    text: "Meet the herd and discover the everyday work of cattle care, milking, and dairy management.",
    image: "/agriculture/9.webp",
    alt: "Dairy farming at Abhinav Agro Farm",
  },
  {
    number: "03",
    title: "Fish pond",
    text: "Get a closer look at pond fisheries and how fish are raised as part of farm life.",
    image: "/agriculture/3.webp",
    alt: "Fish farming and pond life",
  },
  {
    number: "04",
    title: "Mushroom growing",
    text: "Explore the growing rooms and learn how mushrooms are cultivated and harvested.",
    image: "/agriculture/1.webp",
    alt: "Mushroom cultivation",
  },
  {
    number: "05",
    title: "Seasonal crop fields",
    text: "Walk between the fields and see how crops change with the season and the rhythm of the farm.",
    image: "/agriculture/4.webp",
    alt: "Seasonal crops growing in the fields",
  },
  {
    number: "06",
    title: "Open-air farm life",
    text: "Make time for outdoor games, fresh air, and the easy pace of a day in the countryside.",
    image: "/home/services/sports.webp",
    alt: "Open green grounds for outdoor activities",
  },
];

export const metadata = {
  title: "Farm Tour | Abhinav Agro Farm",
  description:
    "Explore the dairy, vegetable fields, fish pond, and more on a guided farm visit in Sahaspur, Dehradun.",
};

export default function FarmTourPage() {
  return (
    <>
      <Header />
      <main>
        <section id="tour" className="relative overflow-hidden bg-ink text-limewash">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-24">
            <div>
              <a
                href="/"
                className="text-sm font-medium text-limewash/65 transition-colors hover:text-limewash"
              >
                Home <span aria-hidden="true">/</span> Farm Tour
              </a>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-limewash/10 px-4 py-2 text-sm text-limewash/85 ring-1 ring-limewash/15">
                <FiMapPin aria-hidden="true" className="h-4 w-4 text-mustard" />
                Sahaspur, Dehradun
              </p>
              <h1 className="display mt-6 max-w-[11ch] text-[clamp(3.4rem,8vw,7rem)]">
                Come see where farm life begins.
              </h1>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-limewash/75">
                Follow the path from the fields to the dairy, meet the life and
                work behind your food, and enjoy a slower day in the
                countryside.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#visitor-information"
                  className="inline-flex items-center gap-2 rounded-full bg-mustard px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
                >
                  Plan your visit
                  <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <a
                  href="#farm-stops"
                  className="inline-flex items-center gap-2 rounded-full border border-limewash/30 px-6 py-3.5 font-semibold text-limewash transition-colors hover:bg-limewash/10"
                >
                  Explore the farm
                  <FiArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[26px] bg-[#2a4a37]">
              <img
                src="/home/home-page.webp"
                alt="Aerial view of Abhinav Agro Farm and its fields"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 text-sm font-medium text-white sm:bottom-7 sm:left-7">
                A working farm in the foothills of Dehradun
              </p>
            </div>
          </div>
        </section>

        <section className="bg-limewash">
          <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-6 px-5 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
            {[
              ["8", "farm units to discover"],
              ["A2", "dairy made on the farm"],
              ["All ages", "welcome to explore"],
            ].map(([highlight, detail]) => (
              <div
                key={highlight}
                className="border-l border-ink/15 pl-4 first:border-0 first:pl-0 sm:pl-6"
              >
                <p className="display text-3xl text-ink sm:text-4xl">{highlight}</p>
                <p className="mt-1 text-sm text-ink/65 sm:text-base">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="farm-stops" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                  A day on the farm
                </p>
                <h2 className="display mt-3 max-w-[14ch] text-[clamp(2.8rem,6vw,5.5rem)] text-ink">
                  Follow the little things that make a farm.
                </h2>
              </div>
              <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
                Every stop offers a different view of agriculture, animals, and
                the people who care for them. Ask us about arranging a visit
                that suits your group.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {farmStops.map((stop) => (
                <article
                  key={stop.number}
                  className="overflow-hidden rounded-[22px] bg-limewash"
                >
                  <div className="overflow-hidden bg-sage/30">
                    <img
                      src={stop.image}
                      alt={stop.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-sm font-semibold text-silt">{stop.number}</p>
                    <h3 className="display mt-2 text-3xl text-ink">{stop.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/70">{stop.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sage/35 py-16 md:py-20">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                Families · Schools · Groups
              </p>
              <h2 className="display mt-3 max-w-[16ch] text-[clamp(2.5rem,5vw,4rem)] text-ink">
                Make room for a little discovery.
              </h2>
              <p className="mt-4 max-w-[54ch] leading-relaxed text-ink/70">
                Whether you are planning a family day out or an educational
                visit, get in touch to talk through what you would like to see.
              </p>
            </div>
            <a
              href="#visitor-information"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
            >
              Ask about a visit
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section id="visitor-information" className="scroll-mt-24 bg-limewash py-20 md:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-silt">
                  Visitor information
                </p>
                <h2 className="display mt-3 text-[clamp(2.8rem,6vw,5.25rem)] text-ink">
                  Before you arrive.
                </h2>
              </div>
              <p className="max-w-[50ch] text-lg leading-relaxed text-ink/70 lg:justify-self-end">
                A few simple details will help you enjoy an easy, comfortable
                day around the farm.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <article className="rounded-[22px] border border-ink/10 bg-paper p-6 sm:p-7">
                <FiClock aria-hidden="true" className="h-6 w-6 text-silt" />
                <h3 className="mt-6 text-xl font-semibold text-ink">Visit timing</h3>
                <p className="mt-3 leading-relaxed text-ink/70">
                  Visits are arranged by prior confirmation. Call us to choose a
                  suitable day and time.
                </p>
              </article>

              <article className="rounded-[22px] border border-ink/10 bg-paper p-6 sm:p-7">
                <FiSun aria-hidden="true" className="h-6 w-6 text-silt" />
                <h3 className="mt-6 text-xl font-semibold text-ink">What to wear</h3>
                <p className="mt-3 leading-relaxed text-ink/70">
                  Choose comfortable clothes and closed shoes for walking across
                  fields and farm areas.
                </p>
              </article>

              <article className="rounded-[22px] border border-ink/10 bg-paper p-6 sm:p-7">
                <FiMapPin aria-hidden="true" className="h-6 w-6 text-silt" />
                <h3 className="mt-6 text-xl font-semibold text-ink">Location</h3>
                <p className="mt-3 leading-relaxed text-ink/70">
                  Sahaspur, Dehradun, Uttarakhand
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4"
                >
                  Get directions
                  <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>

              <article className="rounded-[22px] border border-ink/10 bg-paper p-6 sm:p-7">
                <FiPhone aria-hidden="true" className="h-6 w-6 text-silt" />
                <h3 className="mt-6 text-xl font-semibold text-ink">Confirm your visit</h3>
                <div className="mt-3 space-y-2">
                  <a
                    href="tel:+919259270520"
                    className="block font-semibold text-ink hover:underline"
                  >
                    +91 92592 70520
                  </a>
                  <a
                    href="tel:+919999103768"
                    className="block font-semibold text-ink hover:underline"
                  >
                    +91 99991 03768
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
