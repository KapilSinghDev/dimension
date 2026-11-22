import { landingContent } from "@/lib/content";

export function PricingNote() {
  const { pricing } = landingContent;

  return (
    <section
      id={pricing.id}
      className="border-t border-black/10 px-6 py-16 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0073FF]" aria-hidden="true" />
            {pricing.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            {pricing.title}
          </h2>
        </div>
        <div>
          <p className="max-w-lg text-base leading-relaxed text-black/60">
            {pricing.description}
          </p>
          <dl className="mt-6 grid max-w-lg grid-cols-2 border-y border-black/10 text-sm">
            <div className="py-3">
              <dt className="text-black/60">{pricing.priceLabel}</dt>
              <dd className="mt-1 font-mono">{pricing.price}</dd>
            </div>
            <div className="py-3">
              <dt className="text-black/60">{pricing.seatsLabel}</dt>
              <dd className="mt-1 font-mono">{pricing.seats}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
