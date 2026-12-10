import { FaCheck } from "react-icons/fa6";
import Contours from "@/components/ui/Contours";

const moments = [
  "Meals cooked on a chulha in mitti ke bartan",
  "Fresh milk, lassi, and makhan from our own cows",
  "Tractor rides through the fields",
  "Feeding the animals and walking the vegetable beds",
  "A swim, the swings, and evenings in the open air",
];

// Real photos of the farm. Visitor photos can replace these as they come in.
const photos = [
  { src: "/gallery/11.jpeg", alt: "Food cooking in clay pots on a mud stove", className: "col-span-2 row-span-2", position: "50% 55%" },
  { src: "/gallery/21.jpeg", alt: "Tractors lined up in the farm shed", className: "", position: "50% 50%" },
  { src: "/image/home-services-pool.webp", alt: "Children playing in the farm's swimming pool", className: "", position: "50% 50%" },
  { src: "/gallery/12.jpeg", alt: "Ducks walking across the farmyard", className: "", position: "50% 60%" },
  { src: "/gallery/15.jpeg", alt: "Fruit trees and fields along the farm path", className: "col-span-2", position: "50% 50%" },
];

export default function VillageLife() {
  return (
    <section id="village-life" data-dark className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-20 text-limewash md:py-28">
      <Contours className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-white/[0.05]" />

      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mustard">
            Village Experience
          </p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.6rem)] text-white">
            Experience the Real Taste of Village Life
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-limewash/80">
            No packaged tours. You eat what the village eats, see how the
            farm actually runs, and go home with dust on your shoes.
          </p>

          <ul className="mt-8 space-y-3.5">
            {moments.map((moment) => (
              <li key={moment} className="flex items-start gap-3 text-limewash/90">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mustard text-ink">
                  <FaCheck aria-hidden="true" className="h-3 w-3" />
                </span>
                {moment}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/contact#enquiry"
              className="rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              Book a village day
            </a>
            <a
              href="/farm-tour/village-experiences"
              className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              See the village day
            </a>
          </div>
        </div>

        <ul className="grid h-[460px] grid-cols-3 grid-rows-3 gap-3 sm:h-[560px] lg:h-[620px]">
          {photos.map((photo) => (
            <li key={photo.src} className={`overflow-hidden rounded-[20px] bg-white/5 ${photo.className}`}>
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
                style={{ objectPosition: photo.position }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
