import Contours from "@/components/ui/Contours";
import SocialLinks from "@/components/ui/SocialLinks";

const explore = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Farm Tour", href: "/farm-tour" },
  { label: "Our Dairy", href: "/dairy" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact" },
];

const phones = [
  { display: "+91 92592 70520", href: "tel:+919259270520" },
  // { display: "+91 94112970790", href: "tel:+9194112970790" },
  { display: "+91 99991 03768", href: "tel:+919999103768" },
];

export default function Footer() {
  return (
    <footer data-dark className="relative overflow-hidden bg-ink text-limewash">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-limewash/[0.07]" />

      <div className="relative mx-auto max-w-[1320px] px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="display text-4xl text-limewash">Come for the day. Stay for the evening.</p>
            <p className="mt-4 leading-relaxed text-limewash/70">
              Abhinav Agro Farm is a working dairy and organic farm in Sahaspur,
              Dehradun. We welcome families, school groups, and guests
              celebrating special occasions.
            </p>
            <p className="mt-8 text-sm font-semibold text-mustard">Follow us</p>
            <SocialLinks size="md" tone="light" className="mt-3" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-mustard">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {explore.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-limewash/80 transition-colors hover:text-limewash">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-mustard">Reach Us</h2>
            <address className="mt-4 space-y-2.5 not-italic">
              <p className="text-limewash/80">Sahaspur, Dehradun, Uttarakhand</p>
              {phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="block text-limewash/80 hover:text-limewash">
                  {phone.display}
                </a>
              ))}
              <a href="mailto:abhinavagrofarm@gmail.com" className="block text-limewash/80 hover:text-limewash">
                abhinavagrofarm@gmail.com
              </a>
            </address>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display mt-16 select-none whitespace-nowrap text-center text-[17vw] leading-[0.8] text-limewash/[0.08] lg:text-[13.5rem]"
        >
          Abhinav Agro
        </p>
        <div className="flex flex-col gap-2 border-t border-limewash/15 py-6 text-sm text-limewash/55 sm:flex-row sm:justify-between">
          <p>© Abhinav Agro Farm. All rights reserved.</p>
          <p>Home of Sahiwals Pride A2 Dairy Products</p>
        </div>
      </div>
    </footer>
  );
}
