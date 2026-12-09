import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";
import { LuExternalLink } from "react-icons/lu";
import { PiLeafFill } from "react-icons/pi";
import ContactEnquiryForm from "@/components/home/ContactEnquiryForm";

const phones = [
  { display: "+91 92592 70520", href: "tel:+919259270520" },
  // { display: "+91 94112970790", href: "tel:+9194112970790" },
  { display: "+91 99991 03768", href: "tel:+919999103768" },
];

const mapQuery = "Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand";

function ContactRow({ Icon, label, children }) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#dfeccb] text-[#1f4a1c]">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <div className="min-w-0 pt-0.5">
        <dt className="text-sm font-semibold text-[#1c3a1a]">{label}</dt>
        <dd className="mt-0.5">{children}</dd>
      </div>
    </div>
  );
}

export default function Visit() {
  return (
    <section id="visit" className="relative scroll-mt-24 overflow-hidden bg-[#faf6e8] py-20 md:py-28">
      <PiLeafFill aria-hidden="true" className="pointer-events-none absolute -right-4 bottom-10 h-16 w-16 rotate-[150deg] text-[#8cc152]/50" />

      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-14 lg:px-8">
        <div>
          {/* Eyebrow */}
          <p className="heading-serif inline-flex items-end gap-1 text-lg !font-bold uppercase !tracking-[0.12em] text-[#2f6b1f]">
            Plan your visit
            <PiLeafFill aria-hidden="true" className="mb-1 h-6 w-6 -rotate-45 text-[#5f9a2e]" />
          </p>
          <svg aria-hidden="true" viewBox="0 0 220 10" preserveAspectRatio="none" className="h-2 w-52 text-[#5f9a2e]">
            <path fill="currentColor" d="M0 6 C60 2 150 1 220 4 C150 4 70 6 2 9 Z" />
          </svg>

          <h2 className="heading-serif mt-3 text-[clamp(2.8rem,5.2vw,4.6rem)] !leading-[1.02] text-[#173c25]">
            Plan Your Visit
          </h2>
          <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="mt-1 h-2.5 w-64 text-[#c9d64a]">
            <path fill="currentColor" d="M0 8 C80 3 200 2 300 5 C200 6 90 8 2 11 Z" />
          </svg>

          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[#1c3a1a]/85">
            Tell us who is coming and what you would like to do. We will reply
            with timings, prices, and what to bring.
          </p>

          <dl className="mt-8 space-y-5">
            <ContactRow Icon={FaPhone} label="Call or WhatsApp">
              {phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="block text-lg font-bold text-[#173c25] hover:text-[#2f6b1f] hover:underline"
                >
                  {phone.display}
                </a>
              ))}
            </ContactRow>
            <ContactRow Icon={FaEnvelope} label="Email">
              <a
                href="mailto:abhinavagrofarm@gmail.com"
                className="break-all text-lg font-bold text-[#173c25] hover:text-[#2f6b1f] hover:underline"
              >
                abhinavagrofarm@gmail.com
              </a>
            </ContactRow>
            <ContactRow Icon={FaLocationDot} label="Find us">
              <span className="text-[#1c3a1a]/85">Sahaspur, Dehradun, Uttarakhand.</span>{" "}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#2f6b1f] underline-offset-4 hover:underline"
              >
                Get directions
                <LuExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </ContactRow>
          </dl>

          <div className="mt-8 overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_16px_34px_-20px_rgba(40,50,20,0.5)] ring-1 ring-black/5">
            <iframe
              title="Map showing Abhinav Agro Farm in Sahaspur, Dehradun"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-60 w-full rounded-[17px] border-0"
            />
          </div>
        </div>

        <ContactEnquiryForm />
      </div>
    </section>
  );
}
