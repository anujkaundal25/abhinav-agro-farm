"use client";

import React, { useState } from "react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import AboutHero from "@/components/about/AboutHero";
import {
  FiSun,
  FiHeart,
  FiAward,
  FiCompass,
  FiCheckCircle,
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
const experiences = [
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Families & Tourists",
    description:
      "Enjoy a refreshing countryside experience with nature, farm activities, traditional food and outdoor recreation.",
  },
  {
    icon: "🎓",
    title: "Schools & Colleges",
    description:
      "Participate in practical agricultural learning, animal husbandry and skill-based educational activities aligned with NEP 2020.",
  },
  {
    icon: "🤝",
    title: "Corporate Groups",
    description:
      "Experience team outings, outdoor activities and refreshing getaways away from the routine workplace.",
  },
  {
    icon: "💐",
    title: "Weddings & Celebrations",
    description:
      "Discover a beautiful countryside setting for gatherings, celebrations and special occasions.",
  },
];

export default function Page() {
  const [isMissionHovered, setIsMissionHovered] = useState(false);
  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-800">
      <Header />

      <main>
        <AboutHero />

        {/* Section 2: Our Story */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#1c6937]">
                Meet the Founder
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 mt-2 mb-6">
                About Abhinav Agro Farm
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  <strong className="text-stone-800">
                    Where Agriculture Meets Nature, Learning &amp; Experiences
                  </strong>
                </p>
                <p>
                  Nestled in the beautiful surroundings of Sahaspur, Dehradun, Abhinav Agro Farm is a unique destination where agriculture, nature, traditional farming and memorable experiences come together.
                </p>
                <p>
                  Our vision is to reconnect people with the roots of agriculture and rural life by creating a space where visitors can learn, explore, experience and enjoy the beauty of nature.
                </p>
                <p>
                  At Abhinav Agro Farm, we believe that farming is not just about growing crops; it is about understanding life, nurturing nature, respecting animals and building a sustainable future.
                </p>
                <p>
                  From dairy farming, mushroom cultivation, vegetable farming and fisheries to traditional A2 cow ghee preparation, our farm offers an opportunity to experience the practical side of agriculture. Visitors can also enjoy interactions with farm animals, horse riding, tractor rides, outdoor games, rain dance and authentic village-style food.
                </p>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-200">
              <img
                src="/founder-image.webp"
                alt="Countryside at Abhinav Agro Farm"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-2 left-2 flex items-center gap-3 rounded-xl border-l-5 border-[#123b28] bg-[#f3f1ea] px-8 py-4 text-[#123b28] shadow-xl">
                <h3 className="text-lg tracking-wide sm:text-xl">
                  Mr Param Veer Sirohi
                </h3>
              </div>
            </div>
          </div>
        </section>
    <section className="mx-auto max-w-5xl rounded-2xl bg-[#faf7f2] px-6 py-12 text-center text-[#2c2c2c]">
      <div className="mb-9">
        <h2 className="mb-2 font-serif text-2xl font-bold text-[#2d4c2b] sm:text-3xl">
          More Than a Farm – An Experience for Everyone
        </h2>
        <p className="text-base text-[#4a4a4a] sm:text-lg">
          We welcome visitors from all walks of life:
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {experiences.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border-[1.5px] border-[#d5c5ab] bg-[#f6efe4] px-6 py-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#2d4c2b]/10"
          >
            <div className="mb-3 text-4xl" aria-hidden="true">
              {item.icon}
            </div>
            <h3 className="mb-2.5 text-xl font-semibold text-[#1f1f1f]">
              {item.title}
            </h3>
            <p className="text-[0.96rem] leading-relaxed text-[#444]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>

        <section className="px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
          <div className="mx-auto max-w-5xl rounded-xl border border-stone-200 border-l-4 border-l-[#1c6937] bg-white px-6 py-8 sm:px-10 sm:py-10 shadow-sm">
            <h2 className="mb-5 text-2xl sm:text-3xl font-bold text-[#2d4c2b]">
              Our Commitment
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                At Abhinav Agro Farm, we are committed to promoting agricultural awareness, experiential education, rural traditions and a deeper connection with nature.
              </p>
              <p>
                We aim to make agriculture interesting and accessible for the younger generation while providing visitors with an opportunity to enjoy authentic farm life.
              </p>
              <p className="font-semibold text-stone-800">
                Abhinav Agro Farm – Learn Farming. Experience Nature. Grow the Future.
              </p>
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
                      <h3 className="text-lg font-bold text-white leading-5 group-hover:text-stone-900 mb-2 transition-colors duration-500">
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
                src="/orignal/6.webp"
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
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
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
