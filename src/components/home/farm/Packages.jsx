import { FaCheck, FaWhatsapp } from "react-icons/fa6";
import { GiCookingPot } from "react-icons/gi";
import { LuBedDouble, LuClock, LuGraduationCap, LuUsers } from "react-icons/lu";
import { whatsappLink } from "@/data/experiences";

// Fill in `price` with the farm's confirmed rate (a number, in rupees) to show it.
// Until then the card shows "Price on request".
const packages = [
  {
    name: "Family Day Out",
    audience: "Families & friends",
    duration: "Half or full day",
    price: null,
    unit: "per person",
    includes: [
      "Tractor trolley ride through the fields",
      "Meet and feed the animals with a guide",
      "Village lunch cooked on the chulha",
      "Pool, swings, and horse rides",
    ],
    href: "/farm-tour/farm-tourism",
    Icon: LuUsers,
  },
  {
    name: "Village Day",
    audience: "Anyone who misses the village",
    duration: "Sunrise to sunset",
    price: null,
    unit: "per person",
    includes: [
      "Milking time and fresh farm milk",
      "Churn your own makhan",
      "Cook and eat a chulha lunch",
      "Walk the fields and orchards",
    ],
    href: "/farm-tour/village-experiences",
    Icon: GiCookingPot,
  },
  {
    name: "School Trip",
    audience: "Schools & colleges",
    duration: "Full-day programme",
    price: null,
    unit: "per student",
    includes: [
      "Guided lessons: dairy, mushrooms, animal care",
      "Butter churning and chulha cooking",
      "Village lunch and a tractor tour",
      "Participation certificate for every student",
    ],
    href: "/farm-tour/educational-visits",
    Icon: LuGraduationCap,
  },
  {
    name: "Farm Stay",
    audience: "Couples, families & groups",
    duration: "Overnight or weekend",
    price: null,
    unit: "per night",
    includes: [
      "Countryside room on the farm",
      "Farm-cooked village meals",
      "Pool, lawns, and evenings in the open",
      "Add any day package to your stay",
    ],
    href: "#stay",
    Icon: LuBedDouble,
  },
];

const rupees = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-limewash py-20 md:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
            Clear inclusions, no surprises
          </p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Popular Packages</h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-lg leading-relaxed text-ink/70">
            Every package lists exactly what is included. Pick one as it is, or
            tell us what you need and we will tailor it for your group.
          </p>
        </div>

        <div className="relative mt-14">
          <ul className="grid gap-10 md:grid-cols-2 md:gap-x-5 md:gap-y-8">
            {packages.map((pkg, index) => {
              // Cards on the right of the grid mirror the ones on the left.
              const right = index % 2 === 1;
              const { Icon } = pkg;
              return (
                <li key={pkg.name} className="relative isolate">
                  {/* Coloured block peeking out from behind the card */}
                  <div
                    aria-hidden="true"
                    className={`absolute -bottom-4 top-10 -z-10 rounded-[30px] bg-gradient-to-b from-mustard to-[#c9922a] ${
                      right ? "-right-3 left-1/3 sm:-right-4" : "-left-3 right-1/3 sm:-left-4"
                    }`}
                  />
                  <div
                    className={`flex h-full flex-col rounded-[30px] bg-[linear-gradient(150deg,#28503f_0%,#173326_55%,#0f241a_100%)] p-7 text-limewash shadow-[0_30px_60px_-30px_rgba(15,36,26,0.8)] sm:p-9 ${
                      right ? "lg:items-end lg:pl-28 lg:text-right" : "lg:pr-28"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-9 w-9 text-mustard" />
                    <h3 className="heading-serif mt-6 text-[clamp(1.8rem,2.6vw,2.3rem)] !leading-tight text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-mustard">{pkg.audience}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-limewash/70">
                      <LuClock aria-hidden="true" className="h-4 w-4" />
                      {pkg.duration}
                    </p>

                    <div className="mt-5">
                      {pkg.price ? (
                        <p>
                          <span className="display text-[2.4rem] text-white">{rupees(pkg.price)}</span>{" "}
                          <span className="text-sm text-limewash/70">{pkg.unit}</span>
                        </p>
                      ) : (
                        <p>
                          <span className="block text-lg font-semibold text-white">Price on request</span>
                          <span className="text-sm text-limewash/65">Quoted {pkg.unit} for your date</span>
                        </p>
                      )}
                    </div>

                    <ul className={`mt-6 space-y-2.5 ${right ? "lg:flex lg:flex-col lg:items-end" : ""}`}>
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-[0.95rem] leading-snug text-limewash/85 ${
                            right ? "lg:flex-row-reverse" : ""
                          }`}
                        >
                          <FaCheck aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-mustard" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className={`mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8 ${right ? "lg:flex-row-reverse" : ""}`}>
                      <a
                        href={whatsappLink(`Hi! I would like to book the ${pkg.name} package at Abhinav Agro Farm. Date: , Guests: `)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-mustard px-6 py-3 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
                      >
                        <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
                        Book this package
                      </a>
                      <a
                        href={pkg.href}
                        className="text-sm font-semibold text-limewash underline decoration-mustard decoration-2 underline-offset-4 hover:text-white"
                      >
                        See the details
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Centre badge where the four cards meet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-44 w-44 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[34px] bg-limewash p-4 lg:grid"
          >
            <div className="grid h-full w-full place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#f6d57a,#e3b23c_55%,#b9861f)] shadow-[0_14px_28px_-12px_rgba(120,80,0,0.6)]">
              <span className="heading-serif px-4 text-center text-[1.15rem] !leading-tight text-ink">
                Pick Your Day
              </span>
            </div>
          </div>
        </div>

        <p className="mt-14 text-center text-sm text-ink/60">
          Planning a wedding or a big celebration? Those are quoted separately.{" "}
          <a href="#stay" className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4">
            See Stay &amp; Celebrate
          </a>
          .
        </p>
      </div>
    </section>
  );
}
