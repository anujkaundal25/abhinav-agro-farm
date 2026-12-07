"use client";

import React, { useState } from "react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import {
  FiSun,
  FiHeart,
  FiAward,
  FiCompass,
  FiCheckCircle,
  FiMapPin,
  FiArrowRight,
  FiBookOpen,
  FiShoppingBag,
  FiSmile,
  FiLayers,
  FiDroplet,
  FiFeather,
  FiCoffee,
  FiBriefcase,
} from "react-icons/fi";

const DIFFERENTIATORS = [
  {
    icon: FiLayers,
    title: "Agriculture & Dairy Experiences",
    desc: "Explore dairy farming, cattle care, organic agriculture, vegetable cultivation, fisheries, mushroom farming, and milk processing.",
  },
  {
    icon: FiShoppingBag,
    title: "Natural Farm Products",
    desc: "Discover our range of farm products, including A2 cow ghee, fresh dairy products, seasonal vegetables, natural honey, pulses, turmeric, and more.",
  },
  {
    icon: FiCompass,
    title: "Adventure & Recreation",
    desc: "Enjoy horse riding, tractor rides, football, cricket, swimming, a rain dance, and other outdoor recreational activities.",
  },
  {
    icon: FiCoffee,
    title: "Village Food & Hospitality",
    desc: "Experience traditional village cuisine and farm-inspired dining in peaceful surroundings, complemented by warm countryside hospitality.",
  },
  {
    icon: FiBookOpen,
    title: "Learning & Education",
    desc: "Encourage students to explore agriculture, understand food production, and learn about rural livelihoods through hands-on farm experiences.",
  },
];

const AGRICULTURE_FORMS = [
  {
    icon: FiHeart,
    title: "Dairy Farming",
    desc: "Understand cattle care, feeding, milk collection, and dairy management.",
  },
  {
    icon: FiSun,
    title: "Organic Agriculture",
    desc: "Explore seasonal vegetable cultivation and natural farming practices.",
  },
  {
    icon: FiFeather,
    title: "Mushroom Farming",
    desc: "Discover mushroom cultivation and harvesting techniques.",
  },
  {
    icon: FiDroplet,
    title: "Fisheries",
    desc: "Learn about fish farming, pond management, and aquatic life.",
  },
  {
    icon: FiAward,
    title: "Milk Processing",
    desc: "Understand how fresh milk is turned into traditional dairy products.",
  },
  {
    icon: FiLayers,
    title: "Crop Cultivation",
    desc: "Explore mustard and seasonal crops, along with agricultural practices.",
  },
];

const VILLAGE_EXPERIENCES = [
  "Traditional village food and farm-to-table dining.",
  "Horse and tractor riding.",
  "Football, cricket and outdoor games.",
  "Swimming pool and rain dance.",
  "Yoga and meditation.",
  "Nature and countryside experiences.",
  "Family outings and group activities.",
];

const VISITOR_GROUPS = [
  {
    icon: FiSmile,
    title: "Families & Tourists",
    desc: "Enjoy farm activities, traditional food, outdoor adventures, and refreshing family outings.",
  },
  {
    icon: FiBookOpen,
    title: "Schools & Colleges",
    desc: "Discover agriculture through practical demonstrations, dairy farming, cultivation, and experiential learning.",
  },
  {
    icon: FiBriefcase,
    title: "Corporate Groups",
    desc: "Reconnect through outdoor activities, group experiences, and countryside hospitality.",
  },
  {
    icon: FiSun,
    title: "Yoga & Wellness Groups",
    desc: "Enjoy yoga, meditation, and peaceful natural surroundings away from busy city life.",
  },
];

const VALUES = [
  {
    num: "01",
    title: "Sustainable Agriculture",
    desc: "We encourage responsible farming and awareness of natural resources.",
  },
  {
    num: "02",
    title: "Quality & Care",
    desc: "We prioritize hygiene, animal care, and thoughtful farm practices.",
  },
  {
    num: "03",
    title: "Experiential Learning",
    desc: "We make agriculture engaging through hands-on experiences.",
  },
  {
    num: "04",
    title: "Traditional Hospitality",
    desc: "We celebrate village food, culture, and the warmth of rural living.",
  },
  {
    num: "05",
    title: "Nature & Recreation",
    desc: "We create opportunities to relax, explore, and enjoy the outdoors.",
  },
];

