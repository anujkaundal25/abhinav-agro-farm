import { LuLeaf, LuPartyPopper, LuSprout, LuWaves } from "react-icons/lu";

const reasons = [
  {
    icon: LuSprout,
    title: "Closer to farm life",
    description:
      "Explore organic farming, dairy, and the everyday work behind the food grown at the farm.",
  },
  {
    icon: LuWaves,
    title: "A change of pace",
    description:
      "Enjoy open-air surroundings, swimming, rain dance, sports, or a quiet yoga session.",
  },
  {
    icon: LuPartyPopper,
    title: "Room to come together",
    description:
      "Choose a countryside setting for a family day, group outing, special event, or wedding.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1c6937]">
            <LuLeaf aria-hidden="true" className="h-4 w-4 shrink-0" />
            A little closer to nature
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Why choose Abhinav Agro Farm?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Discover a place where farm life, outdoor experiences, and time
            together make for a different kind of day out.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1c6937]/10 text-[#1c6937]">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-[#1c6937]/50">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-stone-900">
                  {reason.title}
                </h3>
                <p className="mt-3 leading-relaxed text-stone-600">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
