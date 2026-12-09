import { LuArrowRight } from "react-icons/lu";

const occasions = [
  "Destination weddings",
  "Pre-wedding ceremonies",
  "Engagements and traditional ceremonies",
  "Birthdays and private parties",
  "Family gatherings",
  "Corporate days",
];

// Builds a deterministic, slightly ragged rectangle so the banner looks like torn paper.
function tornEdge() {
  let seed = 11;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const steps = 160;
  const j = (amount) => (rand() * amount).toFixed(4);
  const pts = [];
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps).toFixed(4)},${j(0.012)}`);
  for (let i = 1; i <= steps / 2; i++) pts.push(`${(1 - rand() * 0.006).toFixed(4)},${(i / (steps / 2)).toFixed(4)}`);
  for (let i = steps - 1; i >= 0; i--) pts.push(`${(i / steps).toFixed(4)},${(1 - rand() * 0.012).toFixed(4)}`);
  for (let i = steps / 2 - 1; i >= 1; i--) pts.push(`${j(0.006)},${(i / (steps / 2)).toFixed(4)}`);
  return `M${pts.join(" L")} Z`;
}
const TORN_EDGE = tornEdge();

export default function Events() {
  return (
    <section id="events" className="scroll-mt-24 bg-limewash py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        {/* Torn-paper banner: photo with a watercolour wash behind the text */}
        <div className="drop-shadow-[0_18px_30px_rgba(40,50,20,0.28)]">
          <div
            className="relative isolate min-h-[660px] overflow-hidden bg-[#f6efdc] sm:min-h-[600px] lg:aspect-[2.05/1] lg:min-h-0"
            style={{ clipPath: "url(#torn-edge)" }}
          >
            <img
              src="/gallery/2.jpeg"
              alt="The farm's open event lawn with a gazebo and white tents"
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[40%_50%] sm:object-[30%_50%]"
            />

            {/* Watercolour wash */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 600"
              preserveAspectRatio="none"
              className="absolute inset-y-0 right-0 -z-10 hidden h-full -scale-x-100 sm:block sm:w-[75%] lg:w-[48%]"
            >
              <defs>
                <filter id="wash-rough" x="-20%" y="-20%" width="140%" height="140%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="7" />
                  <feDisplacementMap in="SourceGraphic" scale="55" />
                  <feGaussianBlur stdDeviation="3" />
                </filter>
                <radialGradient id="wash-fill" cx="40%" cy="45%" r="70%">
                  <stop offset="0%" stopColor="#1d4a22" />
                  <stop offset="60%" stopColor="#235a28" />
                  <stop offset="100%" stopColor="#3d7a2e" />
                </radialGradient>
              </defs>
              <path
                filter="url(#wash-rough)"
                fill="#4f8a35"
                opacity="0.55"
                d="M-40 -40 H470 C560 60 590 200 560 330 C540 430 580 520 500 640 H-40 Z"
              />
              <path
                filter="url(#wash-rough)"
                fill="url(#wash-fill)"
                opacity="0.94"
                d="M-40 -40 H420 C500 60 540 190 510 320 C490 420 520 520 440 640 H-40 Z"
              />
            </svg>

            {/* Phones: green fades up from the bottom so the photo stays visible */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d4a22] from-45% via-[#1d4a22]/80 via-60% to-transparent to-80% sm:hidden"
            />

            <div className="relative flex h-full min-h-[inherit] max-w-[560px] flex-col justify-end px-8 pb-14 pt-16 sm:ml-auto sm:justify-center sm:py-16 text-[#fbf3dc] sm:px-14 lg:min-h-0 lg:py-0 lg:pr-[6%]">
              <h2 className="heading-serif text-[clamp(2.8rem,5.2vw,5rem)] !font-medium !leading-[1.02] [text-shadow:0_2px_12px_rgba(0,0,0,0.25)]">
                Celebrate Under the Open Sky.
              </h2>

              {/* Golden sprig */}
              <svg aria-hidden="true" viewBox="0 0 220 24" className="mt-5 h-5 w-52 text-[#e3b23c]" fill="currentColor">
                <path d="M2 13 C60 10 150 10 218 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M96 12 C100 2 112 0 118 4 C112 9 104 12 96 12 Z" />
                <path d="M96 12 C100 22 112 24 118 20 C112 15 104 12 96 12 Z" />
                <path d="M118 12 C124 4 136 3 140 8 C134 11 126 12 118 12 Z" />
                <path d="M118 12 C124 20 136 21 140 16 C134 13 126 12 118 12 Z" />
                <path d="M78 12 C82 5 92 4 96 8 C90 11 84 12 78 12 Z" />
              </svg>

              <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-[#fbf3dc]/90 sm:text-lg">
                Enjoy a wide lawn, views of the hills, and farm food on the table.
                We help you plan the setup, the menu, and the day.
              </p>
              <a
                href="/contact#enquiry"
                className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#f2be3b] px-7 py-3.5 font-semibold text-[#1c3a1a] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] transition-colors hover:bg-[#f6cd5e]"
              >
                Enquire about your date
                <LuArrowRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Deckled paper edge used by the banner */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="torn-edge" clipPathUnits="objectBoundingBox">
            <path d={TORN_EDGE} />
          </clipPath>
        </svg>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold text-ink">We host</h3>
            <ul className="mt-4 space-y-2 text-ink/75">
              {occasions.map((occasion) => (
                <li key={occasion}>{occasion}</li>
              ))}
            </ul>
          </div>
          <div id="education" className="scroll-mt-24 md:border-l md:border-ink/15 md:pl-10">
            <h3 className="text-xl font-semibold text-ink">School & college visits</h3>
            <p className="mt-4 leading-relaxed text-ink/75">
              Students see dairy, fish, mushroom, and vegetable farming up
              close, with demonstrations designed for groups.
            </p>
          </div>
          <div id="stay" className="scroll-mt-24 md:border-l md:border-ink/15 md:pl-10">
            <h3 className="text-xl font-semibold text-ink">Stay the night</h3>
            <p className="mt-4 leading-relaxed text-ink/75">
              Ask us about rooms, availability, dining, and group arrangements
              for a weekend on the farm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
