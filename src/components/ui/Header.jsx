"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FiArrowUpRight, FiChevronDown, FiMail, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import SocialLinks from "@/components/ui/SocialLinks";
import { experiences } from "@/data/experiences";

const links = [
  { name: "Home", href: "/", id: "home" },
  { name: "About Us", href: "/about", id: null },
  { name: "Farm Tour", href: "/farm-tour", id: "tour", submenu: true },
  { name: "Our Dairy", href: "/dairy", id: null },
  { name: "Gallery", href: "/gallery", id: null },
  { name: "Contact", href: "/contact", id: null },
];

export default function Header({ overlay = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [mobileTourOpen, setMobileTourOpen] = useState(false);
  const closeTimer = useRef(0);
  const openTour = () => {
    window.clearTimeout(closeTimer.current);
    setTourOpen(true);
  };
  const closeTourSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setTourOpen(false), 160);
  };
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
      {/* Top bar: contact details and social links. Folds away once the page scrolls. */}
      <div
        data-dark
        className={`grid bg-ink text-limewash transition-[grid-template-rows] duration-300 ease-out ${
          scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"
        }`}
      >
        <div className="overflow-hidden" inert={scrolled || undefined}>
          <div className="mx-auto flex h-10 max-w-[1200px] items-center justify-between gap-4 px-4 text-[13px] sm:px-6 lg:px-8">
            <ul className="flex min-w-0 items-center gap-x-5">
              <li className="hidden md:block">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-limewash/85 hover:text-white"
                >
                  <FiMapPin aria-hidden="true" className="h-3.5 w-3.5 text-mustard" />
                  Sahaspur, Dehradun, Uttarakhand
                </a>
              </li>
              <li>
                <a href="tel:+919259270520" className="inline-flex items-center gap-1.5 text-limewash/85 hover:text-white">
                  <FiPhone aria-hidden="true" className="h-3.5 w-3.5 text-mustard" />
                  +91 92592 70520
                </a>
              </li>
              <li className="hidden lg:block">
                <a href="mailto:abhinavagrofarm@gmail.com" className="inline-flex items-center gap-1.5 text-limewash/85 hover:text-white">
                  <FiMail aria-hidden="true" className="h-3.5 w-3.5 text-mustard" />
                  abhinavagrofarm@gmail.com
                </a>
              </li>
            </ul>
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden text-limewash/60 sm:inline">Follow us</span>
              <SocialLinks size="sm" tone="light" />
            </div>
          </div>
        </div>
      </div>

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
              if (link.submenu) {
                return (
                  <TourMenu
                    key={link.name}
                    link={link}
                    isActive={isActive}
                    open={tourOpen}
                    onOpen={openTour}
                    onCloseSoon={closeTourSoon}
                    onClose={() => setTourOpen(false)}
                    onToggle={() => (tourOpen ? setTourOpen(false) : openTour())}
                  />
                );
              }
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
              <div className="flex items-center justify-between gap-4">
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
                {link.submenu && (
                  <button
                    type="button"
                    onClick={() => setMobileTourOpen((v) => !v)}
                    aria-expanded={mobileTourOpen}
                    aria-controls="mobile-tour-menu"
                    aria-label="Show Farm Tour pages"
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-limewash"
                  >
                    <FiChevronDown aria-hidden="true" className={`h-5 w-5 transition-transform ${mobileTourOpen ? "rotate-180" : ""}`} />
                  </button>
                )}
              </div>
              {link.submenu && mobileTourOpen && (
                <ul id="mobile-tour-menu" className="mb-3 mt-2 grid gap-2">
                  {experiences.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-2 pr-4 hover:bg-white/[0.12]"
                      >
                        <img src={item.hero[0].src} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                        <span className="min-w-0">
                          <span className="block font-semibold text-white">{item.menuTitle}</span>
                          <span className="block truncate text-sm text-sage">{item.audience}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-10">
          <a href="tel:+919259270520" className="text-lg text-sage">
            Call +91 92592 70520
          </a>
          <SocialLinks size="md" tone="light" />
        </div>
      </div>
    )}
    </>
  );
}
// Farm Tour item with a dropdown: one photo tile per way to visit, plus the full tour.
function TourMenu({ link, isActive, open, onOpen, onCloseSoon, onClose, onToggle }) {
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (!open) setPreviewImage(null);
  }, [open]);

  return (
    <li
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onCloseSoon}
      onFocus={onOpen}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <div className="flex items-center">
        <a
          href={link.href}
          aria-current={isActive ? "page" : undefined}
          className={`group relative block py-1.5 pl-3 pr-1 text-sm font-semibold transition-colors ${
            isActive || open ? "text-[#176b3a]" : "text-ink/90 hover:text-ink"
          }`}
        >
          {link.name}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 8"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute -bottom-1 left-2 h-2 w-[calc(100%-0.5rem)] text-[#176b3a] transition-opacity duration-300 ${
              isActive ? "opacity-100" : "opacity-0 group-hover:opacity-40"
            }`}
          >
            <path d="M2 5.5C14 2.5 30 2 58 4.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </a>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls="tour-menu"
          aria-label="Farm Tour pages"
          className="grid h-7 w-7 place-items-center rounded-full text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <FiChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      <div
        id="tour-menu"
        className={`absolute left-1/2 top-full w-[min(880px,calc(100vw-2rem))] -translate-x-[38%] pt-5 transition-[opacity,translate,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
        }`}
      >
        <div className="grid grid-cols-[1.35fr_1fr] gap-3 rounded-[28px] bg-white p-3 shadow-[0_40px_80px_-30px_rgba(29,53,39,0.45)] ring-1 ring-ink/10">
          <div>
            <p className="px-3 pb-2 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-silt">Ways to visit</p>
            <ul className="grid gap-1">
              {experiences.map((item) => (
                <li key={item.slug}>
                  <a
                    href={item.href}
                    onMouseEnter={() => setPreviewImage(item.menuPreviewImage || item.hero[0].src)}
                    onFocus={() => setPreviewImage(item.menuPreviewImage || item.hero[0].src)}
                    className="group/item flex items-center gap-4 rounded-2xl p-2.5 transition-colors hover:bg-limewash focus-visible:bg-limewash"
                  >
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                      <img src={item.hero[0].src} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover/item:scale-110" />
                      <span className="absolute bottom-1 left-1 rounded-md bg-white/90 px-1 text-[10px] font-bold text-ink">{item.number}</span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="display block text-[1.35rem] text-ink">{item.menuTitle}</span>
                      <span className="block truncate text-[13px] text-ink/60">{item.tagline}</span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 -translate-x-1 text-ink/40 opacity-0 transition-[opacity,translate] group-hover/item:translate-x-0 group-hover/item:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={link.href}
            data-dark
            className="group/feat relative isolate flex flex-col justify-end overflow-hidden rounded-[22px] p-6 text-white"
          >
            <img src={previewImage || "/image/home-home-page.webp"} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover/feat:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f2117] via-[#0f2117]/50 to-transparent" />
            <span className="w-fit rounded-full bg-mustard px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-ink">Full farm tour</span>
            <span className="display mt-3 text-[2rem] leading-none">See the whole farm on one map</span>
            <span className="mt-2 text-sm text-white/80">Dairy, polyhouses, fish pond, fields, and the event lawn.</span>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-mustard">
              Start the tour <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </li>
  );
}
