const groups = [
  { who: "Schools and Colleges", what: "Hands-on agriculture lessons across crops, animals, water, and soil." },
  { who: "Families", what: "Tractor and horse rides, village food, and a dip in the pool." },
  { who: "Teams and Clubs", what: "Open grounds for cricket and football, yoga mornings, and group picnics." },
];

const tiles = [
  { src: "/image/home-services-organic1.webp", alt: "Farmer planting seedlings in the organic vegetable beds", className: "row-span-2" },
  { src: "/image/home-services-yoga1.webp", alt: "Yoga session outdoors at the farm", className: "" },
  { src: "/image/home-services-sports1.webp", alt: "Sports on the farm's open grounds", className: "" },
];

export default function Groups() {
  return (
    <section className="bg-limewash py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:items-end lg:px-8">
        <div>
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Bring Your People Together.</h2>
          <dl className="mt-10 space-y-6">
            {groups.map((group) => (
              <div key={group.who} className="border-l-2 border-mustard pl-5">
                <dt className="text-lg font-semibold text-ink">{group.who}</dt>
                <dd className="mt-1 max-w-[44ch] leading-relaxed text-ink/70">{group.what}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#visit"
            className="mt-10 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
          >
            Ask about group visits
          </a>
        </div>

        <div className="grid h-[460px] grid-cols-2 grid-rows-2 gap-3 sm:h-[560px]">
          {tiles.map((tile) => (
            <div key={tile.src} data-cursor="view" className={`overflow-hidden rounded-[22px] ${tile.className}`}>
              <img
                src={tile.src}
                alt={tile.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
