import React from 'react';
import { FiHeart } from 'react-icons/fi';
import {
  LuBookOpen,
  LuWaves,
  LuFlower2,
  LuTrophy,
  LuPartyPopper,
  LuSparkles,
  LuSprout,
  LuTractor,
  LuUtensils,
} from 'react-icons/lu';

function Products() {
  const services = [
    {
      name: 'Agriculture in Life Forms',
      icon: LuSprout,
      href: '#agriculture',
    },
    {
      name: 'Village Experiences',
      icon: LuTractor,
      href: '#village-life',
    },
    {
      name: 'Swimming & Rain Dance',
      icon: LuWaves,
      href: '#water-fun',
    },
    {
      name: 'Yoga Retreats',
      icon: LuFlower2,
      href: '#yoga-retreats',
    },
    {
      name: 'Sports',
      icon: LuTrophy,
      href: '#sports',
    },
    {
      name: 'Parties • Events',
      icon: LuPartyPopper,
      href: '#events',
    },
    {
      name: 'Dream Weddings Amidst Nature',
      icon: FiHeart,
      href: '#events',
    },
    {
      name: 'Celebrate',
      icon: LuSparkles,
      href: '#events',
    },
    {
      name: 'Village Food',
      icon: LuUtensils,
      href: '#stay',
    },
    {
      name: 'Educational Visits',
      icon: LuBookOpen,
      href: '#education',
    },
  ];

  // Duplicate list for seamless infinite loop
  const marqueeItems = [...services, ...services];

  return (
    <section id="experiences" className="scroll-mt-24 py-14 lg:py-20 bg-stone-50 overflow-hidden">
      <style>{`
        @keyframes servicesMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-services-marquee {
          display: flex;
          width: max-content;
          animation: servicesMarquee 26s linear infinite;
        }
        .animate-services-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c6937]/10 text-[#1c6937] text-xs sm:text-sm font-semibold tracking-wide mb-3">
          <LuSprout className="w-4 h-4" />
          <span>A Destination for Agriculture, Village Experiences &amp; Celebrations</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight">
          Explore Experiences
        </h2>
      </div>

      {/* Marquee Slider */}
      <div className="relative w-full">
        {/* Left & Right Gradient Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-stone-50 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-stone-50 to-transparent z-10" />

        <div className="animate-services-marquee gap-5 px-3 py-2">
          {marqueeItems.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <a
                key={`${service.name}-${index}`}
                href={service.href}
                className="group flex items-center gap-4 px-6 py-4 bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md hover:border-[#1c6937] transition-all duration-300 shrink-0"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1c6937]/10 text-[#1c6937] flex items-center justify-center shrink-0 group-hover:bg-[#1c6937] group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="text-base sm:text-lg font-bold text-stone-900 whitespace-nowrap group-hover:text-[#1c6937] transition-colors">
                  {service.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Products;