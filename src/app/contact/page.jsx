import {
  FiArrowUpRight,
  FiClock,
  FiCompass,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSun,
} from "react-icons/fi";
import ContactEnquiryForm from "@/components/home/ContactEnquiryForm";
import Contours from "@/components/ui/Contours";
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";

export const metadata = {
  title: "Contact Us | Abhinav Agro Farm",
  description:
    "Get in touch with Abhinav Agro Farm in Sahaspur, Dehradun to plan a farm visit, group experience, or celebration.",
};

const contactChannels = [
  {
    icon: FiPhone,
    eyebrow: "Direct Line",
    label: "+91 92592 70520",
    href: "tel:+919259270520",
    description: "Speak directly with our farm team to plan dates & group sizes.",
    accent: "bg-limewash text-ink border-ink/10",
    iconBg: "bg-ink text-mustard",
  },
  {
    icon: FiMail,
    eyebrow: "Write to Us",
    label: "abhinavagrofarm@gmail.com",
    href: "mailto:abhinavagrofarm@gmail.com",
    description: "Send custom itineraries, school trip queries, or event briefs.",
    accent: "bg-[#176b3a] text-limewash border-limewash/20",
    iconBg: "bg-mustard text-ink",
  },
  {
    icon: FiMapPin,
    eyebrow: "Location",
    label: "Sahaspur, Dehradun",
    href: "https://www.google.com/maps/search/?api=1&query=Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand",
    description: "Set amidst green orchards in Uttarakhand. View route on Maps.",
    accent: "bg-limewash text-ink border-ink/10",
    iconBg: "bg-sage/30 text-ink",
  },
];

const visitNotes = [
  {
    icon: FiClock,
    title: "Advance Booking Recommended",
    detail: "Reach out ahead of time so we can prepare fresh meals and activities.",
  },
  {
    icon: FiSun,
    title: "Day Visits & Private Celebrations",
    detail: "Flexible setups for families, school outings, retreats, and events.",
  },
];

const mapQuery =
  "Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-paper text-ink selection:bg-mustard selection:text-ink">
        {/* EDITORIAL HERO */}
        <section className="relative overflow-hidden bg-ink pb-28 pt-16 text-limewash sm:pb-36 sm:pt-24 lg:pb-40">
          <Contours className="pointer-events-none absolute inset-0 h-full w-full text-limewash/[0.07]" />

          {/* Subtle ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-mustard/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 border-b border-limewash/15 pb-12 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-limewash/20 bg-limewash/[0.06] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-mustard">
                  <span className="h-1.5 w-1.5 rounded-full bg-mustard" />
                  Sahaspur • Dehradun • Uttarakhand
                </div>

                <h1 className="hero-display mt-6 text-5xl leading-[0.95] sm:text-7xl lg:text-[5.5rem]">
                  Let’s plan your day{" "}
                  <span className="italic text-mustard">at the farm.</span>
                </h1>
              </div>

              <div className="max-w-md lg:pb-2">
                <p className="text-base leading-relaxed text-limewash/75 sm:text-lg border-l-3 border-mustard pl-4">
                  Whether you’re organizing a relaxed family outing, an
                  educational school trip, or a private celebration under the
                  trees, our team is ready to help craft your visit. 
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {/* Tactile bottom-to-top fill CTA */}
                  <a
                    href="#enquiry"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-mustard px-6 py-3.5 text-sm font-bold tracking-wide text-ink transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full bg-limewash transition-transform duration-300 ease-out group-hover:translate-y-0"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      Start an enquiry
                      <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>

                  <a
                    href="tel:+919999103768"
                    className="inline-flex items-center gap-2 rounded-full border border-limewash/30 px-5 py-3.5 text-sm font-semibold text-limewash transition-colors hover:border-mustard hover:text-mustard"
                  >
                    <FiPhone className="h-4 w-4 text-mustard" />
                    +91 99991 03768
                    </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FLOATING OVERLAPPING CONTACT CARDS */}
        <section
          aria-label="Direct contact channels"
          className="relative z-10 -mt-20 px-5 sm:-mt-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-[1320px] gap-5 md:grid-cols-3">
            {contactChannels.map(
              ({
                icon: Icon,
                eyebrow,
                label,
                href,
                description,
                accent,
                iconBg,
              }) => {
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={eyebrow}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-[26px] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-7 ${accent}`}
                  >
                    {/* Bottom-to-top subtle card hover wash */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 translate-y-full bg-ink/[0.04] transition-transform duration-300 ease-out group-hover:translate-y-0"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${iconBg}`}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-current/15 text-current/60 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-limewash">
                        <FiArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="relative z-10 mt-7">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-current/75">
                        {eyebrow}
                      </p>
                      <p className="mt-1.5 break-words text-xl font-bold tracking-tight text-current sm:text-2xl">
                        {label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-current/75">
                        {description}
                      </p>
                    </div>
                  </a>
                );
              }
            )}
          </div>
        </section>

        {/* SPLIT-RAIL ENQUIRY & FIELD GUIDE MAP */}
        <section
          id="enquiry"
          className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              {/* Left Column: Enquiry Form Container */}
              <div>
                <div className="mb-8">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-silt" />
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-silt">
                      Enquiry & Group Bookings
                    </p>
                  </div>
                  <h2 className="display mt-3 text-4xl sm:text-5xl">
                    Tell us what you’re planning.
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
                    Share your preferred dates, group size, or occasion and
                    we’ll get back to you with tailored options.
                  </p>
                </div>

                <ContactEnquiryForm />
              </div>

              {/* Right Column: Sticky Field Guide & Framed Map */}
              <aside className="space-y-6 lg:sticky lg:top-28">
                {/* Editorial Visit Notes Card */}
                <div className="rounded-[28px] border border-ink/10 bg-limewash p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-silt">
                        Visitor Field Guide
                      </p>
                      <h3 className="display mt-1 text-2xl sm:text-3xl">
                        Before you visit
                      </h3>
                    </div>
                    <FiCompass
                      aria-hidden="true"
                      className="h-6 w-6 text-silt"
                    />
                  </div>

                  <div className="mt-5 space-y-4">
                    {visitNotes.map(({ icon: Icon, title, detail }) => (
                      <div key={title} className="flex gap-3.5">
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper text-ink shadow-2xs">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-semibold text-ink">{title}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-ink/70">
                            {detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Framed Map Card */}
                <div className="overflow-hidden rounded-[28px] border border-ink/15 bg-ink text-limewash shadow-sm">
                  <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-mustard" />
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-limewash/80">
                        Sahaspur, Dehradun
                      </span>
                    </div>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-mustard hover:underline"
                    >
                      Open in Maps
                      <FiArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="relative">
                    <iframe
                      title="Map showing Abhinav Agro Farm in Sahaspur, Dehradun"
                      src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-64 w-full border-0 grayscale-[15%] contrast-[1.03] sm:h-72"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 bg-ink px-6 py-4 text-sm text-limewash/75">
                    <p>Abhinav Agro Farm, Sahaspur, Dehradun, UK</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-limewash/10 px-3.5 py-1.5 text-xs font-semibold text-limewash transition-colors hover:bg-mustard hover:text-ink"
                    >
                      Directions
                      <FiArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}