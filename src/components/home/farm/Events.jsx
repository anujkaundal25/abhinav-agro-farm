const occasions = [
  "Destination weddings",
  "Pre-wedding ceremonies",
  "Engagements and traditional ceremonies",
  "Birthdays and private parties",
  "Family gatherings",
  "Corporate days",
];

export default function Events() {
  return (
    <section id="events" className="scroll-mt-24 bg-limewash py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[30px]" data-cursor="view">
          <img
            src="/image/home-services-weddings.webp"
            alt="A wedding set up on the farm lawn"
            loading="lazy"
            className="h-[520px] w-full object-cover sm:h-[600px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-transparent" />
          <div data-dark className="absolute inset-0 flex flex-col justify-end p-7 text-limewash sm:p-12">
            <h2 className="display max-w-[12ch] text-[clamp(2.6rem,6vw,5rem)]">
              Celebrate Under the Open Sky.
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-limewash/85">
              Enjoy a wide lawn, views of the hills, and farm food on the table.
              We help you plan the setup, the menu, and the day.
            </p>
            <a
              href="#visit"
              className="mt-7 inline-block w-fit rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              Enquire about your date
            </a>
          </div>
        </div>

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
