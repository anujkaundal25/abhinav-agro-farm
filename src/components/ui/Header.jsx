"use client";
import React, { useState } from 'react';
import { FiMenu, FiX, FiArrowUpRight, FiChevronDown } from 'react-icons/fi';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Agriculture', href: '#agriculture' },
    { name: 'Village Life', href: '#village-life' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Yoga & Retreats', href: '#yoga-retreats' },
    { name: 'Events & Weddings', href: '#events' },
    { name: 'Educational Visits', href: '#education' },
    { name: 'Stay & Accommodation', href: '#stay' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="bg-[#174f2d] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 sm:text-xs lg:px-8">
          <span className="hidden sm:inline">
            Sahaspur, Dehradun, Uttarakhand
          </span>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:mx-0">
            <a href="tel:+919259270520" className="hover:text-emerald-200">
              Call +91 9259270520
            </a>
            <a
              href="tel:+9194112970790"
              className="hidden hover:text-emerald-200 lg:inline"
            >
              +91 94112970790
            </a>
            <a
              href="tel:+919999103768"
              className="hidden hover:text-emerald-200 xl:inline"
            >
              +91 9999103768
            </a>
            <a
              href="mailto:abhinavagrofarm@gmail.com"
              className="hidden hover:text-emerald-200 sm:inline"
            >
              abhinavagrofarm@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/logo.webp"
              alt="Abhinav Agro Farm"
              className="h-20 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-5 xl:flex">
            {navigationLinks.slice(0, 4).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative py-2 text-sm font-medium text-stone-700 hover:text-[#1c6937] transition-colors duration-200 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1c6937] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-1 py-2 text-sm font-medium text-stone-700 transition-colors duration-200 hover:text-[#1c6937]">
                What We Offer
                <FiChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="absolute left-0 top-full z-50 mt-2 w-60 rounded-xl border border-stone-200 bg-white p-2 shadow-lg">
                {navigationLinks.slice(4, -1).map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-[#1c6937]/10 hover:text-[#1c6937]"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </details>
            <a
              href="#contact"
              className="relative py-2 text-sm font-medium text-stone-700 hover:text-[#1c6937] transition-colors duration-200 group"
            >
              Contact Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#1c6937] transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden xl:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1c6937] rounded-full hover:bg-[#15522b] transition-colors duration-200 shadow-sm"
            >
              Book Now
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-stone-700 hover:text-[#1c6937] hover:bg-stone-100 focus:outline-none transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <FiX className="w-6 h-6 text-[#1c6937]" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden max-h-[75vh] overflow-y-auto bg-white border-b border-stone-200 px-4 pt-2 pb-6 space-y-1 shadow-lg">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-700 hover:text-[#1c6937] hover:bg-[#1c6937]/10 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-3">
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-3 text-base font-semibold text-white bg-[#1c6937] rounded-full hover:bg-[#15522b] transition-colors"
            >
              Book Now
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;