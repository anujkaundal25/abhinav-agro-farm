import { FaCheck, FaWhatsapp } from "react-icons/fa6";
import { LuClock } from "react-icons/lu";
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
    featured: true,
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
  },
];

const rupees = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Clear inclusions, no surprises
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Popular Packages</h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Every package lists exactly what is included. Pick one as it is, or
            tell us what you need and we will tailor it for your group.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => {
            const dark = pkg.featured;
            return (
              <li
                key={pkg.name}
                className={`relative flex flex-col rounded-[26px] p-7 ring-1 ${
                  dark
                    ? "bg-ink text-limewash ring-ink shadow-[0_30px_60px_-30px_rgba(29,53,39,0.8)]"
                    : "bg-limewash text-ink ring-ink/10"
                }`}
              >
                <p className={`text-sm font-medium ${dark ? "text-mustard" : "text-silt"}`}>{pkg.audience}</p>
                <h3 className={`display mt-2 text-[2rem] ${dark ? "text-white" : "text-ink"}`}>{pkg.name}</h3>
                <p className={`mt-2 flex items-center gap-1.5 text-sm ${dark ? "text-limewash/75" : "text-ink/65"}`}>
                  <LuClock aria-hidden="true" className="h-4 w-4" />
                  {pkg.duration}
                </p>

                <div className={`mt-6 border-y py-5 ${dark ? "border-white/15" : "border-ink/10"}`}>
                  {pkg.price ? (
                    <p>
                      <span className={`display text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}>{rupees(pkg.price)}</span>{" "}
                      <span className={`text-sm ${dark ? "text-limewash/70" : "text-ink/60"}`}>{pkg.unit}</span>
                    </p>
                  ) : (
                    <p>
                      <span className={`block text-xl font-semibold ${dark ? "text-white" : "text-ink"}`}>Price on request</span>
                      <span className={`text-sm ${dark ? "text-limewash/70" : "text-ink/60"}`}>
                        Quoted {pkg.unit} for your date
                      </span>
                    </p>
                  )}
                </div>

                <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.12em] ${dark ? "text-limewash/60" : "text-silt"}`}>
                  What&apos;s included
                </p>
                <ul className="mt-3 space-y-2.5">
                  {pkg.includes.map((item) => (
                    <li key={item} className={`flex items-start gap-2.5 text-[0.95rem] leading-snug ${dark ? "text-limewash/90" : "text-ink/85"}`}>
                      <FaCheck aria-hidden="true" className={`mt-1 h-3.5 w-3.5 shrink-0 ${dark ? "text-mustard" : "text-[#4f8a2a]"}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <a
                    href={whatsappLink(`Hi! I would like to book the ${pkg.name} package at Abhinav Agro Farm. Date: , Guests: `)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${
                      dark ? "bg-mustard text-ink hover:bg-[#ecc25a]" : "bg-ink text-limewash hover:bg-[#2a4a37]"
                    }`}
                  >
                    <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
                    Book this package
                  </a>
                  <a
                    href={pkg.href}
                    className={`text-center text-sm font-semibold underline decoration-2 underline-offset-4 ${
                      dark ? "text-limewash decoration-mustard" : "text-ink decoration-mustard hover:decoration-ink"
                    }`}
                  >
                    See the details
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 text-sm text-ink/60">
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
