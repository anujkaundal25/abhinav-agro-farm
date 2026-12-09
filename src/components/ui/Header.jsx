"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu, FiPhone, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "/", id: "home" },
  { name: "About Us", href: "/about", id: null },
  { name: "Farm Tour", href: "/farm-tour", id: "tour" },
  { name: "Our Dairy", href: "/dairy", id: null },
  { name: "Gallery", href: "/gallery", id: null },
  { name: "Contact", href: "/contact", id: null },
];

export default function Header({ overlay = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";

  const isLinkActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // On the home page the header floats over the hero image until the page scrolls.
  const onImage = overlay && !scrolled;

  return (
    <>
    <header
      className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        onImage
          ? "bg-white/75 backdrop-blur-md"
          : scrolled
            ? "bg-limewash/85 shadow-[0_1px_0_rgba(29,53,39,0.1)] backdrop-blur-xl"
            : "bg-limewash/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="Abhinav Agro Farm home">
          <img
            src="/new-logo.webp"
            alt=""
            className="h-[68px] w-[68px] shrink-0 rounded-full object-contain"
          />
          {/* <span className="display text-[1.35rem] leading-[0.82] text-ink">
            Abhinav
            <span className="block text-[0.8rem] font-medium tracking-normal [font-stretch:100%] text-silt">
              Agro Farm
            </span>
          </span> */}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-3">
            {links.map((link) => {
              const isActive = isLinkActive(link.href);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative block px-3 py-1.5 text-sm font-semibold transition-colors ${
                      isActive ? "text-[#176b3a]" : "text-ink/90 hover:text-ink"
                    }`}
                  >
                    {link.name}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 8"
                      preserveAspectRatio="none"
                      className={`pointer-events-none absolute -bottom-1 left-2 h-2 w-[calc(100%-1rem)] text-[#176b3a] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                      }`}
                    >
                      <path
                        d="M2 5.5C14 2.5 30 2 58 4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-3 sm:flex">
            {/* <a
              href="/contact"
              className="rounded-full border border-ink/80 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-limewash"
            >
              Plan a Visit
            </a> */}
            <a
              href="tel:+919259270520"
              className="inline-flex items-center gap-2 rounded-full bg-[#176b3a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              <FiPhone className="h-4 w-4" />
              Get in Touch
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full bg-ink text-limewash lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <FiMenu className="h-5 w-5" />
          </button>
        </div>
      </div>

    </header>
    {open && (
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-dark
        className="mobile-menu-enter fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink/85 px-6 pb-10 pt-5 text-limewash backdrop-blur-xl lg:hidden"
      >
        <div className="flex items-center justify-between">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
            <img
              src="/new-logo.webp"
              alt="Abhinav Agro Farm"
              className="h-full w-full object-contain"
            />
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-11 w-11 place-items-center rounded-full bg-limewash text-ink"
            aria-label="Close menu"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>
        <ul className="mt-12 space-y-2">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isLinkActive(link.href) ? "page" : undefined}
                className={`display block py-1 text-4xl hover:text-mustard sm:text-5xl ${
                  isLinkActive(link.href) ? "text-mustard" : "text-limewash"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <a href="tel:+919259270520" className="mt-auto text-lg text-sage">
          Call +91 92592 70520
        </a>
      </div>
    )}
    </>
  );
}