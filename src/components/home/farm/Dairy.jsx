const steps = [
  { name: "Sahiwal Cow", text: "Indigenous cows raised on the farm, plus milk from small local farmers." },
  { name: "Fresh Milk", text: "Filtered, quality-checked, and chilled in our milk unit." },
  { name: "Curd", text: "Set the traditional way, in clay pots." },
  { name: "Butter", text: "Churned from the curd to separate fresh butter." },
  { name: "A2 Ghee", text: "Slowly simmered in a mitti ki handi until golden, then filtered and packed." },
];

// Real product photos sent by the farm.
const products = [
  { src: "/products/sahiwals-pride-milk.webp", name: "A2 Sahiwal Milk", detail: "Sahiwals Pride, glass bottle", bg: "bg-black" },
  { src: "/products/ghee.webp", name: "A2 Desi Sahiwal Cow Ghee", detail: "Sahiwals Pride, made in mitti ki handi", fit: "object-contain p-4", bg: "bg-[#f6ecd2]" },
  { src: "/products/sahiwals-pride-butter.webp", name: "White Butter", detail: "Sahiwals Pride, fresh churned" },
  { src: "/products/paneer.webp", name: "Fresh Paneer", detail: "pbay, 200 g pack" },
  { src: "/products/fresh-dahi.webp", name: "Fresh Dahi", detail: "pbay, single cup" },
  { src: "/products/diet-dahi.webp", name: "Diet Dahi", detail: "pbay, 5 kg bulk pack" },
  { src: "/products/black-mustard-oil.webp", name: "Black Mustard Oil", detail: "Cultivator Farms, cold pressed, 1 L", bg: "bg-white" },
  { src: "/products/yellow-mustard-oil.webp", name: "Yellow Mustard Oil", detail: "Cultivator Farms, cold pressed, 1 L", bg: "bg-white" },
];

export default function Dairy() {
  return (
    <section id="farm-to-table" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">
              Fresh from our fields &amp; Sahiwal herd
            </p>
            <h2 className="display mt-3 text-[clamp(2.6rem,5vw,4.5rem)] text-ink">
              From Farm to Table
            </h2>
          </div>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            What you eat here grows here: seasonal vegetables from our
            chemical-free beds and dairy from our own Sahiwal cows. The same
            goodness goes home with you under our brand, Sahiwals Pride.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <h3 className="display text-[clamp(2rem,3.4vw,2.8rem)] text-ink">From Our Sahiwal Cows to Your Table</h3>
          <p className="max-w-[48ch] text-ink/70">
            Five steps, done by hand at our milk processing unit. Visitors can
            watch every one.
          </p>
        </div>

        <div className="relative mt-10">
          <div aria-hidden="true" className="furrow absolute left-0 right-0 top-[22px] hidden lg:block" />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.name} className="relative">
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-mustard text-lg font-bold text-ink ring-8 ring-paper">
                {index + 1}
              </span>
              <h3 className="heading-sans mt-5 text-xl text-ink">{step.name}</h3>
              <p className="mt-1.5 max-w-[28ch] leading-relaxed text-ink/65">{step.text}</p>
            </li>
          ))}
        </ol>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <h3 className="display text-[clamp(2rem,3.4vw,2.8rem)] text-ink">Our Farm Products</h3>
          <p className="max-w-[44ch] text-ink/70">
            Milk, butter, and ghee from our Sahiwal cows, plus fresh dairy and
            cold-pressed mustard oil.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <li key={product.src} className="group">
              <div className={`aspect-[4/5] overflow-hidden rounded-[20px] ring-1 ring-ink/10 ${product.bg ?? "bg-limewash"}`}>
                <img
                  src={product.src}
                  alt={`${product.name}, ${product.detail}`}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${product.fit ?? "object-cover"}`}
                />
              </div>
              <p className="mt-3 font-semibold text-ink">{product.name}</p>
              <p className="text-sm text-ink/60">{product.detail}</p>
            </li>
          ))}
        </ul>

        {/* Sahiwals Pride brand band */}
        <div className="mt-14 flex flex-col gap-6 rounded-[28px] bg-[#f6ecd2] px-7 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-silt">Our dairy brand</p>
            <p className="display mt-2 text-[clamp(1.9rem,3vw,2.5rem)] text-ink">Sahiwals Pride</p>
            <p className="mt-2 max-w-[56ch] text-ink/70">
              Sahiwal cow milk, traditional A2 ghee, and farm-fresh dairy,
              bringing authentic dairy goodness to your table.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="https://www.sahiwalspride.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-mustard px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-[#ecc25a]"
            >
              Visit sahiwalspride.com
            </a>
            <a
              href="/contact#enquiry"
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 font-semibold text-limewash transition-colors hover:bg-[#2a4a37]"
            >
              Order Farm Products
            </a>
          </div>
        </div>
        <p className="mt-5 text-ink/70">
          Customer care:{" "}
          <a href="tel:+917300616260" className="font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-[6px] hover:decoration-ink">
            73006 16260
          </a>
        </p>
      </div>
    </section>
  );
}
