const facts = [
  { figure: "8", text: "farm units to explore, from mushroom cultivation to goat farming" },
  { figure: "10", text: "ways to spend the day, from tractor rides to a rain dance" },
  { figure: "A2", text: "ghee churned on-site from our own Sahiwal cows' milk" },
];

const roles = ["Organic farm", "Resort", "Event venue"];

export default function Intro() {
  return (
    <section className="bg-limewash">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-x-6 border-y border-ink/15 lg:grid-cols-4 lg:gap-x-0">
          {facts.map((fact) => (
            <div key={fact.figure} className="border-ink/15 py-7 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0">
              <dt className="display text-6xl text-ink">{fact.figure}</dt>
              <dd className="mt-2 max-w-[26ch] text-[0.95rem] leading-snug text-ink/70">{fact.text}</dd>
            </div>
          ))}
          <div className="col-span-2 border-t border-ink/15 py-7 lg:col-span-1 lg:border-l lg:border-t-0 lg:px-6">
            <dt className="text-sm font-medium text-silt">Open for</dt>
            <dd className="mt-2 text-[0.95rem] leading-snug text-ink/80">
              Day visits, school trips, farm stays, and private events.{" "}
              <a href="tel:+919259270520" className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4">
                Call +91 92592 70520
              </a>
            </dd>
          </div>
        </dl>

        <div className="grid gap-10 py-20 md:grid-cols-[1fr_1.6fr] md:py-28">
          <div className="flex flex-col justify-end gap-8">
          <img
            src="/image/home-about2.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="w-full max-w-md mix-blend-multiply"
          />
          <ul className="flex flex-wrap gap-2">
            {roles.map((role) => (
              <li key={role} className="rounded-full border border-ink/25 px-4 py-1.5 text-sm text-ink/80">
                {role}
              </li>
            ))}
          </ul>
          </div>
          <p className="max-w-[34ch] text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.01em] text-ink">
            We are a working dairy and organic farm that welcomes families,
            school groups, and visitors for special celebrations. Much of what
            you enjoy here, from fresh vegetables to farm-made ghee, comes
            straight from our farm.
          </p>
        </div>
      </div>
    </section>
  );
}
