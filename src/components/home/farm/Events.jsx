import { FaCheck } from "react-icons/fa6";
import { LuArrowRight, LuBedDouble, LuCalendarHeart, LuGraduationCap } from "react-icons/lu";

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
                  <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="4" seed="7" />
                  <feDisplacementMap in="SourceGraphic" scale="45" />
                  <feGaussianBlur stdDeviation="6" />
                </filter>
                {/* Solid behind the text, feathering out into the photo at the edge */}
                <linearGradient id="wash-fill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="560" y2="0">
                  <stop offset="0" stopColor="#1d4a22" stopOpacity="0.97" />
                  <stop offset="0.7" stopColor="#21552a" stopOpacity="0.95" />
                  <stop offset="0.86" stopColor="#2a6229" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#3d7a2e" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="wash-depth" cx="35%" cy="40%" r="60%">
                  <stop offset="0" stopColor="#0f2f14" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#0f2f14" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                filter="url(#wash-rough)"
                fill="url(#wash-fill)"
                d="M-40 -40 H470 C550 60 580 200 555 330 C535 430 570 520 500 640 H-40 Z"
              />
              <path fill="url(#wash-depth)" d="M-40 -40 H440 V640 H-40 Z" />
            </svg>

            {/* Phones: green fades up from the bottom so the photo stays visible */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1d4a22] from-45% via-[#1d4a22]/80 via-60% to-transparent to-80% sm:hidden"
            />

            <div className="relative flex h-full min-h-[inherit] max-w-[560px] flex-col justify-end px-8 pb-14 pt-16 sm:ml-auto sm:justify-center sm:py-16 text-[#fbf3dc] sm:px-14 lg:min-h-0 lg:py-0 lg:pr-[2.5%]">
              <h2 className="heading-serif lg:ml-20 text-[clamp(2.8rem,5.2vw,5rem)] !font-medium !leading-[1.02] [text-shadow:0_2px_12px_rgba(0,0,0,0.25)]">
                Celebrate Under the Open Sky.
              </h2>

              {/* Golden sprig */}
              <svg aria-hidden="true" viewBox="0 0 220 24" className="mt-5 lg:ml-20 h-5 w-52 text-[#e3b23c]" fill="currentColor">
                <path d="M2 13 C60 10 150 10 218 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
                <path d="M96 12 C100 2 112 0 118 4 C112 9 104 12 96 12 Z" />
                <path d="M96 12 C100 22 112 24 118 20 C112 15 104 12 96 12 Z" />
                <path d="M118 12 C124 4 136 3 140 8 C134 11 126 12 118 12 Z" />
                <path d="M118 12 C124 20 136 21 140 16 C134 13 126 12 118 12 Z" />
                <path d="M78 12 C82 5 92 4 96 8 C90 11 84 12 78 12 Z" />
              </svg>

              <p className="mt-6 lg:ml-20 max-w-[42ch] text-base leading-relaxed text-[#fbf3dc]/90 sm:text-lg">
                Enjoy a wide lawn, views of the hills, and farm food on the table.
                We help you plan the setup, the menu, and the day.
              </p>
              <a
                href="/contact#enquiry"
                className="mt-8 lg:ml-20 inline-flex w-fit items-center gap-3 rounded-full bg-[#f2be3b] px-7 py-3.5 font-semibold text-[#1c3a1a] shadow-[0_10px_20px_-10px_rgba(0,0,0,0.5)] transition-colors hover:bg-[#f6cd5e]"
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

        <div className="mt-14 grid gap-12 rounded-[28px] bg-[#f8f5e6] px-6 py-10 md:grid-cols-3 md:gap-0 md:px-4">
          {/* We host */}
          <div className="md:pr-8">
            <InfoHeading Icon={LuCalendarHeart}>We Host</InfoHeading>
            <ul className="mt-6 space-y-2.5">
              {occasions.map((occasion) => (
                <li key={occasion} className="flex items-start gap-3 text-[#1c3a1a]/90">
                  <FaCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#4f8a2a]" />
                  {occasion}
                </li>
              ))}
            </ul>
          </div>

          <div id="education" className="flex scroll-mt-24 flex-col md:border-l md:border-[#1c3a1a]/12 md:px-8">
            <InfoHeading Icon={LuGraduationCap}>School &amp; College Visits</InfoHeading>
            <p className="mt-6 leading-relaxed text-[#1c3a1a]/90">
              Students see dairy, fish, mushroom, and vegetable farming up
              close, with demonstrations designed for groups.
            </p>
            <Greenhouse className="mt-auto w-full max-w-[340px] self-center pt-8" />
          </div>

          <div id="stay" className="flex scroll-mt-24 flex-col md:border-l md:border-[#1c3a1a]/12 md:pl-8">
            <InfoHeading Icon={LuBedDouble}>Stay the Night</InfoHeading>
            <p className="mt-6 leading-relaxed text-[#1c3a1a]/90">
              Ask us about rooms, availability, dining, and group arrangements
              for a weekend on the farm.
            </p>
            <Farmhouse className="mt-auto w-full max-w-[300px] self-center pt-8" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Icon in a soft green circle, serif title, and a leafy brush underline.
function InfoHeading({ Icon, children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#e8f1d2,#d3e5b0)] text-[#2f6b1f]">
        <Icon aria-hidden="true" className="h-8 w-8" />
      </span>
      <div className="min-w-0">
        <h3 className="heading-serif text-[1.5rem] !font-bold !leading-tight text-[#173c25] xl:text-[1.6rem]">{children}</h3>
        <svg aria-hidden="true" viewBox="0 0 240 22" className="mt-1 h-5 w-full max-w-[240px] text-[#6aa33a]">
          <path fill="currentColor" d="M2 14 C60 8 140 8 206 11 C140 11 70 13 4 17 Z" />
          <path fill="currentColor" d="M206 11 C212 2 226 0 236 3 C230 11 218 14 206 11 Z" />
          <path fill="#8cc152" d="M200 12 C202 18 210 21 216 20 C214 15 207 12 200 12 Z" />
        </svg>
      </div>
    </div>
  );
}

// Soft watercolour-style sketches drawn in SVG.
function Trees({ x, s = 1 }) {
  return (
    <g transform={`translate(${x} 0) scale(${s})`}>
      <circle cx="0" cy="70" r="14" fill="#a9cf6f" opacity="0.7" />
      <circle cx="12" cy="62" r="12" fill="#c2de8c" opacity="0.8" />
      <circle cx="-10" cy="64" r="10" fill="#93c05a" opacity="0.6" />
      <path d="M2 84 V98" stroke="#7a6a45" strokeWidth="2" />
    </g>
  );
}

function Greenhouse({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 340 110" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="170" cy="100" rx="165" ry="9" fill="#c9df9c" opacity="0.6" />
      <Trees x={40} />
      <Trees x={70} s={0.8} />
      <Trees x={290} s={0.9} />
      <Trees x={315} s={0.7} />
      <g stroke="#6f8f45" strokeWidth="1.6">
        <path d="M95 98 V62 L120 40 H240 L265 62 V98" fill="#eef5e0" />
        <path d="M95 62 H265 M120 40 V62 M240 40 V62" />
        {[110, 125, 140, 155, 170, 185, 200, 215, 230, 245].map((x) => (
          <path key={x} d={`M${x} 62 V98`} />
        ))}
        {[135, 150, 165, 180, 195, 210, 225].map((x) => (
          <path key={x} d={`M${x} 40 L${x - 6} 62`} />
        ))}
      </g>
      <path d="M20 104 C100 98 240 98 320 104" stroke="#9cc26a" strokeWidth="2" />
    </svg>
  );
}

function Farmhouse({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 110" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="150" cy="100" rx="145" ry="9" fill="#c9df9c" opacity="0.6" />
      <Trees x={45} />
      <Trees x={75} s={0.85} />
      <Trees x={245} s={1.1} />
      <Trees x={272} s={0.8} />
      <g stroke="#6f8f45" strokeWidth="1.6">
        <path d="M108 98 V64 H210 V98" fill="#f3f6e8" />
        <path d="M100 66 L125 44 H200 L218 66" fill="#cfe2a7" />
        <path d="M140 98 V78 H156 V98" fill="#e4eed0" />
        <rect x="118" y="72" width="14" height="12" fill="#e4eed0" />
        <rect x="170" y="72" width="14" height="12" fill="#e4eed0" />
        <rect x="190" y="72" width="12" height="12" fill="#e4eed0" />
        <path d="M188 46 V36 H196 V52" fill="#e4eed0" />
      </g>
      <path d="M20 104 C90 98 210 98 280 104" stroke="#9cc26a" strokeWidth="2" />
    </svg>
  );
}
