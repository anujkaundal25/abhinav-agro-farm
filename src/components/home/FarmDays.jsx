import { FiArrowUpRight } from "react-icons/fi";
import { LuFlower2, LuLeaf, LuPartyPopper, LuSprout } from "react-icons/lu";

const occasions = [
  {
    icon: LuFlower2,
    title: "Relax & recharge",
    description:
      "Swap the usual routine for fresh air, open space, yoga, and a slower pace.",
  },
  {
    icon: LuSprout,
    title: "Explore & learn",
    description:
      "Bring students and groups closer to farming, dairy, and the journey from farm to food.",
  },
  {
    icon: LuPartyPopper,
    title: "Bring everyone together",
    description:
      "Make space for family outings, private gatherings, and celebrations amidst nature.",
  },
];

export default function FarmDays() {
  return (
    <section
      id="farm-days"
      className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1c6937]">
              <LuLeaf aria-hidden="true" className="h-4 w-4 shrink-0" />
              Find your kind of farm day
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Good days look different for everyone
            </h2>
          </div>
          <p className="max-w-xl leading-relaxed text-stone-600">
            Whether you want to explore, unwind, or celebrate, make the farm
            part of your next plan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {occasions.map((occasion) => {
            const Icon = occasion.icon;

            return (
              <article
                key={occasion.title}
                className="group rounded-3xl bg-[#174f2d] p-7 text-white transition-transform duration-200 hover:-translate-y-1 sm:p-8"
              >
                <Icon
                  aria-hidden="true"
                  className="h-8 w-8 text-emerald-300"
                  strokeWidth={1.75}
                />
                <h3 className="mt-7 text-xl font-bold">{occasion.title}</h3>
                <p className="mt-3 leading-relaxed text-white/80">
                  {occasion.description}
                </p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-200 transition-colors group-hover:text-white"
                >
                  Plan your visit
                  <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
