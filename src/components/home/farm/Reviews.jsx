import { FaGoogle, FaStar } from "react-icons/fa6";
import { LuQuote } from "react-icons/lu";

const GOOGLE_REVIEWS =
  "https://www.google.com/maps/search/?api=1&query=Abhinav%20Agro%20Farm%2C%20Sahaspur%2C%20Dehradun%2C%20Uttarakhand";

// Paste real guest reviews here (for example, copied from Google with the guest's permission).
// Shape: { name: "Guest name", from: "City", visit: "Family day", rating: 5, text: "..." }
// While this list is empty, the section shows guest moments and links to Google reviews.
const reviews = [];

// Real photos of what guests do on the farm.
const moments = [
  { src: "/image/home-services-pool.webp", alt: "Children playing in the farm's swimming pool", caption: "Afternoons in the pool" },
  { src: "/image/Open-air-farm-life.webp", alt: "A visitor riding a horse across the farm's green field", caption: "First horse ride" },
  { src: "/orignal/5.webp", alt: "A school group gathered for a photo at the farm", caption: "A school trip to remember" },
];

function Stars({ rating }) {
  return (
    <p className="mt-4 flex gap-1 text-mustard" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar key={i} aria-hidden="true" className={`h-4 w-4 ${i < rating ? "" : "opacity-25"}`} />
      ))}
    </p>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-limewash py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">Real people, real days</p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">Guest Stories &amp; Reviews</h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Families, schools, and couples who spent a day or a night with us,
            in their own words.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[24px] bg-paper ring-1 ring-ink/10">
          <iframe
            src="https://widgets.sociablekit.com/google-reviews/iframe/25735120"
            title="Google reviews"
            frameBorder="0"
            width="100%"
            height="1000"
          />
        </div>

        {reviews.length > 0 ? (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <li key={`${review.name}-${review.text.slice(0, 20)}`}>
                <figure className="flex h-full flex-col rounded-[26px] bg-paper p-7 ring-1 ring-ink/10">
                  <LuQuote aria-hidden="true" className="h-8 w-8 text-mustard" />
                  <Stars rating={review.rating} />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/85">{review.text}</blockquote>
                  <figcaption className="mt-6 border-t border-ink/10 pt-4">
                    <span className="block font-semibold text-ink">{review.name}</span>
                    <span className="text-sm text-ink/60">
                      {[review.from, review.visit].filter(Boolean).join(" · ")}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {moments.map((moment) => (
              <li key={moment.src}>
                <figure className="overflow-hidden rounded-[24px] bg-paper p-2 ring-1 ring-ink/10">
                  <img src={moment.src} alt={moment.alt} loading="lazy" className="aspect-[4/3] w-full rounded-[18px] object-cover" />
                  <figcaption className="px-3 pb-2 pt-3 font-semibold text-ink">{moment.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex flex-col items-start gap-5 rounded-[28px] bg-ink px-7 py-8 text-limewash sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <p className="display text-[clamp(1.8rem,3vw,2.4rem)] text-white">Been to the farm?</p>
            <p className="mt-2 max-w-[52ch] text-limewash/75">
              Read what other guests say on Google, or tell us about your own day.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={GOOGLE_REVIEWS}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              <FaGoogle aria-hidden="true" className="h-4 w-4" />
              Read Google reviews
            </a>
            <a
              href={GOOGLE_REVIEWS}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Share your story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
