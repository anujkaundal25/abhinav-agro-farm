const steps = [
  { name: "Sahiwal Cow", text: "Indigenous cows raised on the farm, plus milk from small local farmers." },
  { name: "Fresh Milk", text: "Filtered, quality-checked, and chilled in our milk unit." },
  { name: "Curd", text: "Set the traditional way, in clay pots." },
  { name: "Butter", text: "Churned from the curd to separate fresh butter." },
  { name: "A2 Ghee", text: "Slowly heated and clarified, then filtered and packed." },
];

const products = [
  { src: "/image/products-1.webp", name: "A2 cow ghee" },
  { src: "/image/products-2.webp", name: "A2 Sahiwal milk" },
  { src: "/image/products-3.webp", name: "Curd, paneer & butter" },
  { src: "/image/products-4.webp", name: "Natural honey" },
  { src: "/image/products-5.webp", name: "Mustard oil" },
  { src: "/image/products-6.webp", name: "Jaggery" },
];

export default function Dairy() {
  return (
    <section id="dairy" className="scroll-mt-24 bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
          <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)] text-ink">
            From Our Cows to Your Kitchen
          </h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-ink/70">
            Our dairy brand, Sahiwals Pride, makes A2 ghee by hand in five steps.
            Visitors can watch each one at the milk processing unit.
          </p>
        </div>

        <div className="relative mt-16">
        <div aria-hidden="true" className="furrow absolute left-0 right-0 top-[22px] hidden lg:block" />
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.name} className="relative">
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-mustard text-lg font-bold text-ink ring-8 ring-paper">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-semibold text-ink">{step.name}</h3>
              <p className="mt-1.5 max-w-[28ch] leading-relaxed text-ink/65">{step.text}</p>
            </li>
          ))}
        </ol>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {products.map((product) => (
            <li key={product.src} data-cursor="view" className="group">
              <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-limewash">
                <img
                  src={product.src}
                  alt={`Sahiwals Pride ${product.name}`}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-medium text-ink">{product.name}</p>
            </li>
          ))}
        </ul>

        <a
          href="#visit"
          className="mt-10 inline-block font-semibold text-ink underline decoration-mustard decoration-2 underline-offset-[6px] hover:decoration-ink"
        >
          Ask About Buying Farm Products
        </a>
      </div>
    </section>
  );
}
