import { FiArrowUpRight, FiMapPin, FiPhone } from "react-icons/fi";
import { LuLeaf } from "react-icons/lu";
import ContactEnquiryForm from "@/components/home/ContactEnquiryForm";

const contactNumbers = [
  { display: "+91 9259270520", href: "tel:+919259270520" },
  // { display: "+91 94112970790", href: "tel:+9194112970790" },
  { display: "+91 9999103768", href: "tel:+919999103768" },
];

const mapSearch =
  "Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand";

export default function Cta() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#faf9f5] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1c6937]">
            <LuLeaf aria-hidden="true" className="h-4 w-4 shrink-0" />
            Contact & bookings
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Start planning your visit
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Tell us about your farm visit, educational group, retreat, stay, or
            celebration. Contact us directly or send an enquiry below.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ContactEnquiryForm />

          <div className="space-y-5">
            <div className="rounded-3xl bg-[#174f2d] p-6 text-white sm:p-8">
              <h3 className="text-xl font-bold">Abhinav Agro Farm</h3>
              <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/85">
                <FiMapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                />
                Sahaspur, Dehradun, Uttarakhand, India
              </p>

              <div className="mt-5 space-y-3">
                {contactNumbers.map((contact) => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    className="flex items-center gap-2 text-sm font-semibold text-white/90 transition-colors hover:text-emerald-200"
                  >
                    <FiPhone
                      aria-hidden="true"
                      className="h-4 w-4 text-emerald-300"
                    />
                    {contact.display}
                  </a>
                ))}
                <a
                  href="mailto:abhinavagrofarm@gmail.com"
                  className="block pt-1 text-sm font-semibold text-white/90 transition-colors hover:text-emerald-200"
                >
                  abhinavagrofarm@gmail.com
                </a>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapSearch}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#174f2d] transition-colors hover:bg-emerald-50"
              >
                Get directions
                <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
              <iframe
                title="Map showing Abhinav Agro Farm in Sahaspur, Dehradun"
                src={`https://maps.google.com/maps?q=${mapSearch}&z=13&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
