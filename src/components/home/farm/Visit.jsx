import ContactEnquiryForm from "@/components/home/ContactEnquiryForm";
import Contours from "@/components/ui/Contours";

const phones = [
  { display: "+91 92592 70520", href: "tel:+919259270520" },
  // { display: "+91 94112970790", href: "tel:+9194112970790" },
  { display: "+91 99991 03768", href: "tel:+919999103768" },
];

const mapQuery = "Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand";

export default function Visit() {
  return (
    <section id="visit" className="relative scroll-mt-24 overflow-hidden bg-sage/35 py-20 md:py-28">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.08]" />
      <div className="relative mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div>
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Plan Your Visit</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink/75">
            Tell us who is coming and what you would like to do. We will reply
            with timings, prices, and what to bring.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-sm font-medium text-silt">Call or WhatsApp</dt>
              <dd className="mt-1 space-y-1">
                {phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="block text-xl font-semibold text-ink hover:underline">
                    {phone.display}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-silt">Email</dt>
              <dd className="mt-1">
                <a href="mailto:abhinavagrofarm@gmail.com" className="text-xl font-semibold text-ink hover:underline">
                  abhinavagrofarm@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-silt">Find us</dt>
              <dd className="mt-1 text-ink/80">
                Sahaspur, Dehradun, Uttarakhand.{" "}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-4"
                >
                  Get directions
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 overflow-hidden rounded-[22px] ring-1 ring-ink/10">
            <iframe
              title="Map showing Abhinav Agro Farm in Sahaspur, Dehradun"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-60 w-full border-0"
            />
          </div>
        </div>

        <ContactEnquiryForm />
      </div>
    </section>
  );
}
