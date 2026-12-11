import { PiPawPrintFill } from "react-icons/pi";

// Real photos of animals on the farm. Add more as photos come in.
const photos = [
  { src: "/gallery/13.jpeg", alt: "A black horse grazing on the farm lawn", label: "Horses", className: "col-span-2 row-span-2", position: "50% 50%" },
  { src: "/gallery/17.jpeg", alt: "Sahiwal cows feeding in the dairy shed", label: "Cows & calves", position: "50% 50%" },
  { src: "/gallery/19.jpeg", alt: "A goat eating from a feeding tray", label: "Goats", position: "50% 50%" },
  { src: "/gallery/4.jpeg", alt: "Hens feeding in the poultry unit", label: "Hens", position: "50% 50%" },
  { src: "/gallery/12.jpeg", alt: "Ducks walking across the farmyard", label: "Ducks", position: "50% 60%" },
  { src: "/gallery/1.jpeg", alt: "A white rabbit eating fresh greens", label: "Rabbits", position: "50% 50%" },
];

const friends = [
  "Emus",
  "Horses",
  "Cows",
  "Goats",
  "Hens",
  "Calves",
  "Ducks",
  "Dogs",
  "Rabbits",
  "Cats",
  "Pigeons",
  "Quails",
  "Parrots",
  "Budgerigars",
];

export default function FarmFriends() {
  return (
    <section id="farm-friends" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
            Birds &amp; animals at Abhinav Agro Farm
          </p>
          <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Meet Our Farm Friends</h2>
          <p className="mt-4 text-xl font-semibold text-[#3f7d22]">
            A Little World of Nature, Care &amp; Companionship!
          </p>
          <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-ink/70">
            Experience the joy of being close to farm animals and beautiful
            birds. From friendly farm animals to colourful feathered visitors,
            our farm offers an opportunity for children and families to
            discover, observe and learn about different forms of life.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Animals and birds on the farm">
            {friends.map((name) => (
              <li
                key={name}
                className="inline-flex items-center gap-1.5 rounded-full bg-limewash px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-ink/10"
              >
                <PiPawPrintFill aria-hidden="true" className="h-3.5 w-3.5 text-mustard" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid h-[460px] grid-cols-3 grid-rows-3 gap-3 sm:h-[560px]">
          {photos.map((photo) => (
            <li
              key={photo.src}
              className={`group relative overflow-hidden rounded-[20px] bg-limewash ${photo.className ?? ""}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                style={{ objectPosition: photo.position }}
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-ink backdrop-blur">
                {photo.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
