import { FiMapPin, FiPhone } from "react-icons/fi";

const siteLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Agriculture in Life Forms", href: "#agriculture" },
  { label: "Village Experiences", href: "#village-life" },
  { label: "Explore Experiences", href: "#experiences" },
  { label: "Events & Weddings", href: "#events" },
  { label: "Educational Visits", href: "#education" },
  { label: "Stay & Accommodation", href: "#stay" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visitor Stories", href: "#testimonials" },
  { label: "Contact & Bookings", href: "#contact" },
];

const contactNumbers = [
  { display: "+91 9259270520", href: "tel:+919259270520" },
  { display: "+91 94112970790", href: "tel:+9194112970790" },
  { display: "+91 9999103768", href: "tel:+919999103768" },
];

export default function Footer() {
  return (
    <footer
      className="relative bg-[#123d24] bg-cover bg-center bg-no-repeat text-white"
      style={{ backgroundImage: "url('/footer-bg.webp')" }}
    >
      {/* Dark green overlay for text legibility */}
      <div className="absolute inset-0 bg-[#123d24]/85" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <a href="#home" className="inline-flex items-center">
            <img
              src="/logo.webp"
              alt="Abhinav Agro Farm"
              className="h-25 w-auto object-contain rounded-lg"
            />
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Learn Farming. Experience Nature. Grow the Future. A destination
            for agriculture, village experiences, and celebrations in Sahaspur,
            Dehradun.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
            Explore
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
            Customer care
          </h2>
          <p className="mt-4 flex items-start gap-2 text-sm text-white/75">
            <FiMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            Sahaspur, Dehradun, Uttarakhand, India
          </p>
          <div className="mt-3 space-y-2">
            {contactNumbers.map((contact) => (
              <a
                key={contact.href}
                href={contact.href}
                className="flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
              >
                <FiPhone aria-hidden="true" className="h-4 w-4" />
                {contact.display}
              </a>
            ))}
          </div>
          <a
            href="mailto:abhinavagrofarm@gmail.com"
            className="mt-3 inline-block text-sm text-white/75 transition-colors hover:text-white"
          >
            abhinavagrofarm@gmail.com
          </a>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/15 px-4 py-5 text-center text-xs text-white/60 sm:px-6 lg:px-8">
        Abhinav Agro Farm. All rights reserved.
      </div>
    </footer>
  );
}