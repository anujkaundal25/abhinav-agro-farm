import { FaWhatsapp } from "react-icons/fa6";
import { LuArrowRight } from "react-icons/lu";
import Contours from "@/components/ui/Contours";
import { whatsappLink } from "@/data/experiences";

// Real photos from the farm and the milk unit.
const steps = [
  {
    title: "Curd Setting",
    text: "Fresh Sahiwal milk is set into curd the traditional way, in clay pots.",
    src: "/image/ghee-journey-3.webp",
    alt: "Curd being set in traditional clay pots",
  },
  {
    title: "Butter Churning",
    text: "The curd is churned slowly by hand to extract fresh, homemade butter.",
    src: "/orignal/8.webp",
    alt: "Curd being churned by hand to separate butter",
  },
  {
    title: "Food in Mitti ke Bartan",
    text: "Village food cooked slowly in clay pots on a traditional chulha.",
    src: "/gallery/11.jpeg",
    alt: "Food simmering in clay pots on a mud stove",
  },
  {
    title: "Ghee in Mitti ki Handi",
    text: "Watch the butter being slowly simmered in traditional clay pots to produce aromatic, golden A2 cow ghee.",
    src: "/image/ghee-journey-5.webp",
    alt: "Golden A2 cow ghee prepared the traditional way",
  },
];

export default function TraditionalFood() {
  return (
    <section
      id="traditional-food"
      data-dark
      className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-20 text-limewash md:py-28"
    >
      <Contours className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-white/[0.05]" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mustard">
              Experience the authentic taste of tradition
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)] text-white">
              Traditional Food Preparation
            </h2>
          </div>
          <p className="max-w-[48ch] text-lg leading-relaxed text-limewash/80">
            Curd setting, butter churning, and chulha cooking in clay pots.
            Watch every step, or roll up your sleeves and join in.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-col overflow-hidden rounded-[24px] bg-white/[0.06] ring-1 ring-white/10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={step.src}
                  alt={step.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                />
                <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-mustard font-bold text-ink">
                  {index + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="heading-sans text-lg text-white">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-limewash/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* A2 ghee feature */}
        <div className="mt-14 grid gap-8 overflow-hidden rounded-[28px] bg-[#f6ecd2] text-ink lg:grid-cols-[1fr_1.15fr]">
          <div className="grid place-items-center bg-[radial-gradient(circle_at_50%_55%,#fff6d8_0%,#f3dd9c_55%,#e8c66b_100%)] px-8 py-10">
            <img
              src="/products/ghee.webp"
              alt="A jar of Sahiwals Pride A2 Desi Sahiwal Cow Ghee"
              loading="lazy"
              className="h-60 w-auto object-contain drop-shadow-[0_24px_30px_rgba(120,80,0,0.35)] sm:h-72 lg:h-80"
            />
          </div>
          <div className="self-center px-6 pb-9 sm:px-10 lg:py-12 lg:pl-4 lg:pr-12">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Experience the Authentic Taste of Tradition!
            </p>
            <h3 className="display mt-3 text-[clamp(2rem,3.4vw,2.9rem)] text-ink">
              Traditional A2 Cow Ghee Preparation: From Curd to Pure Ghee
            </h3>
            <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-ink/75">
              Discover the age-old art of traditional A2 cow ghee preparation
              at Abhinav Agro Farm. Experience the complete process, from
              setting fresh curd and churning it to extract homemade butter to
              slowly preparing aromatic, golden A2 cow ghee in traditional clay
              pots.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappLink("Hi! We would like to see the traditional A2 ghee preparation at Abhinav Agro Farm.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
              >
                <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                Book a ghee-making visit
              </a>
              <a
                href="/dairy"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/25 px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-ink/5"
              >
                See our dairy
                <LuArrowRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
