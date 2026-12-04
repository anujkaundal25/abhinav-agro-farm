"use client";

import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "/#home", id: "home" },
  { name: "Farm tour", href: "/#tour", id: "tour" },
  { name: "Experiences", href: "/#experiences", id: "experiences" },
  { name: "Our dairy", href: "/#dairy", id: "dairy" },
  { name: "Events", href: "/#events", id: "events" },
  { name: "About", href: "/about", id: null },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = links
      .map((link) => link.id && document.getElementById(link.id))
      .filter(Boolean);
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const activationPoint = window.innerHeight * 0.45;
      let currentSection = sections[0]?.id ?? null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationPoint) break;
        currentSection = section.id;
      }
      setActive(currentSection);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled
          ? "bg-limewash/85 shadow-[0_1px_0_rgba(29,53,39,0.1)] backdrop-blur-md"
          : "bg-limewash"
      }`}
    >
      <div className="mx-auto flex h-[90px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="Abhinav Agro Farm home">
          <img src="/new-logo.webp" alt="" className="h-20 w-20 shrink-0 object-contain" />
          {/* <span className="grid h-25 w-25 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-ink/10">
          </span> */}
          {/* <span className="display text-[1.35rem] leading-none text-ink">
            Abhinav
            <span className="block text-[0.8rem] font-medium tracking-normal [font-stretch:100%] text-silt">
              Agro Farm, Sahaspur
            </span>
          </span> */}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full bg-ink p-1.5">
            {links.map((link) => {
              const isActive = link.id && link.id === active;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-limewash text-ink"
                        : "text-limewash/80 hover:text-limewash"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#visit"
            className="hidden rounded-full border border-ink px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-limewash sm:inline-block"
          >
            Plan a visit
          </a>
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

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-dark
          className="fixed inset-0 z-50 flex flex-col bg-ink px-6 pb-10 pt-5 text-limewash lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="display text-2xl">Abhinav Agro Farm</span>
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
            {[...links, { name: "Plan a visit", href: "/#visit" }].map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="display block py-1 text-5xl text-limewash hover:text-mustard"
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
    </header>
  );
}