export default function Page() {
  const [modalType, setModalType] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isMissionHovered, setIsMissionHovered] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    groupType: "Families & Tourists",
    date: "",
    message: "",
  });

  const openModal = (type, group = "Families & Tourists") => {
    setSubmitted(false);
    setFormData((prev) => ({ ...prev, groupType: group }));
    setModalType(type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-800">
      <Header />

      <main>
        {/* Section 1: Hero Section */}
        <section className="relative bg-[#FAF9F5] text-stone-900 py-14 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-stone-200/80">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1c6937]/8 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl" />

          <div className="relative max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c6937]/10 text-[#1c6937] text-xs font-bold uppercase tracking-wider mb-5">
                  <FiMapPin className="text-amber-600 shrink-0" />
                  <span>About Abhinav Agro Farm · Sahaspur, Dehradun</span>
                </div>

                <h1 className="hero-display display text-5xl leading-[1.08] text-ink">
                  More Than a Farm: <br />
                  <span className="text-[#b27d1e]">A World of Nature ,</span>
                  <br /> Learning &amp; Experiences
                </h1>

                  <p className="text-stone-600 mb-4 mt-4 leading-relaxed border-l-3 border-[#1c6937] pl-4">
                  Welcome to Abhinav Agro Farm in Sahaspur, Dehradun, a unique
                  destination where agriculture, nature, adventure, traditional
                  food, and village hospitality come together.
                </p>

                {/* <p className="text-stone-600 mb-7 leading-relaxed">
                  From interactive farming experiences and dairy activities to
                  outdoor adventures, and traditional village living, we bring
                  people closer to nature and the roots of rural life.
                </p> */}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => openModal("visit")}
                    className="px-7 py-3.5 bg-[#1c6937] text-white font-semibold rounded-xl hover:bg-[#15522a] transition flex items-center gap-2 cursor-pointer"
                  >
                    Plan Your Visit <FiArrowRight />
                  </button>
                  <button
                    onClick={() => openModal("contact")}
                    className="px-7 py-3.5 bg-white border border-stone-300 text-stone-800 font-semibold rounded-xl hover:border-[#1c6937] hover:text-[#1c6937] transition cursor-pointer"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden bg-[#1c6937] p-2.5 shadow-lg border border-stone-200">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/4.3]">
                    <img
                      src="/image/home-home-page.webp"
                      alt="Abhinav Agro Farm in Sahaspur, Dehradun"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-stone-900 text-xs font-bold">
                        Sahaspur · Dehradun
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 text-xs font-bold">
                        Agro &amp; Village Life
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 text-stone-900 p-4 rounded-2xl border border-stone-200">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1c6937] mb-1">
                        Hands-On Countryside Living
                      </p>
                      <p className="text-sm text-stone-700 leading-relaxed">
                        Organic fields, dairy &amp; farm produce, traditional
                        meals, and outdoor recreation under one green canopy.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:block absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-3xl border-2 border-[#1c6937]/25 bg-[#F3F1EA]" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Our Story */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-6">
                Bringing People Closer to Agriculture &amp; Nature
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Abhinav Agro Farm was created with a vision to make
                  agriculture more than simply something people read or hear
                  about. We believe the best way to understand farming is to
                  experience it firsthand.
                </p>
                <p>
                  Our farm brings together different aspects of agriculture,
                  including dairy farming, cattle care, organic vegetable
                  cultivation, fisheries, mushroom farming, and traditional milk
                  processing.
                </p>
                <p>
                  Beyond agriculture, we offer visitors the opportunity to enjoy
                  countryside living through traditional village food, horse and
                  tractor rides, outdoor sports, swimming, yoga, and
                  recreational activities.
                </p>
                <p className="font-medium text-stone-800">
                  Whether you are a student, a family, a tourist, or a group
                  looking for a refreshing getaway, Abhinav Agro Farm welcomes
                  you to experience something meaningful and memorable.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200">
              <img
                src="/image/about.webp"
                alt="Countryside at Abhinav Agro Farm"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </section>

        {/* Section 3: Our Vision & Mission */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3F1EA]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
                Our Vision &amp; Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
                Growing a Connection Between People, Agriculture &amp; Nature
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div
                className={`relative overflow-hidden bg-[#1c6937] p-8 sm:p-10 rounded-2xl border shadow-sm transition-colors duration-500 ${
                  isMissionHovered
                    ? "border-stone-200 text-stone-900"
                    : "border-transparent text-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-white origin-bottom transition-transform duration-500 ease-out ${
                    isMissionHovered ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                      isMissionHovered ? "bg-[#1c6937]/10" : "bg-white/15"
                    }`}
                  >
                    <FiSun
                      className={`text-2xl transition-colors duration-500 ${
                        isMissionHovered ? "text-[#1c6937]" : "text-amber-300"
                      }`}
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Our Vision
                  </h3>
                  <p
                    className={`leading-relaxed text-lg transition-colors duration-500 ${
                      isMissionHovered ? "text-stone-600" : "text-emerald-50"
                    }`}
                  >
                    To create a destination where agriculture becomes an
                    experience, rural traditions are celebrated, and people
                    develop a deeper connection with nature, farming, and
                    sustainable living.
                  </p>
                </div>
              </div>

              <div
                onMouseEnter={() => setIsMissionHovered(true)}
                onMouseLeave={() => setIsMissionHovered(false)}
                className={`relative overflow-hidden bg-white p-8 sm:p-10 rounded-2xl border shadow-sm transition-colors duration-500 ${
                  isMissionHovered
                    ? "border-transparent text-white"
                    : "border-stone-200 text-stone-900"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-[#1c6937] origin-bottom transition-transform duration-500 ease-out ${
                    isMissionHovered ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-500 ${
                      isMissionHovered ? "bg-white/15" : "bg-[#1c6937]/10"
                    }`}
                  >
                    <FiCompass
                      className={`text-2xl transition-colors duration-500 ${
                        isMissionHovered ? "text-amber-300" : "text-[#1c6937]"
                      }`}
                    />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Our Mission
                  </h3>
                  <p
                    className={`leading-relaxed text-lg transition-colors duration-500 ${
                      isMissionHovered ? "text-emerald-50" : "text-stone-600"
                    }`}
                  >
                    To promote agricultural awareness, experiential learning,
                    natural farm products, and authentic village hospitality
                    through meaningful activities, traditional practices, and
                    memorable countryside experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: What Makes Us Different? */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
              What Makes Us Different?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-4">
              One Destination. Endless Experiences.
            </h2>
            <p className="text-stone-600">
              At Abhinav Agro Farm, we bring together multiple experiences that
              offer something for everyone.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIATORS.slice(0, 3).map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="cursor-pointer group relative overflow-hidden bg-white p-7 rounded-2xl border border-stone-200 hover:border-[#1c6937] transition-colors duration-500"
                >
                  <div className="absolute inset-0 bg-[#1c6937] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-[#1c6937]/10 text-[#1c6937] group-hover:bg-white/15 group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-500">
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-white mb-3 transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="text-stone-600 group-hover:text-emerald-50 text-sm leading-relaxed transition-colors duration-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 mt-5">
            {DIFFERENTIATORS.slice(3, 5).map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="cursor-pointer group relative overflow-hidden bg-white p-7 rounded-2xl border border-stone-200 hover:border-[#1c6937] transition-colors duration-500"
                >
                  <div className="absolute inset-0 bg-[#1c6937] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-[#1c6937]/10 text-[#1c6937] group-hover:bg-white/15 group-hover:text-white flex items-center justify-center mb-5 transition-colors duration-500">
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-white mb-3 transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="text-stone-600 group-hover:text-emerald-50 text-sm leading-relaxed transition-colors duration-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 5: Agriculture in Many Forms */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#1c6937] text-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-sm font-bold uppercase tracking-wider text-amber-300">
                Agriculture in Many Forms
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
                Discover. Experience. Learn. Grow.
              </h2>
              <p className="text-emerald-100 mb-2">
                We believe agriculture is much more than growing crops. It is a
                complete ecosystem where soil, plants, animals, water, and
                people work together.
              </p>
              <p className="text-emerald-200/90 text-sm">
                At Abhinav Agro Farm, visitors get an opportunity to explore
                different agricultural activities and understand how they
                contribute to everyday life.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {AGRICULTURE_FORMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="cursor-pointer group relative overflow-hidden bg-white/10 border border-white/15 hover:border-white p-6 rounded-2xl backdrop-blur-xs transition-colors duration-500"
                  >
                    <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    <div className="relative z-10">
                      <div className="w-11 h-11 rounded-lg bg-amber-400/20 text-amber-300 group-hover:bg-[#1c6937]/10 group-hover:text-[#1c6937] flex items-center justify-center mb-4 transition-colors duration-500">
                        <Icon className="text-xl" />
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-stone-900 mb-2 transition-colors duration-500">
                        {item.title}
                      </h3>
                      <p className="text-emerald-100 group-hover:text-stone-600 text-sm leading-relaxed transition-colors duration-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Experience Traditional Village Life */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-stone-200 order-2 md:order-1">
              <img
                src="/image/about-page-village-life.webp"
                alt="Traditional village life"
                className="w-full h-[420px] object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
                Experience Traditional Village Life
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-5">
                Leave the City Behind. Embrace the Countryside.
              </h2>
              <p className="text-stone-600 mb-3 leading-relaxed">
                Life feels different when surrounded by greenery, fresh air and
                the simplicity of village living.
              </p>
              <p className="text-stone-600 mb-3 leading-relaxed">
                At Abhinav Agro Farm, we invite families, friends, tourists,
                schools, and corporate groups to enjoy a refreshing countryside
                experience.
              </p>
              <p className="text-stone-600 mb-6 leading-relaxed">
                From traditional village food and tractor rides to swimming,
                outdoor games, yoga, and nature activities, every visit offers
                an opportunity to relax, explore and reconnect.
              </p>

              <h3 className="font-bold text-stone-900 mb-3">
                Our experiences include:
              </h3>
              <ul className="space-y-2.5">
                {VILLAGE_EXPERIENCES.map((exp, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-stone-700 text-sm"
                  >
                    <FiCheckCircle className="text-[#1c6937] text-lg shrink-0 mt-0.5" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 7: Who Can Visit Us? */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3F1EA]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
                Who Can Visit Us?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-4">
                A Place for Everyone to Explore &amp; Enjoy
              </h2>
              <p className="text-stone-600">
                Abhinav Agro Farm welcomes visitors from all walks of life.
                Whether you are planning an educational trip, a family outing, a
                peaceful retreat, or a group experience, we have something
                special to offer.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VISITOR_GROUPS.map((group, idx) => {
                const Icon = group.icon;
                const isGreenCard = idx === 1 || idx === 3;
                return (
                  <div
                    key={idx}
                    className={`p-6 pt-11 rounded-2xl border flex flex-col justify-between items-center text-center relative ${
                      isGreenCard
                        ? "bg-[#1c6937] text-white border-[#1c6937]"
                        : "bg-white text-stone-900 border-stone-200"
                    }`}
                  >
                    <div
                      className={`absolute top-0 left-1/2 transform border-[5px] border-[#f3f1ea] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm ${
                        isGreenCard
                          ? "bg-white text-[#1c6937]"
                          : "bg-[#1c6937] text-white"
                      }`}
                    >
                      <Icon className="text-2xl" />
                    </div>
                    <div>
                      <h3
                        className={`text-lg font-bold mb-2 ${
                          isGreenCard ? "text-white" : "text-stone-900"
                        }`}
                      >
                        {group.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed mb-6 ${
                          isGreenCard ? "text-emerald-50" : "text-stone-600"
                        }`}
                      >
                        {group.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 8: Our Values */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-4">
              Growing with Nature. Creating Experiences with Purpose.
            </h2>
            <p className="text-stone-600">
              At Abhinav Agro Farm, we believe in creating experiences that
              connect people with agriculture, nature, and traditional rural
              living. Our journey is guided by five important values:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUES.map((val) => (
              <div
                key={val.num}
                className="relative bg-white pt-8 px-6 pb-6 rounded-2xl border-2 border-[#1c6937] transition"
              >
                <span className="absolute -top-4 -left-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#1c6937] text-sm font-extrabold text-white ring-4 ring-white shadow-sm">
                  {val.num}
                </span>
                <h3 className="font-bold text-stone-900 mb-2">{val.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
