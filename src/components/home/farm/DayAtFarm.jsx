import { LuArrowRight } from "react-icons/lu";
import { getExperience } from "@/data/experiences";

// Sample itinerary: the family day from the Farm Tourism page.
const { day } = getExperience("farm-tourism");

export default function DayAtFarm() {
  return (
    <section
      id="a-day"
      className="relative scroll-mt-24 overflow-hidden py-20 md:py-28"
      style={{
        background:
          "radial-gradient(ellipse 50% 40% at 85% 0%, rgba(255,236,190,0.7), transparent 70%), linear-gradient(180deg, #fbf3df 0%, #f6ead0 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">Sample itinerary</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">A Day at the Farm</h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Here is how a typical family day unfolds, from the first tractor
            ride to the last bottle of milk you carry home.
          </p>
        </div>

        <div className="relative mt-14">
          <div aria-hidden="true" className="furrow absolute left-0 right-0 top-[22px] hidden lg:block" />
          <ol className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
            {day.map((step, index) => (
              <li key={step.title} className="relative w-[78%] shrink-0 snap-start sm:w-auto">
                <div className="flex items-center gap-3">
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mustard text-lg font-bold text-ink ring-8 ring-[#f9eed6]">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-[0.12em] text-silt">{step.when}</span>
                </div>
                <div className="mt-5 aspect-[4/5] overflow-hidden rounded-[22px] bg-ink/10">
                  <img
                    src={step.src}
                    alt={step.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                  />
                </div>
                <h3 className="heading-sans mt-5 text-xl text-ink">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href="/farm-tour/farm-tourism"
            className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
          >
            See the full family day
            <LuArrowRight aria-hidden="true" className="h-5 w-5" />
          </a>
          <a href="#book" className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-[6px] hover:decoration-ink">
            Pick a date
          </a>
        </div>
      </div>
    </section>
  );
}
