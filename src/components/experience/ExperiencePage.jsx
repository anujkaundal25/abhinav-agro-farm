import { FaWhatsapp } from "react-icons/fa6";
import { FiPhone } from "react-icons/fi";
import { LuArrowRight, LuArrowUpRight, LuBackpack, LuCheck, LuChevronDown, LuInfo, LuSparkles } from "react-icons/lu";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import Contours from "@/components/ui/Contours";
import PhotoStrip from "@/components/experience/PhotoStrip";
import { PHONE, experiences, whatsappLink } from "@/data/experiences";

const tilts = ["-rotate-[5deg]", "rotate-[4deg]", "-rotate-[2deg]"];

export default function ExperiencePage({ experience: x }) {
  const others = experiences.filter((item) => item.slug !== x.slug);

  return (
    <>
      <Header />
      <main style={{ "--accent": x.accent }}>
        {/* ---------- Hero: copy + polaroid collage ---------- */}
        <section className="relative isolate overflow-hidden bg-limewash pb-16 pt-10 md:pb-24 md:pt-14">
          <Contours className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-ink/[0.07]" />

          <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
                <a href="/farm-tour" className="hover:text-ink hover:underline">Farm Tour</a>
                <span aria-hidden="true" className="mx-2">/</span>
                <span aria-current="page" className="font-medium text-ink">{x.title}</span>
              </nav>

              <p className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink shadow-sm ring-1 ring-ink/10">
                <span className="grid h-6 w-6 place-items-center rounded-full text-xs text-ink" style={{ backgroundColor: "var(--accent)" }}>
                  {x.number}
                </span>
                {x.title} · {x.audience}
              </p>

              <h1 className="display mt-6 text-[clamp(3rem,7vw,6.2rem)] text-ink">
                {x.headline[0]}
                <br />
                <span
                  className="box-decoration-clone px-1"
                  style={{
                    backgroundImage:
                      "linear-gradient(transparent 58%, var(--accent) 58%, var(--accent) 90%, transparent 90%)",
                  }}
                >
                  {x.headline[1]}
                </span>
              </h1>

              <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-ink/75">{x.intro}</p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
                >
                  {x.cta}
                  <LuArrowRight aria-hidden="true" className="h-5 w-5" />
                </a>
                <a
                  href={whatsappLink(x.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#1fb457]"
                >
                  <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                  WhatsApp us
                </a>
              </div>
            </div>

            {/* Polaroids */}
            <div className="relative mx-auto h-[350px] w-full max-w-[560px] sm:h-[520px]">
              {x.hero.map((photo, i) => (
                <figure
                  key={photo.src}
                  className={`absolute bg-white p-3 pb-12 shadow-[0_30px_60px_-30px_rgba(29,53,39,0.55)] transition-transform duration-500 hover:z-30 hover:rotate-0 hover:scale-[1.03] ${tilts[i]} ${
                    i === 0
                      ? "left-0 top-6 z-20 w-[60%]"
                      : i === 1
                        ? "right-0 top-0 z-10 w-[50%]"
                        : "bottom-0 right-0 z-20 w-[44%]"
                  }`}
                >
                  <img src={photo.src} alt={photo.alt} className="aspect-[4/3.4] w-full object-cover" fetchPriority={i === 0 ? "high" : undefined} />
                  <figcaption className="script-word absolute inset-x-3 bottom-3 truncate text-center text-[1.05rem] text-ink/75">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
              {/* Tape */}
              <span aria-hidden="true" className="absolute left-[24%] top-2 z-30 h-7 w-24 -rotate-6 bg-[#f3e3b0]/80 shadow-sm" />
            </div>
          </div>

          {/* ---------- Farm pass ticket ---------- */}
          <div className="mx-auto mt-16 max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="relative flex flex-col overflow-hidden rounded-[22px] bg-ink text-limewash shadow-[0_30px_60px_-34px_rgba(29,53,39,0.8)] md:flex-row">
              <dl className="grid flex-1 grid-cols-2 md:grid-cols-4">
                {x.pass.map((item, i) => (
                  <div
                    key={item.label}
                    className={`px-6 py-6 md:py-7 ${i > 0 ? "md:border-l md:border-dashed md:border-white/20" : ""} ${i > 1 ? "border-t border-dashed border-white/20 md:border-t-0" : ""}`}
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">{item.label}</dt>
                    <dd className="display mt-2 text-[1.7rem] text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
              {/* Stub with notches */}
              <div className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-white/25 px-6 py-5 md:w-56 md:flex-col md:items-start md:justify-center md:border-l-2 md:border-t-0" style={{ backgroundColor: "var(--accent)" }}>
                <span aria-hidden="true" className="absolute -top-3 left-[-12px] h-6 w-6 rounded-full bg-limewash md:-left-3 md:-top-3" />
                <span aria-hidden="true" className="absolute -bottom-3 left-[-12px] hidden h-6 w-6 rounded-full bg-limewash md:block" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/70">Farm pass</p>
                <p className="display text-[2.2rem] text-ink">No. {x.number}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- The day, along a trail ---------- */}
        <section className="bg-paper py-20 md:py-28">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">What you will do</p>
              <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.4rem)] text-ink">{x.dayTitle}</h2>
            </div>

            <ol className="relative mt-16">
              {/* Dashed trail */}
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-[19px] top-6 w-0 border-l-2 border-dashed border-ink/25 md:left-1/2"
              />
              {x.day.map((step, i) => {
                const flip = i % 2 === 1;
                return (
                  <li key={step.title} className="relative grid gap-6 pb-14 pl-14 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
                    <span
                      className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-ink ring-8 ring-paper md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      {i + 1}
                    </span>
                    <div className={`overflow-hidden rounded-[24px] ${flip ? "md:order-2" : ""}`}>
                      <img
                        src={step.src}
                        alt={step.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className={`flex flex-col justify-center ${flip ? "md:order-1 md:items-end md:text-right" : ""}`}>
                      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">{step.when}</p>
                      <h3 className="display mt-2 text-[clamp(1.9rem,3vw,2.6rem)] text-ink">{step.title}</h3>
                      <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-ink/70">{step.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ---------- Occasions (events only) ---------- */}
        {x.occasions && (
          <section className="bg-limewash py-16">
            <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-6 lg:px-8">
              <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] text-ink">Occasions we host</h2>
              <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
                {x.occasions.map((item) => (
                  <li key={item} className="rounded-full bg-white px-5 py-2.5 font-medium text-ink shadow-sm ring-1 ring-ink/10">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ---------- Photo strip: pinned, slides sideways on scroll ---------- */}
        <PhotoStrip photos={x.gallery} />

        {/* ---------- Bring + good to know + FAQ ---------- */}
        <section className="bg-limewash py-20 md:py-28">
          <div className="mx-auto grid max-w-[1320px] gap-6 px-5 sm:px-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr] lg:px-8">
            {/* Note paper */}
            <div className="relative -rotate-1 rounded-[6px] bg-[#fffaf0] px-7 pb-8 pt-7 shadow-[0_20px_40px_-26px_rgba(40,30,10,0.6)]">
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-[#f3e3b0]/80" />
              <h2 className="display flex items-center gap-3 text-[2rem] text-ink">
                <LuBackpack aria-hidden="true" className="h-7 w-7" style={{ color: "var(--accent)" }} />
                What to bring
              </h2>
              <ul className="mt-5 [background-image:repeating-linear-gradient(180deg,transparent_0_35px,rgba(29,53,39,0.14)_35px_36px)]">
                {x.bring.map((item) => (
                  <li key={item} className="script-word text-[1.2rem] leading-[36px] text-ink/85">
                    – {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[22px] bg-white p-7 shadow-[0_20px_40px_-30px_rgba(29,53,39,0.5)] ring-1 ring-ink/5">
              <h2 className="display flex items-center gap-3 text-[2rem] text-ink">
                <LuInfo aria-hidden="true" className="h-7 w-7 text-[#2f6b1f]" />
                Good to know
              </h2>
              <ul className="mt-5 space-y-3.5">
                {x.know.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink/80">
                    <LuCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#2f6b1f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 lg:col-span-1">
              <h2 className="display text-[2rem] text-ink">Questions people ask</h2>
              <div className="mt-5 divide-y divide-ink/15 border-y border-ink/15">
                {x.faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <LuChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink/70">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Other ways to visit ---------- */}
        <section className="bg-paper py-20 md:py-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <h2 className="display text-[clamp(2.2rem,4vw,3.4rem)] text-ink">More ways to visit</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <a href={item.href} className="group relative isolate flex h-[280px] flex-col justify-end overflow-hidden rounded-[22px] p-6 text-white">
                    <img src={item.hero[0].src} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2117] via-[#0f2117]/45 to-transparent" />
                    <LuArrowUpRight aria-hidden="true" className="absolute right-5 top-5 h-10 w-10 rounded-full bg-white/15 p-2.5 backdrop-blur transition-colors group-hover:bg-mustard group-hover:text-ink" />
                    <span className="text-sm font-medium" style={{ color: item.accent }}>{item.audience}</span>
                    <span className="display mt-1 text-[2rem]">{item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Closing call to action ---------- */}
        <section data-dark className="relative isolate overflow-hidden bg-ink py-24 text-center text-white md:py-32">
          <img src="/image/main-hero-section.webp" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 to-ink/90" />
          <LuSparkles aria-hidden="true" className="mx-auto h-8 w-8 text-mustard" />
          <h2 className="display mx-auto mt-5 max-w-[16ch] px-5 text-[clamp(2.8rem,6vw,5.2rem)] text-white">
            Come see it for yourself.
          </h2>
          <p className="mx-auto mt-5 max-w-[50ch] px-5 text-lg text-white/80">
            Tell us who is coming and when. We will reply with timings, prices,
            and everything you need to know.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 px-5">
            <a href="/contact#enquiry" className="rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]">
              {x.cta}
            </a>
            <a href={PHONE.href} className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-limewash">
              <FiPhone aria-hidden="true" className="h-4 w-4" />
              {PHONE.display}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
