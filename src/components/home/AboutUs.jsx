"use client";
import React, { useState } from 'react';
import { FiArrowRight, FiX, FiCheckCircle, FiMapPin, FiPhone } from 'react-icons/fi';
import { LuSprout, LuWaves, LuFlower2, LuDumbbell, LuLeaf } from 'react-icons/lu';

function AboutUs() {
  const [showMoreModal, setShowMoreModal] = useState(false);

  const pillars = [
    {
      title: 'Organic Farm | Resort | Event Venue',
      icon: LuSprout,
    },
    {
      title: 'Swimming & Rain Dance',
      icon: LuWaves,
    },
    {
      title: 'Yoga Retreats',
      icon: LuFlower2,
    },
    {
      title: 'Sports',
      icon: LuDumbbell,
    },
  ];

  const brochureSections = [
    {
      num: '01',
      title: 'Authentic Countryside Living',
      items: [
        'Authentic countryside escape: Peaceful village vibes, fresh air, and real farm living.',
        'Interactive Agritourism: Live dairy processing, organic vegetable patches, fisheries and mushroom farming.',
        'Action and Adventure: Horseback riding, Tractor trails, swimming, football and cricket.',
        'Unforgettable Stays: Traditional village feasting and cozy overnight retreats for families, schools and tour groups.',
      ],
    },
    {
      num: '02',
      title: 'The Farm Experience at a Glance',
      subgroups: [
        {
          heading: 'LEARN & EXPLORE',
          items: [
            'Dairy farming and cattle care',
            'A2 Cow Ghee processing',
            'Milk processing',
            'Fresh Vegetable Farming',
            'Organic agriculture',
            'Fisheries and mushroom farming',
            'Cultivation',
          ],
        },
        {
          heading: 'PLAY & RELAX',
          items: [
            'Horse and Tractor riding',
            'Football and Cricket',
            'Shooting Range for civilians and practice',
            'Swimming pool',
            'Yoga sessions',
            'Rain dance and kids play',
          ],
        },
      ],
    },
    {
      num: '03',
      title: 'A2 Cow Ghee Processing — Brand: Sahiwals Pride',
      items: [
        'Fresh milk is obtained from indigenous Cows raised at the farm and collection from small farmers.',
        'Milk is hygienically collected and processed to obtain fresh curd in clay pot.',
        'Curd is churned to separate fresh butter.',
        'Butter is slowly heated and clarified to produce aromatic A2 Cow Ghee.',
        'The finished ghee is filtered, hygienically packed and stored.',
        'Flow: Indigenous A2 Cow → Fresh Milk → Curd → Butter → A2 Cow Ghee',
      ],
    },
    {
      num: '04',
      title: 'Organic & Natural Farm Products',
      subgroups: [
        {
          heading: 'FRESH FARM PRODUCTS',
          items: [
            'Seasonal fruits and vegetables',
            'A2 and Premium Cow Ghee',
            'Natural Honey',
            'Naturally grown Guava',
            'Pulses, Turmeric & Mustard Oil',
            'Jaggery, Jaggery Powder & Mushroom',
          ],
        },
        {
          heading: 'PROCESS TO PRODUCT',
          items: [
            'We focus on sustainable farming practices',
            'Attention to soil health',
            'Preserving natural quality of produce',
            'Connecting visitors with the source of their food',
            'In-house processing facilities',
          ],
        },
      ],
    },
    {
      num: '06',
      title: 'Milk Processing Unit',
      items: [
        'Handles fresh farm milk with a focus on quality, hygiene, freshness and safe processing.',
        'Fresh milk is filtered and quality checked before chilling.',
        'The facility supports the farm’s A2 Cow Ghee production.',
        'In-house Production: A2 and Premium Cow Ghee, Fresh Curd, Malai Paneer, Cow Butter, Milk, Whey Beverages and Yoghurt.',
      ],
    },
    {
      num: '07',
      title: 'Dairy Farming',
      items: [
        'Care, feeding and management of cattle are central to the dairy operation.',
        'Visitors can learn about dairy animals, daily care, feeding and cleanliness.',
        'Hygienic milk collection links the dairy farm with the Milk Processing Unit.',
        'Students can understand animal care, sustainable agriculture and rural livelihoods.',
      ],
    },
    {
      num: '08',
      title: 'Horse & Tractor Riding',
      subgroups: [
        {
          heading: 'HORSE RIDING',
          items: [
            'Enjoy riding in a peaceful farm setting.',
            'Connect with animals and open surroundings.',
            'Experience a traditional rural activity suitable for children and adults.',
          ],
        },
        {
          heading: 'TRACTOR RIDING',
          items: [
            'Experience sitting on a farm tractor and riverside riding.',
            'Learn about tractors in modern farming and cultivation.',
            'Especially engaging for school students and urban visitors.',
          ],
        },
      ],
    },
    {
      num: '09',
      title: 'Sports & Outdoor Recreation',
      subgroups: [
        {
          heading: 'FOOTBALL, CRICKET & SHOOTING RANGE',
          items: [
            'Spacious outdoor playground facilities for friendly matches and practice sessions.',
            'Healthy recreation for families, schools and groups.',
          ],
        },
        {
          heading: 'FARM RECREATION',
          items: [
            'Swimming and rain dance',
            'Vegetable farming, Mushroom farming & Milk Processing',
            'Outdoor group activities and countryside experience',
          ],
        },
      ],
    },
    {
      num: '10',
      title: 'Rasoi Gram — Staycation & Village Food',
      items: [
        'A staycation experience combining village life, fresh farm food and natural surroundings.',
        'Traditional village food prepared with locally sourced farm ingredients.',
        'Yoga sessions, swimming pool, and rain dance for families, school or corporate groups and weekend getaways.',
      ],
    },
    {
      num: '11',
      title: 'Kids Play & Knowledge Sharing',
      items: [
        'Safe and enjoyable space encouraging creativity, confidence, coordination, communication and teamwork.',
        'Experiential learning in dairy farming, organic agriculture, A2 Cow Ghee & milk processing, fisheries, mushroom farming, fruits & vegetables.',
      ],
    },
    {
      num: '12',
      title: 'Why Abhinav Agro Farm?',
      items: [
        '1. Farm-to-table experiences',
        '2. Learning through real farm activities',
        '3. Traditional food & village hospitality',
        '4. Adventure sports & recreation',
        '5. Nature relaxation & memorable stays',
      ],
    },
  ];

  return (
    <section id="about" className="scroll-mt-24 relative w-full bg-[#faf9f5] py-16 lg:py-24 overflow-hidden">

      {/* Bottom-Right Corner Image (/home/about2.webp) */}
      <div className="pointer-events-none absolute bottom-10 right-10 w-56 sm:w-96 lg:w-80 aspect-[800/220] z-10">
        <img
          src="/home/about2.webp"
          alt="Abhinav Agro Farm Bottom Corner Highlight"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: Big Image (/home/about.webp) */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3]">
                <img
                  src="/home/about.webp"
                  alt="Abhinav Agro Farm in Sahaspur, Dehradun"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Layout & Brochure Content */}
          <div className="lg:col-span-6 lg:pl-4">
            {/* Eyebrow Divider: — 🌿 About Us — */}
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1.5px] w-10 bg-[#8b6f4e]/60" />
              <span className="inline-flex items-center gap-1.5 text-[#5a3b22] font-serif italic text-lg font-semibold">
                <LuLeaf className="w-5 h-5 text-[#1c6937] fill-[#1c6937]" />
                About Us
              </span>
              <span className="h-[1.5px] w-10 bg-[#8b6f4e]/60" />
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-stone-800 leading-[1.15] tracking-tight">
              Welcome to
              <span className="block text-[#1c6937] mt-0.5">
                Abhinav Agro Farm
              </span>
            </h2>

            {/* Hand-drawn Style Green Brush Underline */}
            <svg
              viewBox="0 0 280 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-56 sm:w-64 h-3.5 mt-2 mb-5 text-[#1c6937]"
            >
              <path
                d="M3 10C65 4 190 3 277 8"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            {/* Brochure Paragraph */}
            <p className="text-stone-700 text-base sm:text-[17px] leading-relaxed mb-3">
              Nestled in the peaceful village of{' '}
              <strong className="font-semibold text-stone-900">
                Sahaspur, Dehradun
              </strong>
              , <strong className="font-semibold text-stone-900">Abhinav Agro Farm</strong>{' '}
              is a place where nature teaches, adventure calls, and every meal comes from farm — unplug from city life and step into authentic countryside living.
            </p>

            {/* Tagline Quote */}
            <p className="text-sm font-bold italic text-[#1c6937] mb-7">
              “Learn Farming. Experience Nature. Grow the Future.”
            </p>

            {/* 4 Icon Columns with Vertical Dividers */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-300/80 border-y sm:border-y-0 border-stone-200 py-2 mb-8">
              {pillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center px-3 py-3 sm:py-1 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#1c6937]/12 text-[#1c6937] flex items-center justify-center mb-2.5 group-hover:bg-[#1c6937] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-stone-800 leading-snug">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Pill CTA Button */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowMoreModal(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1c6937] hover:bg-[#15522b] text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <span>Know More About Us</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="tel:+919999103768"
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-[#1c6937] transition-colors"
              >
                <FiPhone className="w-4 h-4 text-[#1c6937]" />
                <span>+91 9999103768</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FULL BROCHURE MODAL (Triggered by "Know More About Us") */}
      {showMoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-4xl max-h-[88vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="bg-[#1c6937] text-white px-6 py-5 flex items-center justify-between shrink-0">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/80 font-semibold">
                  Sahaspur, Dehradun • “Farm. Feast. Learn. Explore”
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold">
                  ABHINAV AGRO FARM — Complete Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowMoreModal(false)}
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body with All Brochure Sections */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 bg-[#faf9f5]">
              {/* Intro Quote Banner */}
              <div className="p-5 rounded-2xl bg-white border border-[#1c6937]/25">
                <p className="text-base sm:text-lg font-bold italic text-[#1c6937]">
                  “Welcome to a place where nature teaches, adventure calls, and every meal comes from farm”
                </p>
                <p className="text-xs sm:text-sm font-semibold text-stone-600 mt-1">
                  Farming • Nature • Adventure • Food • Village Hospitality
                </p>
              </div>

              {brochureSections.map((sec) => (
                <div
                  key={sec.num}
                  className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-xs"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[#1c6937] text-white text-xs font-extrabold">
                      {sec.num}
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold text-stone-900">
                      {sec.title}
                    </h4>
                  </div>

                  {sec.items && (
                    <ul className="space-y-2">
                      {sec.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-stone-700"
                        >
                          <FiCheckCircle className="w-4 h-4 text-[#1c6937] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.subgroups && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                      {sec.subgroups.map((sub, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-4 rounded-xl bg-stone-50 border border-stone-200/70"
                        >
                          <p className="text-xs font-extrabold uppercase tracking-wider text-[#1c6937] mb-2.5">
                            {sub.heading}
                          </p>
                          <ul className="space-y-2">
                            {sub.items.map((pt, pIdx) => (
                              <li
                                key={pIdx}
                                className="flex items-start gap-2 text-sm text-stone-700"
                              >
                                <FiCheckCircle className="w-4 h-4 text-[#1c6937] shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Section 13: Visit Footer */}
              <div className="rounded-2xl bg-[#1c6937] text-white p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">
                  13 • VISIT ABHINAV AGRO FARM
                </p>
                <p className="text-base sm:text-lg font-bold mb-4">
                  Where farming, nature, adventure, traditional food, and village hospitality come together.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="w-4 h-4" /> Sahaspur, Dehradun
                  </span>
                  <a href="tel:+919999103768" className="underline">
                    +91 9999103768
                  </a>
                  <span>|</span>
                  <a href="tel:+919412057162" className="underline">
                    +91 9412057162
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AboutUs;