import { FaTractor } from "react-icons/fa6";
import { GiCookingPot, GiCow } from "react-icons/gi";
import { LuAward, LuGraduationCap, LuPawPrint } from "react-icons/lu";
import { TbMushroom } from "react-icons/tb";

const highlights = [
  { title: "Practical Farming Education", text: "Learn in the fields, not from a textbook.", Icon: LuGraduationCap },
  { title: "Dairy & Mushroom Farming", text: "From the cow shed to the mushroom polyhouse.", Icon: TbMushroom },
  { title: "Animal Care", text: "How cows, goats, poultry, and horses are fed and looked after.", Icon: LuPawPrint },
  { title: "Traditional Food Preparation", text: "Churning, curd setting, and chulha cooking in clay pots.", Icon: GiCookingPot },
  { title: "Tractor Farm Tours", text: "A guided trolley ride around every farm unit.", Icon: FaTractor },
  { title: "Participation Certificates", text: "Every student takes home a certificate from the farm.", Icon: LuAward },
];

const day = [
  { time: "Arrive", text: "Welcome, safety briefing, and groups." },
  { time: "Explore", text: "Dairy, mushrooms, fish pond, and vegetable beds." },
  { time: "Do", text: "Feed animals, churn butter, plant a seedling." },
  { time: "Eat & Certify", text: "Village lunch, then certificates for everyone." },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 bg-gradient-to-b from-limewash via-[#f6f2e2] to-limewash py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              For schools and colleges
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)] text-ink">
              Educational Farm Visits
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/75">
              A full day of hands-on learning on a working farm. We plan the
              programme around your class, age group, and syllabus.
            </p>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {highlights.map(({ title, text, Icon }) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-[20px] bg-white/85 p-5 shadow-[0_14px_34px_-22px_rgba(31,74,28,0.5)] ring-1 ring-ink/5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e4efd6] text-[#2f6b1f]">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold !leading-tight text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="/contact#enquiry"
                className="rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
              >
                Plan a school visit
              </a>
              <a
                href="/farm-tour/educational-visits"
                className="rounded-full border border-ink/25 px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-white"
              >
                See the full programme
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="grid h-[420px] grid-cols-2 grid-rows-2 gap-3 sm:h-[520px]">
              <div className="row-span-2 overflow-hidden rounded-[22px]">
                <img src="/orignal/2.webp" alt="Mushrooms growing on bamboo racks" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-[22px]">
                <img src="/orignal/4.webp" alt="Students holding fresh greens in the polyhouse" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="overflow-hidden rounded-[22px]">
                <img src="/gallery/27.jpeg" alt="Inside the milk processing unit" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </div>

            {/* Participation certificate */}
            <figure
              aria-label="Sample participation certificate"
              className="relative z-10 mx-auto -mt-16 w-[88%] max-w-[380px] rotate-2 rounded-[6px] bg-[#fffaf0] p-2 shadow-[0_30px_50px_-24px_rgba(40,30,10,0.6)] sm:-mt-24"
            >
              <div className="rounded-[3px] border-2 border-double border-[#b88a2a] px-6 py-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8a6a22]">
                  Certificate of Participation
                </p>
                <p className="display mt-3 text-[1.7rem] text-ink">Farm Learning Programme</p>
                <p className="mt-2 text-xs leading-relaxed text-ink/70">
                  awarded for taking part in a day of practical farming at
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">Abhinav Agro Farm, Sahaspur, Dehradun</p>
                <div className="mt-4 flex items-center justify-center gap-3 text-[#b88a2a]">
                  <span className="h-px w-12 bg-current" />
                  <GiCow aria-hidden="true" className="h-6 w-6" />
                  <span className="h-px w-12 bg-current" />
                </div>
              </div>
            </figure>
          </div>
        </div>

        <ol className="mt-16 grid gap-6 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {day.map((step, index) => (
            <li key={step.time} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mustard font-bold text-ink">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold !leading-tight text-ink">{step.time}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
